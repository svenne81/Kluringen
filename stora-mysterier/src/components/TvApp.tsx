import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { EvidenceDocument } from "@/components/EvidenceDocument";
import { SuspectDossier } from "@/components/SuspectDossier";
import { parseTestimonyClipId, resolveClip, speechText } from "@/game/audio";
import { grisslehamn } from "@/cases/grisslehamn";
import type { RoomView } from "@/game/view";
import { api, loadTvSession, saveTvSession, watchRoom, type TvBrowserSession } from "@/lib/client";

export function TvApp() {
  const [session, setSession] = useState<TvBrowserSession | null>(null);
  const [qr, setQr] = useState("");
  const [view, setView] = useState<RoomView | null>(null);
  const [paired, setPaired] = useState(false);
  const [audioReady, setAudioReady] = useState(false);
  const [error, setError] = useState("");
  const [linkStatus, setLinkStatus] = useState<"ansluten" | "ateransluter">("ansluten");
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const sessionRef = useRef<TvBrowserSession | null>(null);

  useEffect(() => {
    document.documentElement.classList.add("tv-root");
    document.body.classList.add("tv-root");
    return () => {
      document.documentElement.classList.remove("tv-root");
      document.body.classList.remove("tv-root");
    };
  }, []);

  useEffect(() => {
    sessionRef.current = session;
  }, [session]);

  useEffect(() => {
    const saved = loadTvSession();
    if (saved?.pairingCode && saved.token) {
      setSession(saved);
      setPaired(Boolean(saved.paired && saved.view));
      setView(saved.view ?? null);
      setAudioReady(Boolean(saved.audioReady));
      return;
    }
    void api<TvBrowserSession>("/api/tv/session", { method: "POST" }).then((created) => {
      saveTvSession(created);
      setSession(created);
    }).catch((err: unknown) => setError(err instanceof Error ? err.message : "TV-koden kunde inte skapas."));
  }, []);

  useEffect(() => {
    if (!session) return;
    const url = `${window.location.origin}/?tv=${encodeURIComponent(session.pairingCode)}`;
    void QRCode.toDataURL(url, { margin: 1, width: 420, color: { dark: "#1a1612", light: "#f3e6c8" } }).then(setQr);
  }, [session?.pairingCode]);

  useEffect(() => {
    if (!session) return;
    let alive = true;
    let stopWatch = () => {};
    let watchingCode = "";
    let failures = 0;

    const persist = (next: TvBrowserSession) => {
      saveTvSession(next);
      sessionRef.current = next;
      setSession(next);
    };

    const pull = async () => {
      try {
        const data = await api<{ paired: boolean; view: RoomView | null }>(
          `/api/tv/state?pairingCode=${encodeURIComponent(session.pairingCode)}&token=${encodeURIComponent(session.token)}`,
        );
        if (!alive) return;
        failures = 0;
        setError("");
        setLinkStatus("ansluten");
        setPaired(data.paired);
        setView(data.view);
        const nextSession = {
          pairingCode: session.pairingCode,
          token: session.token,
          roomCode: data.view?.code ?? null,
          paired: data.paired,
          audioReady: sessionRef.current?.audioReady ?? false,
          view: data.view,
        };
        saveTvSession(nextSession);
        sessionRef.current = nextSession;
        if (data.view?.code && data.view.code !== watchingCode) {
          stopWatch();
          watchingCode = data.view.code;
          stopWatch = watchRoom(data.view.code, () => {
            void pull();
          }, setLinkStatus);
        }
        if (!data.paired) {
          stopWatch();
          watchingCode = "";
          stopWatch = () => {};
        }
      } catch (err: unknown) {
        if (!alive) return;
        failures += 1;
        setLinkStatus("ateransluter");
        const message = err instanceof Error ? err.message : "TV-vyn kunde inte läsas.";
        if (message.includes("saknas") || message.includes("TV-sessionen")) {
          const created = await api<TvBrowserSession>("/api/tv/session", { method: "POST" });
          if (!alive) return;
          persist({ ...created, paired: false, view: null, audioReady: false });
          setPaired(false);
          setView(null);
          setAudioReady(false);
          return;
        }
        if (failures > 1) setError("Återansluter till utredningen…");
      }
    };

    void pull();
    const poll = window.setInterval(() => {
      void pull();
    }, 1200);
    return () => {
      alive = false;
      stopWatch();
      window.clearInterval(poll);
    };
  }, [session?.pairingCode, session?.token]);

  useEffect(() => {
    const audio = audioRef.current;
    const clip = view?.tv.audio;
    if (!audio || !audioReady || !clip?.clipId || !view) return;
    const resolved = resolveClip(grisslehamn, clip.clipId);
    if (!resolved) return;
    const testimonyId = parseTestimonyClipId(clip.clipId);
    if (!clip.playing) {
      audio.pause();
      window.speechSynthesis?.cancel();
      return;
    }
    if (!audio.src.endsWith(resolved.url)) audio.src = resolved.url;
    const elapsed = (Date.now() - new Date(clip.updatedAt).getTime()) / 1000;
    const target = clip.offsetMs / 1000 + elapsed;
    if (Math.abs(audio.currentTime - target) > 0.7) audio.currentTime = Math.max(0, target);
    void audio.play().catch(() => {
      if (!testimonyId || !resolved.transcript || !window.speechSynthesis) return;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(speechText(resolved.transcript));
      utterance.lang = "sv-SE";
      window.speechSynthesis.speak(utterance);
    });
  }, [view, audioReady]);

  async function enterFullscreen() {
    try {
      await document.documentElement.requestFullscreen?.();
    } catch {
      // Some TV browsers block fullscreen; the board still works.
    }
  }

  async function unlock() {
    if (!session) return;
    await enterFullscreen();
    const audio = audioRef.current;
    if (audio) {
      audio.src = "/audio/rostbrevlada-bryggan.wav";
      await audio.play().then(() => audio.pause()).catch(() => undefined);
    }
    await api("/api/tv/audio", {
      method: "POST",
      body: JSON.stringify({ pairingCode: session.pairingCode, token: session.token }),
    });
    setAudioReady(true);
    const next = { ...session, audioReady: true };
    saveTvSession(next);
    setSession(next);
  }

  if (!session) {
    return <main className="tv"><h1>Startar TV-vyn…</h1>{error ? <p>{error}</p> : null}</main>;
  }

  if (!paired || !view) {
    return (
      <main className="tv pair">
        <p className="kicker">Veckans Fall · Stora Mysterier</p>
        <h1>Koppla TV:n</h1>
        <p className="tv-lead">Skanna koden med utredningsledarens mobil. Ingen behöver skriva fallkoden med fjärrkontrollen.</p>
        {qr ? <img className="qr" src={qr} alt={`QR-kod för ${session.pairingCode}`} /> : null}
        <p className="pair-code">{session.pairingCode}</p>
        <p>Utredningsledaren skannar QR-koden eller skriver TV-koden på mobilen. TV:n följer sedan utredningen, även om skärmen laddas om.</p>
        {linkStatus === "ateransluter" ? <p>Återansluter…</p> : null}
        {error ? <p>{error}</p> : null}
      </main>
    );
  }

  const focus = view.evidence.find((item) => item.id === view.tv.focusEvidenceId) ?? view.evidence[0];

  return (
    <main className="tv board">
      <header>
        <div>
          <p className="kicker">{view.code} · {view.location}</p>
          <h1>{view.caseTitle}</h1>
          <p>{view.players.map((player) => player.name).join(" · ")} · Tillförlitlighet {view.credibility}</p>
        </div>
        {linkStatus === "ateransluter" ? <p className="tv-sound">Återansluter till utredningen…</p> : null}
      </header>

      {!audioReady ? (
        <button className="tv-start" onClick={() => void unlock()}>
          <span className="fs-icon" aria-hidden="true">⛶</span> Starta ljud
        </button>
      ) : (
        <p className="tv-sound">
          Ljudet är på. Styr utredningen från mobilerna.
          <button className="fs-mini" onClick={() => void enterFullscreen()} aria-label="Helskärm">⛶</button>
        </p>
      )}

      {view.consumed && view.solution ? (
        <section className="tv-panel dossier tv-fill">
          <p className="kicker">Facit</p>
          <h2>{view.solution.culpritName}</h2>
          <p>{view.solution.summary}</p>
          {view.prosecutionReport ? (
            <>
              <p>Åtalet höll {view.prosecutionReport.score} av {view.prosecutionReport.max}.</p>
              <p>Funna dolda ledtrådar: {view.prosecutionReport.foundClues.join(", ") || "inga"}</p>
              <p>Missade: {view.prosecutionReport.missedClues.join(", ") || "inga"}</p>
            </>
          ) : null}
        </section>
      ) : null}

      {view.tv.view === "tavla" && !view.consumed ? (
        <section className="tv-grid tavla">
          <article className="tv-panel dossier">
            <p className="kicker">Aktmapp</p>
            <h2>Röd tråd</h2>
            <p>{view.intro}</p>
            <p>Offer: {view.victim}</p>
          </article>
          <article className="tv-panel dossier">
            <p className="kicker">Bevisförteckning</p>
            <h2>Öppnade bevis</h2>
            <ul>{view.evidence.map((item) => <li key={item.id}>{item.title}</li>)}</ul>
          </article>
          <article className="tv-panel dossier">
            <p className="kicker">Tidslinje</p>
            <h2>Senaste tidslinjen</h2>
            <ul>{view.timeline.slice(-5).map((event) => <li key={event.id}>{event.time} · {event.title}</li>)}</ul>
          </article>
        </section>
      ) : null}

      {view.tv.view === "misstankta" ? (
        <section className="tv-suspects">
          {view.suspects.map((suspect) => (
            <SuspectDossier
              key={suspect.id}
              suspect={suspect}
              compact
              listenOnly
              remotePlaying={view.tv.audio.playing && view.tv.audio.clipId === `testimony:${suspect.id}`}
            />
          ))}
        </section>
      ) : null}

      {view.tv.view === "tidslinje" ? (
        <ol className="tv-timeline">
          {view.timeline.map((event) => (
            <li key={event.id}><strong>{event.time}</strong> {event.title}<span>{event.detail}</span></li>
          ))}
        </ol>
      ) : null}

      {view.tv.view === "bevis" && focus ? (
        <section className={`tv-panel focus dossier kind-${focus.kind} tv-fill`}>
          <p className="kicker">Bevis i fokus · {focus.kind}</p>
          <h2>{focus.title}</h2>
          <EvidenceDocument item={focus} compact />
        </section>
      ) : null}

      {view.tv.view === "forhor" ? (
        <section className="tv-panel dossier tv-fill">
          <p className="kicker">Förhörsprotokoll</p>
          <h2>Förhör och ljudklipp</h2>
          {view.lastInterrogation ? <p>{view.lastInterrogation.message}</p> : <p>Inget förhör har hållits än.</p>}
          {view.testimonies.slice(-3).map((item) => <p key={item.id}><strong>{item.title}.</strong> {item.body}</p>)}
          <p>{view.tv.audio.playing ? "Ljudklippet spelas." : "Ljudklippet är pausat."}</p>
        </section>
      ) : null}

      <p className="tv-disclaimer">{view.disclaimer}</p>
      <audio ref={audioRef} />
    </main>
  );
}
