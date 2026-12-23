"use client";

import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { PierDiagram } from "@/components/PierDiagram";
import type { RoomView } from "@/game/view";
import { api, watchRoom } from "@/lib/client";

interface TvSession {
  pairingCode: string;
  token: string;
}

const KEY = "vf-stora-tv";

export function TvApp() {
  const [session, setSession] = useState<TvSession | null>(null);
  const [qr, setQr] = useState("");
  const [view, setView] = useState<RoomView | null>(null);
  const [paired, setPaired] = useState(false);
  const [audioReady, setAudioReady] = useState(false);
  const [error, setError] = useState("");
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    if (saved) {
      setSession(JSON.parse(saved) as TvSession);
      return;
    }
    void api<TvSession>("/api/tv/session", { method: "POST" }).then((created) => {
      localStorage.setItem(KEY, JSON.stringify(created));
      setSession(created);
    }).catch((err: unknown) => setError(err instanceof Error ? err.message : "TV-koden kunde inte skapas."));
  }, []);

  useEffect(() => {
    if (!session) return;
    const url = `${window.location.origin}/?tv=${encodeURIComponent(session.pairingCode)}`;
    void QRCode.toDataURL(url, { margin: 1, width: 420, color: { dark: "#1b4332", light: "#faf6ee" } }).then(setQr);
  }, [session]);

  useEffect(() => {
    if (!session) return;
    let alive = true;
    let stopWatch = () => {};
    const pull = async () => {
      const data = await api<{ paired: boolean; view: RoomView | null }>(
        `/api/tv/state?pairingCode=${encodeURIComponent(session.pairingCode)}&token=${encodeURIComponent(session.token)}`,
      );
      if (!alive) return;
      setPaired(data.paired);
      setView(data.view);
      if (data.view?.code) {
        stopWatch();
        stopWatch = watchRoom(data.view.code, () => {
          void pull();
        });
      }
    };
    void pull().catch((err: unknown) => setError(err instanceof Error ? err.message : "TV-vyn kunde inte läsas."));
    const poll = window.setInterval(() => {
      void pull().catch(() => undefined);
    }, 1200);
    return () => {
      alive = false;
      stopWatch();
      window.clearInterval(poll);
    };
  }, [session]);

  useEffect(() => {
    const audio = audioRef.current;
    const clip = view?.tv.audio;
    if (!audio || !audioReady || !clip?.clipId || !view) return;
    const evidence = view.evidence.find((item) => item.id === clip.clipId);
    if (!evidence?.audioSrc) return;
    if (!audio.src.endsWith(evidence.audioSrc)) audio.src = evidence.audioSrc;
    const elapsed = clip.playing ? (Date.now() - new Date(clip.updatedAt).getTime()) / 1000 : 0;
    const target = clip.offsetMs / 1000 + elapsed;
    if (Math.abs(audio.currentTime - target) > 0.7) audio.currentTime = Math.max(0, target);
    if (clip.playing) void audio.play().catch(() => undefined);
    else audio.pause();
  }, [view, audioReady]);

  async function unlock() {
    if (!session) return;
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
  }

  if (!session) {
    return <main className="tv"><h1>Startar TV-vyn…</h1>{error ? <p>{error}</p> : null}</main>;
  }

  if (!paired || !view) {
    return (
      <main className="tv pair">
        <p className="kicker">Veckans Fall · Stora Mysterier</p>
        <h1>Koppla TV:n</h1>
        <p className="tv-lead">Skanna koden med en mobil. Ingen behöver skriva fallkoden med fjärrkontrollen.</p>
        {qr ? <img className="qr" src={qr} alt={`QR-kod för ${session.pairingCode}`} /> : null}
        <p className="pair-code">{session.pairingCode}</p>
        <p>Öppna länken på mobilen, ange fallkoden och gå med. TV:n följer sedan utredningen.</p>
        {error ? <p>{error}</p> : null}
      </main>
    );
  }

  const focus = view.evidence.find((item) => item.id === view.tv.focusEvidenceId) ?? view.evidence[0];

  return (
    <main className="tv board">
      <header>
        <p className="kicker">{view.code} · {view.location}</p>
        <h1>{view.caseTitle}</h1>
        <p>{view.players.map((player) => player.name).join(" · ")}</p>
      </header>

      {!audioReady ? (
        <button className="tv-start" onClick={() => void unlock()}>Starta utredningen med ljud</button>
      ) : (
        <p className="tv-sound">Ljudet är på. Styr utredningen från mobilerna.</p>
      )}

      {view.consumed && view.solution ? (
        <section className="tv-panel">
          <h2>Facit · {view.solution.culpritName}</h2>
          <p>{view.solution.summary}</p>
        </section>
      ) : null}

      {view.tv.view === "tavla" && !view.consumed ? (
        <section className="tv-grid">
          <article className="tv-panel">
            <h2>Röd tråd</h2>
            <p>{view.intro}</p>
            <p>Offer: {view.victim}</p>
          </article>
          <article className="tv-panel">
            <h2>Öppnade bevis</h2>
            <ul>{view.evidence.map((item) => <li key={item.id}>{item.title}</li>)}</ul>
          </article>
          <article className="tv-panel">
            <h2>Senaste tidslinjen</h2>
            <ul>{view.timeline.slice(-4).map((event) => <li key={event.id}>{event.time} · {event.title}</li>)}</ul>
          </article>
        </section>
      ) : null}

      {view.tv.view === "misstankta" ? (
        <section className="tv-grid">
          {view.suspects.map((suspect) => (
            <article className="tv-panel" key={suspect.id}>
              <div className="mono big" style={{ background: suspect.accent }}>{suspect.monogram}</div>
              <h2>{suspect.name}</h2>
              <p>{suspect.role}</p>
              <p>{suspect.claimedAlibi}</p>
            </article>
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
        <section className="tv-panel focus">
          <p className="kicker">Bevis i fokus</p>
          <h2>{focus.title}</h2>
          {focus.fragmentBadge ? <p>{focus.fragmentBadge}</p> : null}
          {focus.diagram === "brygga" ? <PierDiagram /> : null}
          {focus.fragments.map((fragment) => <pre key={fragment.id}>{fragment.body}</pre>)}
          {focus.body ? <p>{focus.body}</p> : <p>{focus.summary}</p>}
        </section>
      ) : null}

      {view.tv.view === "forhor" ? (
        <section className="tv-panel">
          <h2>Förhör och ljudklipp</h2>
          {view.lastInterrogation ? <p>{view.lastInterrogation.message}</p> : <p>Inget förhör har hållits än.</p>}
          {view.testimonies.slice(-3).map((item) => <p key={item.id}><strong>{item.title}.</strong> {item.body}</p>)}
          <p>{view.tv.audio.playing ? "Ljudklippet spelas." : "Ljudklippet är pausat."}</p>
        </section>
      ) : null}

      <audio ref={audioRef} />
    </main>
  );
}
