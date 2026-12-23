"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { PierDiagram } from "@/components/PierDiagram";
import type { RoomAction } from "@/game/engine";
import type { RoomView } from "@/game/view";
import { api, loadSession, saveSession, watchRoom, type Session } from "@/lib/client";

type Tab = "bevis" | "forhor" | "tidslinje" | "etapp" | "ledtrad";

const TABS: { id: Tab; label: string }[] = [
  { id: "bevis", label: "Aktmapp & Bevis" },
  { id: "forhor", label: "Misstänkta & Förhör" },
  { id: "tidslinje", label: "Tidslinje" },
  { id: "etapp", label: "Etapper & Lösning" },
  { id: "ledtrad", label: "Ledtrådstrappa" },
];

export function PhoneApp() {
  const [code, setCode] = useState("ROSLAGEN-TEST");
  const [name, setName] = useState("");
  const [tvCode, setTvCode] = useState("");
  const [session, setSession] = useState<Session | null>(null);
  const [view, setView] = useState<RoomView | null>(null);
  const [preview, setPreview] = useState<{ players: { slot: number; name: string }[]; status: string } | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [tab, setTab] = useState<Tab>("bevis");
  const [suspectId, setSuspectId] = useState("mats");
  const [evidenceId, setEvidenceId] = useState("kvitto");
  const [confirmReveal, setConfirmReveal] = useState(false);
  const [hostMenu, setHostMenu] = useState(false);
  const [tvFormOpen, setTvFormOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const testimonyRef = useRef<HTMLDivElement | null>(null);
  const attemptedTv = useRef("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tv = params.get("tv");
    if (tv) setTvCode(tv.toUpperCase());
    const saved = loadSession();
    if (saved) {
      setSession(saved);
      setCode(saved.code);
      setName(saved.name);
    }
  }, []);

  useEffect(() => {
    if (!session) return;
    let alive = true;
    const pull = async () => {
      try {
        const data = await api<{ view: RoomView }>(
          `/api/state?code=${encodeURIComponent(session.code)}&token=${encodeURIComponent(session.token)}`,
        );
        if (alive) setView(data.view);
      } catch {
        if (alive) setError("Kunde inte hämta utredningen. Försök återansluta.");
      }
    };
    void pull();
    const stop = watchRoom(session.code, () => {
      void pull();
    });
    const beat = window.setInterval(() => {
      void api("/api/action", {
        method: "POST",
        body: JSON.stringify({ code: session.code, token: session.token, action: { type: "heartbeat" } }),
      }).catch(() => undefined);
    }, 8000);
    return () => {
      alive = false;
      stop();
      window.clearInterval(beat);
    };
  }, [session]);

  useEffect(() => {
    const audio = audioRef.current;
    const clip = view?.tv.audio;
    if (!audio || !clip?.clipId) return;
    const evidence = view?.evidence.find((item) => item.id === clip.clipId);
    if (!evidence?.audioSrc) return;
    if (audio.src !== new URL(evidence.audioSrc, window.location.origin).href) audio.src = evidence.audioSrc;
    const target = clip.offsetMs / 1000 + (clip.playing ? (Date.now() - new Date(clip.updatedAt).getTime()) / 1000 : 0);
    if (Math.abs(audio.currentTime - target) > 0.6) audio.currentTime = Math.max(0, target);
    if (clip.playing) void audio.play().catch(() => undefined);
    else audio.pause();
  }, [view]);

  async function lookup() {
    setError("");
    try {
      const data = await api<{ players: { slot: number; name: string }[]; status: string }>(
        `/api/preview?code=${encodeURIComponent(code)}`,
      );
      setPreview(data);
    } catch (err) {
      setPreview(null);
      setError(err instanceof Error ? err.message : "Okänd kod.");
    }
  }

  async function join(slot?: number, joinName?: string) {
    setError("");
    try {
      const data = await api<{ token: string; slot: number; view: RoomView }>("/api/join", {
        method: "POST",
        body: JSON.stringify({
          code,
          name: joinName ?? name,
          slot,
          token: session?.token,
        }),
      });
      const next = { code: data.view.code, token: data.token, slot: data.slot, name: joinName ?? name };
      saveSession(next);
      setSession(next);
      setView(data.view);
      if (tvCode) await pair(data.view.code, data.token, tvCode);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Kunde inte gå med.");
    }
  }

  async function pair(roomCode: string, token: string, pairingCode: string) {
    try {
      const data = await api<{ view: RoomView }>("/api/tv/pair", {
        method: "POST",
        body: JSON.stringify({ code: roomCode, token, pairingCode }),
      });
      setView(data.view);
      setNotice("TV:n är kopplad.");
      setTvCode("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Kunde inte koppla TV:n.");
    }
  }

  async function unpair() {
    if (!session) return;
    setError("");
    try {
      const data = await api<{ view: RoomView; message?: string }>("/api/tv/unpair", {
        method: "POST",
        body: JSON.stringify({ code: session.code, token: session.token }),
      });
      setView(data.view);
      setNotice(data.message ?? "TV:n är frånkopplad.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Kunde inte koppla från TV:n.");
    }
  }

  async function act(action: RoomAction) {
    if (!session) return;
    setError("");
    try {
      const data = await api<{ view: RoomView; message?: string }>("/api/action", {
        method: "POST",
        body: JSON.stringify({ code: session.code, token: session.token, action }),
      });
      setView(data.view);
      if (data.message && action.type !== "interrogate" && action.type !== "heartbeat") setNotice(data.message);
      if (action.type === "interrogate") {
        setNotice("");
        window.setTimeout(() => testimonyRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Handlingen gick inte.");
    }
  }

  async function createCode() {
    setError("");
    const data = await api<{ code: string }>("/api/codes", { method: "POST" });
    setCode(data.code);
    setPreview(null);
    setNotice(`Ny testkod: ${data.code}`);
  }

  const tvPaired = Boolean(view?.tv.paired);
  const tvConnected = Boolean(view?.tv.connected);
  const openStage = view?.stages.find((stage) => stage.open);
  const hostCanManageTv = Boolean(view?.you?.actingHost || view?.you?.isHost);

  useEffect(() => {
    if (!session || !view || !tvCode || !hostCanManageTv) return;
    if (view.tv.paired && view.tv.pairingCode === tvCode) return;
    if (attemptedTv.current === `${session.code}:${tvCode}`) return;
    attemptedTv.current = `${session.code}:${tvCode}`;
    void pair(session.code, session.token, tvCode);
  }, [session, view, tvCode, hostCanManageTv]);

  function tvStatusLabel() {
    if (tvConnected) return "TV ansluten";
    if (tvPaired) return "TV frånkopplad";
    return "Ingen TV kopplad";
  }

  function tvHostPanel(compact = false) {
    if (!hostCanManageTv || !session) return null;
    const showForm = !compact || !tvConnected || tvFormOpen;
    return (
      <section className={`card tv-host ${compact ? "compact" : ""}`} aria-labelledby="tv-host-title">
        <p className="kicker">Utredningstavla</p>
        <h2 id="tv-host-title">Anslut / återanslut TV</h2>
        <p className={`tv-status ${tvConnected ? "live" : tvPaired ? "dropped" : ""}`} role="status">
          {tvStatusLabel()}
          {view?.tv.pairingCode ? ` · ${view.tv.pairingCode}` : ""}
        </p>
        {compact ? null : (
          <p className="fine">Skanna QR-koden på TV:n eller skriv koden. Fungerar även mitt i utredningen.</p>
        )}
        {showForm ? (
          <>
            <label>
              TV-kod
              <input
                value={tvCode}
                onChange={(event) => setTvCode(event.target.value.toUpperCase())}
                placeholder="TV-4821"
                autoCapitalize="characters"
                inputMode="text"
              />
            </label>
            <div className="row">
              <button
                className="primary"
                onClick={() => session && tvCode && void pair(session.code, session.token, tvCode)}
              >
                Anslut / återanslut TV
              </button>
              {tvPaired ? (
                <button onClick={() => void unpair()}>Koppla från TV</button>
              ) : null}
            </div>
          </>
        ) : (
          <div className="row">
            <button className="primary" onClick={() => setTvFormOpen(true)}>Anslut / återanslut TV</button>
            <button onClick={() => void unpair()}>Koppla från TV</button>
          </div>
        )}
      </section>
    );
  }

  const focusedAudio = useMemo(
    () => view?.evidence.find((item) => item.audioSrc) ?? null,
    [view],
  );

  if (!session || !view) {
    return (
      <main className="phone">
        <p className="kicker">Veckans Fall</p>
        <h1>Stora Mysterier</h1>
        <p className="lede">Ett pilotfall för 1–4 mobiler. TV:n är valfri. Inga köp, bara testkoder.</p>
        <section className="card dossier">
          <p className="kicker">Aktmapp</p>
          <h2>Öppna utredningen</h2>
          <label>
            Fallkod
            <input value={code} onChange={(event) => setCode(event.target.value.toUpperCase())} autoCapitalize="characters" />
          </label>
          <label>
            Ditt namn
            <input value={name} onChange={(event) => setName(event.target.value)} maxLength={24} placeholder="Anna" />
          </label>
          {tvCode ? <p className="note">TV-kod från skärmen: {tvCode}</p> : null}
          <div className="row">
            <button className="primary" onClick={() => void join()}>Gå med</button>
            <button onClick={() => void lookup()}>Visa platser</button>
          </div>
          <button onClick={() => void createCode()}>Skapa testkod</button>
          <p className="fine">Förifyllda testkoder: ROSLAGEN-TEST, GRISSLE-TEST, BRYGGA-TEST.</p>
        </section>
        {preview ? (
          <section className="card">
            <h2>Platser i {code}</h2>
            {preview.players.length === 0 ? <p>Koden är oanvänd. Första mobilen blir utredningsledare.</p> : null}
            {preview.players.map((player) => (
              <button key={player.slot} className="slot" onClick={() => void join(player.slot, player.name)}>
                Återanslut som {player.name}
              </button>
            ))}
          </section>
        ) : null}
        {error ? <p className="error">{error}</p> : null}
        {notice ? <p className="note">{notice}</p> : null}
        <a className="tv-link" href="/tv">Öppna TV-vyn</a>
      </main>
    );
  }

  if (view.status === "lobby") {
    return (
      <main className="phone">
        <header className="top">
          <div>
            <p className="kicker">{view.code}</p>
            <h1>Väntrum</h1>
          </div>
          <button className="ghost" onClick={() => { saveSession(null); setSession(null); setView(null); }}>Lämna</button>
        </header>
        <p>{view.you?.isHost ? "Du är utredningsledare." : "Vänta tills utredningsledaren startar."}</p>
        <ul className="players">
          {view.players.map((player) => (
            <li key={player.slot}>
              <strong>Spelare {player.slot}</strong> {player.name}
              {player.isHost ? " · Utredningsledare" : ""}
              {player.connected ? "" : " · frånkopplad"}
            </li>
          ))}
        </ul>
        {tvHostPanel()}
        {view.you?.actingHost ? (
          <button className="primary" onClick={() => void act({ type: "start" })}>Alla inne – starta utredningen</button>
        ) : null}
        {error ? <p className="error">{error}</p> : null}
        {notice ? <p className="note">{notice}</p> : null}
      </main>
    );
  }

  if (view.consumed && view.solution) {
    return (
      <main className="phone">
        <p className="kicker">Förbrukad kod · {view.code}</p>
        <h1>Facit</h1>
        <section className="card">
          <h2>{view.solution.culpritName}</h2>
          <p>{view.solution.summary}</p>
          <p><strong>Alibi som sprack:</strong> {view.solution.brokenAlibi}</p>
          <p><strong>Motiv:</strong> {view.solution.motive}</p>
          <ul>
            {view.solution.reveal.map((line) => <li key={line}>{line}</li>)}
          </ul>
        </section>
        <p className="fine">Koden kan inte startas om som ett nytt fall.</p>
      </main>
    );
  }

  return (
    <main className="phone game">
      <header className="top">
        <div>
          <p className="kicker">{view.code} · Spelare {view.you?.slot}</p>
          <h1>{view.caseTitle}</h1>
        </div>
        {view.you?.actingHost ? <button className="ghost" onClick={() => setHostMenu((open) => !open)}>Meny</button> : null}
      </header>
      {hostMenu ? (
        <div className="card">
          <button onClick={() => void act({ type: "releaseFragments" })}>Släpp loss spelares ledtrådar — visa alla delar för gruppen</button>
        </div>
      ) : null}
      {tvHostPanel(true)}
      <nav className="tabs">
        {TABS.map((item) => (
          <button key={item.id} className={tab === item.id ? "active" : ""} onClick={() => setTab(item.id)}>{item.label}</button>
        ))}
      </nav>
      {tvPaired ? (
        <div className="tvbar">
          <span>{tvConnected ? "TV ansluten" : "TV frånkopplad"}</span>
          <button onClick={() => void act({ type: "setTvView", view: "tavla" })}>TV: tavla</button>
          <button onClick={() => void act({ type: "setTvView", view: "misstankta" })}>TV: misstänkta</button>
          <button onClick={() => void act({ type: "setTvView", view: "tidslinje" })}>TV: tidslinje</button>
        </div>
      ) : null}

      {tab === "bevis" ? (
        <section className="stack">
          <p>{view.intro}</p>
          {view.evidence.map((item) => (
            <article className={`card dossier kind-${item.kind}`} key={item.id}>
              <p className="kicker">{item.kind}</p>
              <h2>{item.title}</h2>
              <p>{item.summary}</p>
              {item.fragmentBadge ? <p className="badge">{item.fragmentBadge}</p> : null}
              {item.diagram === "brygga" ? <PierDiagram /> : null}
              {item.fragments.length > 0
                ? item.fragments.map((fragment) => (
                    <pre className="fragment" key={fragment.id}>{fragment.body}</pre>
                  ))
                : null}
              {item.body ? <p className="body">{item.body}</p> : null}
              {item.audioSrc ? (
                <div className="audio">
                  <audio ref={audioRef} controls src={item.audioSrc} />
                  <p className="fine">{item.audioCaption}</p>
                  <button onClick={() => void act({ type: "audio", clipId: item.id, playing: true, offsetMs: 0 })}>Spela upp</button>
                  <button onClick={() => void act({ type: "audio", clipId: item.id, playing: false, offsetMs: 0 })}>Pausa</button>
                </div>
              ) : null}
              {tvPaired ? (
                <button onClick={() => void act({ type: "focusEvidence", evidenceId: item.id })}>Visa på TV:n</button>
              ) : null}
            </article>
          ))}
        </section>
      ) : null}

      {tab === "forhor" ? (
        <section className="stack">
          <div className="card">
            <h2>Förhör</h2>
            <label>
              Misstänkt
              <select value={suspectId} onChange={(event) => setSuspectId(event.target.value)}>
                {view.suspects.map((suspect) => <option key={suspect.id} value={suspect.id}>{suspect.name}</option>)}
              </select>
            </label>
            <label>
              Bevis
              <select value={evidenceId} onChange={(event) => setEvidenceId(event.target.value)}>
                {view.evidence.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
              </select>
            </label>
            <button className="primary" onClick={() => void act({ type: "interrogate", suspectId, evidenceId })}>Konfrontera</button>
            {view.lastInterrogation ? <p className={view.lastInterrogation.ok ? "note" : "error"}>{view.lastInterrogation.message}</p> : null}
          </div>
          <div ref={testimonyRef}>
            {view.testimonies.map((item) => (
              <article className="card" key={item.id}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
          {view.suspects.map((suspect) => (
            <article className="card suspect" key={suspect.id}>
              <div className="mono" style={{ background: suspect.accent }}>{suspect.monogram}</div>
              <div>
                <h2>{suspect.name}</h2>
                <p className="fine">{suspect.role}</p>
                <p>{suspect.profile}</p>
                <p><strong>Påstått alibi:</strong> {suspect.claimedAlibi}</p>
              </div>
            </article>
          ))}
        </section>
      ) : null}

      {tab === "tidslinje" ? (
        <ol className="timeline">
          {view.timeline.map((event) => (
            <li key={event.id}>
              <strong>{event.time}</strong>
              <span>{event.title}</span>
              <p>{event.detail}</p>
            </li>
          ))}
        </ol>
      ) : null}

      {tab === "etapp" ? (
        <section className="stack">
          {view.stages.map((stage) => (
            <article className="card" key={stage.id}>
              <h2>{stage.title}</h2>
              <p>{stage.prompt}</p>
              {stage.completed ? <p className="note">Löst.</p> : null}
              {stage.open ? stage.choices.map((choice) => (
                <button key={choice.id} onClick={() => void act({ type: "solveStage", stageId: stage.id, answerId: choice.id })}>
                  {choice.label}
                </button>
              )) : null}
              {!stage.open && !stage.completed ? <p className="fine">Låst tills föregående etapp är löst.</p> : null}
            </article>
          ))}
          <button className="danger" onClick={() => setConfirmReveal(true)}>Visa facit (förbrukar koden)</button>
        </section>
      ) : null}

      {tab === "ledtrad" && openStage ? (
        <section className="card">
          <h2>{openStage.title}</h2>
          {openStage.hints.map((hint) => <p key={hint}>{hint}</p>)}
          <button onClick={() => void act({ type: "hint", stageId: openStage.id })}>Nästa ledtråd</button>
        </section>
      ) : null}

      {confirmReveal ? (
        <div className="modal" role="dialog" aria-modal="true">
          <div className="card">
            <h2>Visa facit?</h2>
            <p>Koden förbrukas och kan inte startas om som ett nytt fall. Sammanfattningen går fortfarande att läsa.</p>
            <button className="danger" onClick={() => { setConfirmReveal(false); void act({ type: "reveal" }); }}>Ja, visa facit</button>
            <button onClick={() => setConfirmReveal(false)}>Avbryt</button>
          </div>
        </div>
      ) : null}

          {error ? <p className="error">{error}</p> : null}
      {notice ? <p className="note">{notice}</p> : null}
    </main>
  );
}
