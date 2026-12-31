import { useMemo, useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { getLocalizedCase, localizeRoomView } from "@/cases/localize";
import { DebriefPanel, useExistingVideoState } from "@/components/DebriefPanel";
import { TvVideoOverlay } from "@/components/TvVideo";
import { CaseMapTimeline } from "@/components/CaseMapTimeline";
import { LocaleSwitcher } from "@/components/LocaleSwitcher";
import { CorkBoard } from "@/components/CorkBoard";
import { TvScrollArea } from "@/components/TvScrollArea";
import { EvidenceDocument } from "@/components/EvidenceDocument";
import { SuspectDossier } from "@/components/SuspectDossier";
import { parseStageIntroClipId, parseTestimonyClipId, RESOLUTION_CLIP_ID, resolveClip, speechText } from "@/game/audio";
import { TvSoundscape } from "@/lib/soundscape";
import { getCase, getCaseMetrics } from "@/cases/registry";
import { formatPlayTime } from "@/cases/case-metrics";
import type { RoomView } from "@/game/view";
import { t, useLocale } from "@/i18n";
import {
  getVisibleTvStageIntro,
  isTvClipActive,
  markCaseIntroVideoSeen,
  shouldAutoPlayCaseIntroVideo,
  tvAudioPlaybackKey,
} from "@/lib/playtest-ux";
import { api, loadTvSession, saveTvSession, watchRoom, type TvBrowserSession } from "@/lib/client";
import { isFinishedCaseView, shouldTvStartFreshOnLoad } from "@/lib/session-resume";

function canSeek(media: HTMLMediaElement): boolean {
  return media.seekable.length > 0 && media.seekable.end(media.seekable.length - 1) > 0;
}

export function TvApp() {
  const [locale] = useLocale();
  const [session, setSession] = useState<TvBrowserSession | null>(null);
  const [qr, setQr] = useState("");
  const [rawView, setView] = useState<RoomView | null>(null);
  const view = useMemo(() => (rawView ? localizeRoomView(rawView, locale) : null), [rawView, locale]);
  const [paired, setPaired] = useState(false);
  const [audioReady, setAudioReady] = useState(false);
  const [audioElPlaying, setAudioElPlaying] = useState(false);
  const [finishedPlaybackKey, setFinishedPlaybackKey] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [linkStatus, setLinkStatus] = useState<"ansluten" | "ateransluter">("ansluten");
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const startedPlayback = useRef("");
  const sessionRef = useRef<TvBrowserSession | null>(null);
  const soundscapeRef = useRef<TvSoundscape | null>(null);
  const [introVideoOpen, setIntroVideoOpen] = useState(false);
  const [sessionAudioUnlocked, setSessionAudioUnlocked] = useState<boolean | null>(null);
  const [dismissedTvVideo, setDismissedTvVideo] = useState<string | null>(null);
  const finishedLocalIntroRoom = useRef<string | null>(null);
  const remoteVideo = view?.tv.video ?? null;
  const remoteVideoKey = view && remoteVideo ? view.code + ":" + remoteVideo.id : "";
  const [observedRemoteVideo, setObservedRemoteVideo] = useState("");
  if (remoteVideoKey && observedRemoteVideo !== remoteVideoKey) {
    setObservedRemoteVideo(remoteVideoKey);
    setIntroVideoOpen(false);
    if (remoteVideo?.auto && remoteVideo.playing && finishedLocalIntroRoom.current === view?.code) {
      setDismissedTvVideo(remoteVideoKey);
    }
  }
  const remoteVideoActive = Boolean(remoteVideo?.playing && dismissedTvVideo !== remoteVideoKey);
  const tvVideoOpen = remoteVideoActive || introVideoOpen;
  const probedIntroVideoState = useExistingVideoState(view?.introVideoCandidates ?? (view?.introVideoUrl ? [view.introVideoUrl] : []));
  const probedIntroVideo = probedIntroVideoState.src;
  const introVideoSrc = view?.introVideoUrl ?? probedIntroVideo;
  const introVideoCheckedRoom = useRef<string | null>(null);
  const prevMetricsRef = useRef<{ code: string; completedStages: number; hiddenClues: number; consumed: boolean; boardPins: number } | null>(null);
  // True while a TV session restored from localStorage has not yet been checked against the
  // server: if that restored room turns out to be finished, the TV starts fresh (new TV code + QR).
  const restoredCheckPending = useRef(false);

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
    const engine = new TvSoundscape();
    soundscapeRef.current = engine;
    return () => {
      engine.dispose();
      soundscapeRef.current = null;
    };
  }, []);

  useEffect(() => {
    const saved = loadTvSession();
    if (saved?.pairingCode && saved.token && shouldTvStartFreshOnLoad(saved)) {
      // The saved room is already solved/revealed: do not stay stuck on the old resolution.
      saveTvSession(null);
    } else if (saved?.pairingCode && saved.token) {
      restoredCheckPending.current = Boolean(saved.paired || saved.roomCode || saved.view);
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
        const data = await api<{ paired: boolean; view: RoomView | null; audioUnlocked?: boolean }>(
          `/api/tv/state?pairingCode=${encodeURIComponent(session.pairingCode)}&token=${encodeURIComponent(session.token)}`,
        );
        if (!alive) return;
        failures = 0;
        setError("");
        setLinkStatus("ansluten");
        if (restoredCheckPending.current) {
          restoredCheckPending.current = false;
          if (data.paired && isFinishedCaseView(data.view)) {
            // Restored (reloaded) TV whose room was finished meanwhile: start fresh with a new code.
            const created = await api<TvBrowserSession>("/api/tv/session", { method: "POST" });
            if (!alive) return;
            persist({ ...created, paired: false, view: null, audioReady: false });
            setPaired(false);
            setView(null);
            setAudioReady(false);
            return;
          }
        }
        setPaired(data.paired);
        setView(data.view);
        setSessionAudioUnlocked(typeof data.audioUnlocked === "boolean" ? data.audioUnlocked : null);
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
    const mystery = getCase(view.caseId) ? getLocalizedCase(view.caseId, locale) : null;
    if (!mystery) return;
    const resolved = resolveClip(mystery, clip.clipId);
    if (!resolved) return;
    const testimonyId = parseTestimonyClipId(clip.clipId);
    if (tvVideoOpen || !clip.playing) {
      audio.pause();
      window.speechSynthesis?.cancel();
      setAudioElPlaying(false);
      return;
    }
    if (!audio.src.endsWith(resolved.url)) audio.src = resolved.url;
    const playbackKey = `${clip.clipId}|${clip.updatedAt}`;
    // A start from the beginning must be heard from the first word.
    // The TV often notices the start up to a poll later, and seeking to that
    // delay skipped the opening ("Jag låste" on Ingrid).
    if (clip.offsetMs === 0) {
      if (startedPlayback.current !== playbackKey) {
        startedPlayback.current = playbackKey;
        setFinishedPlaybackKey((prev) => (prev === playbackKey ? null : prev));
        if (canSeek(audio)) audio.currentTime = 0;
      } else if (audio.ended || finishedPlaybackKey === playbackKey) {
        // The room still says playing after the clip ends. Calling play()
        // again would restart it from the beginning.
        setFinishedPlaybackKey(playbackKey);
        return;
      }
    } else {
      const elapsed = (Date.now() - new Date(clip.updatedAt).getTime()) / 1000;
      const target = clip.offsetMs / 1000 + elapsed;
      if (canSeek(audio) && Math.abs(audio.currentTime - target) > 0.7) audio.currentTime = Math.max(0, target);
    }
    void audio.play().catch(() => {
      if (!testimonyId || !resolved.transcript || !window.speechSynthesis) {
        setAudioElPlaying(false);
        setFinishedPlaybackKey(playbackKey);
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(speechText(resolved.transcript));
      utterance.lang = locale === "en" ? "en-US" : "sv-SE";
      utterance.onstart = () => setAudioElPlaying(true);
      utterance.onend = () => {
        setAudioElPlaying(false);
        setFinishedPlaybackKey(playbackKey);
      };
      utterance.onerror = () => {
        setAudioElPlaying(false);
        setFinishedPlaybackKey(playbackKey);
      };
      window.speechSynthesis.speak(utterance);
    });
  }, [view, audioReady, finishedPlaybackKey, locale, tvVideoOpen]);

  // Atmospheric intro clip: auto-play once per room on the TV at Etapp 1.
  useEffect(() => {
    if (!paired || !view?.code || view.status !== "active") return;
    if (introVideoCheckedRoom.current === view.code) return;
    if (!view.introVideoUrl && probedIntroVideoState.pending) return;
    introVideoCheckedRoom.current = view.code;
    if (view.tv.video) {
      markCaseIntroVideoSeen(view.code);
      return;
    }
    if (shouldAutoPlayCaseIntroVideo(view ? { ...view, introVideoUrl: introVideoSrc } : view)) {
      markCaseIntroVideoSeen(view.code);
      setIntroVideoOpen(true);
    }
  }, [paired, view?.code, view?.status, view?.introVideoUrl, introVideoSrc, probedIntroVideoState.pending]);

  useEffect(() => {
    const engine = soundscapeRef.current;
    if (!engine) return;
    const sc = view?.soundscape ?? { ambientEnabled: true, cuesEnabled: true, ambientVolume: 0.2 };
    const speechActive = Boolean(audioElPlaying || isTvClipActive(view?.tv.audio, finishedPlaybackKey));
    engine.configureAmbient({
      // Keep the ambient bed quiet while the intro clip plays so its background-sound clues are heard.
      enabled: Boolean(audioReady && paired && view && sc.ambientEnabled && !tvVideoOpen),
      volume: sc.ambientVolume,
      ducked: speechActive,
    });
  }, [audioReady, paired, view, audioElPlaying, finishedPlaybackKey, tvVideoOpen]);

  useEffect(() => {
    if (tvVideoOpen) {
      audioRef.current?.pause();
      window.speechSynthesis?.cancel();
    }
  }, [tvVideoOpen]);

  useEffect(() => {
    if (!paired || !view?.code || !remoteVideo || !sessionRef.current) return;
    if (remoteVideo.kind === "intro") markCaseIntroVideoSeen(view.code);
    if (remoteVideo.playing && dismissedTvVideo === remoteVideoKey) {
      void reportTvVideoEnd(remoteVideo.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paired, remoteVideoKey, dismissedTvVideo]);

  async function reportTvVideoEnd(id: number) {
    const current = sessionRef.current;
    if (!current) return;
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        await api("/api/tv/video", {
          method: "POST",
          body: JSON.stringify({ pairingCode: current.pairingCode, token: current.token, id }),
        });
        return;
      } catch {
        await new Promise((resolve) => window.setTimeout(resolve, 700));
      }
    }
  }

  function closeRemoteVideo(id: number) {
    if (view) setDismissedTvVideo(view.code + ":" + id);
    finishedLocalIntroRoom.current = view && remoteVideo?.kind === "intro" ? view.code : finishedLocalIntroRoom.current;
    void reportTvVideoEnd(id);
  }

  async function unlockFromVideo() {
    const current = sessionRef.current ?? session;
    if (!current) return;
    setSessionAudioUnlocked(true);
    void soundscapeRef.current?.unlock();
    try {
      await api("/api/tv/audio", {
        method: "POST",
        body: JSON.stringify({ pairingCode: current.pairingCode, token: current.token }),
      });
      setAudioReady(true);
      const next = { ...(sessionRef.current ?? current), audioReady: true };
      saveTvSession(next);
      sessionRef.current = next;
      setSession(next);
    } catch {
      setError(locale === "en" ? "Could not save the TV sound setting." : "TV:ns ljudinställning kunde inte sparas.");
    }
  }

  useEffect(() => {
    if (!view) {
      prevMetricsRef.current = null;
      return;
    }
    const nextMetrics = {
      code: view.code,
      completedStages: view.stages.filter((s) => s.completed).length,
      hiddenClues: view.foundHiddenClueIds.length,
      consumed: view.consumed,
      boardPins: (view.boardLinks?.length ?? 0) + (view.boardNotes?.length ?? 0),
    };
    const prev = prevMetricsRef.current;
    prevMetricsRef.current = nextMetrics;
    if (!prev || prev.code !== nextMetrics.code) return;
    if (!audioReady || !view.soundscape?.cuesEnabled) return;
    const engine = soundscapeRef.current;
    if (!engine) return;

    if (!prev.consumed && nextMetrics.consumed) {
      engine.playCue("accusation");
    } else if (nextMetrics.completedStages > prev.completedStages) {
      engine.playCue("stage_unlock");
    } else if (nextMetrics.hiddenClues > prev.hiddenClues) {
      engine.playCue("clue_found");
    } else if (nextMetrics.boardPins > prev.boardPins) {
      engine.playCue("board_pin");
    }
  }, [view, audioReady]);

  async function updateTvSoundscape(patch: {
    ambientEnabled?: boolean;
    cuesEnabled?: boolean;
    ambientVolume?: number;
  }) {
    if (!session) return;
    setView((prev) =>
      prev
        ? {
            ...prev,
            soundscape: {
              ambientEnabled: patch.ambientEnabled ?? prev.soundscape.ambientEnabled,
              cuesEnabled: patch.cuesEnabled ?? prev.soundscape.cuesEnabled,
              ambientVolume:
                patch.ambientVolume !== undefined
                  ? Math.round(Math.max(0, Math.min(1, patch.ambientVolume)) * 100) / 100
                  : prev.soundscape.ambientVolume,
            },
          }
        : prev,
    );
    try {
      await api("/api/tv/soundscape", {
        method: "POST",
        body: JSON.stringify({
          pairingCode: session.pairingCode,
          token: session.token,
          ...patch,
        }),
      });
    } catch {
      // Synkas tillbaka vid nästa poll om nätet tappade ett paket.
    }
  }

  const disconnecting = useRef(false);
  const [disconnectArmed, setDisconnectArmed] = useState(false);

  /** Koppla loss TV:n från rummet och visa parkopplingsskärmen med en ny TV-kod. Rummet på mobilerna påverkas inte. */
  async function disconnectTv() {
    if (!session || disconnecting.current) return;
    if (!disconnectArmed) {
      setDisconnectArmed(true);
      window.setTimeout(() => setDisconnectArmed(false), 6000);
      return;
    }
    setDisconnectArmed(false);
    disconnecting.current = true;
    try {
      audioRef.current?.pause();
      window.speechSynthesis?.cancel();
      await api("/api/tv/disconnect", {
        method: "POST",
        body: JSON.stringify({ pairingCode: session.pairingCode, token: session.token }),
      }).catch(() => undefined);
      const created = await api<TvBrowserSession>("/api/tv/session", { method: "POST" });
      const fresh = { ...created, paired: false, view: null, audioReady: sessionRef.current?.audioReady ?? false };
      saveTvSession(fresh);
      sessionRef.current = fresh;
      restoredCheckPending.current = false;
      setSession(fresh);
      setPaired(false);
      setView(null);
      setIntroVideoOpen(false);
      setFinishedPlaybackKey(null);
      startedPlayback.current = "";
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "TV:n kunde inte kopplas loss.");
    } finally {
      disconnecting.current = false;
    }
  }

  async function updateTvOnlyAudio(enabled: boolean) {
    if (!session) return;
    setView((prev) => (prev ? { ...prev, tvOnlyAudio: enabled } : prev));
    try {
      await api("/api/tv/setting", {
        method: "POST",
        body: JSON.stringify({ pairingCode: session.pairingCode, token: session.token, tvOnlyAudio: enabled }),
      });
    } catch {
      // Synkas tillbaka vid nästa poll.
    }
  }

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
    await soundscapeRef.current?.unlock();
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
    setSessionAudioUnlocked(true);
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
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, width: "100%", maxWidth: 680 }}>
          <p className="kicker" style={{ margin: 0 }}>{t("tv.pairKicker", undefined, locale)}</p>
          <LocaleSwitcher compact />
        </div>
        <h1>{t("tv.pairTitle", undefined, locale)}</h1>
        <p className="tv-lead">{t("tv.pairStep2", undefined, locale)}</p>
        {qr ? <img className="qr" src={qr} alt={`QR-kod för ${session.pairingCode}`} /> : null}
        <p className="pair-code">{session.pairingCode}</p>
        <p>{t("tv.pairHelp", undefined, locale)}</p>
        <p className="tv-cast-tip" data-testid="tv-cast-tip">{t("tv.castTip", undefined, locale)}</p>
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
          <p>{view.players.map((player) => player.name).join(" · ")} · {locale === "en" ? "Credibility" : "Tillförlitlighet"} {view.credibility}</p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {linkStatus === "ateransluter" ? <p className="tv-sound">{t("tv.statusReconnecting", undefined, locale)}</p> : null}
          {introVideoSrc ? (
            <button
              type="button"
              className="ghost case-intro-replay-btn"
              onClick={() => setIntroVideoOpen(true)}
              title={t("introVideo.replayTitle", undefined, locale)}
              aria-label={t("introVideo.replayTitle", undefined, locale)}
              data-testid="tv-replay-intro-video-btn"
            >
              {t("introVideo.replay", undefined, locale)}
            </button>
          ) : null}
          <button
            type="button"
            className={"ghost tv-only-audio-toggle" + (view.tvOnlyAudio ? " active" : "")}
            aria-pressed={Boolean(view.tvOnlyAudio)}
            onClick={() => void updateTvOnlyAudio(!view.tvOnlyAudio)}
            data-testid="tv-only-audio-toggle"
            title={t("audio.tvOnlyHint", undefined, locale)}
          >
            {t("audio.tvOnly", undefined, locale)}: {view.tvOnlyAudio ? t("common.on", undefined, locale) : t("common.off", undefined, locale)}
          </button>
          <button
            type="button"
            className={"ghost tv-disconnect-btn" + (disconnectArmed ? " armed" : "")}
            onClick={() => void disconnectTv()}
            data-testid="tv-disconnect-btn"
          >
            {disconnectArmed ? t("tv.disconnectConfirm", undefined, locale) : t("tv.disconnect", undefined, locale)}
          </button>
          <LocaleSwitcher compact />
        </div>
      </header>

      {remoteVideoActive && remoteVideo ? (
        <TvVideoOverlay
          key={remoteVideo.auto && remoteVideo.kind === "intro" ? view.code + ":auto-intro" : view.code + ":video:" + remoteVideo.id}
          src={remoteVideo.src}
          kind={remoteVideo.kind}
          caseTitle={view.caseTitle}
          locale={locale}
          soundUnlocked={sessionAudioUnlocked ?? view.tv.audioUnlocked}
          onUnlock={() => void unlockFromVideo()}
          onClose={() => closeRemoteVideo(remoteVideo.id)}
        />
      ) : introVideoOpen && introVideoSrc ? (
        <TvVideoOverlay
          key={view.code + ":auto-intro"}
          src={introVideoSrc}
          kind="intro"
          caseTitle={view.caseTitle}
          locale={locale}
          soundUnlocked={sessionAudioUnlocked ?? view.tv.audioUnlocked}
          onUnlock={() => void unlockFromVideo()}
          onClose={() => {
            finishedLocalIntroRoom.current = view.code;
            setIntroVideoOpen(false);
          }}
        />
      ) : null}

      {!audioReady ? (
        <button className="tv-start" onClick={() => void unlock()}>
          <span className="fs-icon" aria-hidden="true">⛶</span> {t("tv.audioEnable", undefined, locale)}
        </button>
      ) : (
        <div className="tv-sound tv-sound-bar" data-testid="tv-soundscape-bar">
          <button
            type="button"
            className={"tv-sc-btn" + (view.soundscape?.ambientEnabled ? " active" : "")}
            aria-pressed={Boolean(view.soundscape?.ambientEnabled)}
            onClick={() => void updateTvSoundscape({ ambientEnabled: !view.soundscape?.ambientEnabled })}
          >
            {t("phone.soundscapeAmbient", undefined, locale)}: {view.soundscape?.ambientEnabled ? (locale === "en" ? "On" : "På") : (locale === "en" ? "Off" : "Av")}
          </button>
          <button
            type="button"
            className={"tv-sc-btn" + (view.soundscape?.cuesEnabled ? " active" : "")}
            aria-pressed={Boolean(view.soundscape?.cuesEnabled)}
            onClick={() => void updateTvSoundscape({ cuesEnabled: !view.soundscape?.cuesEnabled })}
          >
            Signaler: {view.soundscape?.cuesEnabled ? "På" : "Av"}
          </button>
          <div className="tv-sc-vol" aria-label="Atmosfärsvolym">
            <button
              type="button"
              className="tv-sc-step"
              aria-label="Sänk atmosfärsvolym"
              onClick={() =>
                void updateTvSoundscape({
                  ambientVolume: Math.max(0, Math.round(((view.soundscape?.ambientVolume ?? 0.2) - 0.1) * 100) / 100),
                })
              }
            >
              −
            </button>
            <span className="tv-sc-pct">{Math.round((view.soundscape?.ambientVolume ?? 0.2) * 100)} %</span>
            <button
              type="button"
              className="tv-sc-step"
              aria-label="Höj atmosfärsvolym"
              onClick={() =>
                void updateTvSoundscape({
                  ambientVolume: Math.min(1, Math.round(((view.soundscape?.ambientVolume ?? 0.2) + 0.1) * 100) / 100),
                })
              }
            >
              +
            </button>
          </div>
          {view.isDemo ? (
            <span className="tv-demo-badge" data-testid="tv-demo-badge">
              {t("demo.tvBadge", { code: view.code }, locale)}
            </span>
          ) : null}
          <button className="fs-mini" onClick={() => void enterFullscreen()} aria-label="Helskärm">⛶</button>
        </div>
      )}

      {view.consumed && view.solution && view.resolution ? (() => {
        const res = view.resolution;
        const step = res.steps[res.currentStep] ?? res.steps[0];
        const epiloguePlaying =
          view.tv.audio.playing && view.tv.audio.clipId === RESOLUTION_CLIP_ID;
        return (
          <section className="tv-resolution tv-fill" data-testid="tv-resolution">
            <div className="tv-res-progress">
              {res.steps.map((s) => (
                <div
                  key={s.id}
                  className={`tv-res-pill${s.index === res.currentStep ? " active" : s.index < res.currentStep ? " past" : ""}${s.index <= res.currentStep && s.hit === true ? " hit" : s.index <= res.currentStep && s.hit === false ? " miss" : ""}`}
                >
                  <span>{s.index + 1}</span>
                </div>
              ))}
            </div>

            <div className="tv-res-stage">
              <div className="tv-res-head">
                <p className="kicker">{step.kicker}</p>
                {step.hit !== null ? (
                  <span className={step.hit ? "verdict-pill hit" : "verdict-pill miss"}>
                    {step.hit ? "✓ TRÄFF" : "✕ MISS"}
                  </span>
                ) : null}
              </div>

              <h2 className="tv-res-title">{step.title}</h2>

              {step.id === "debrief" && res.debrief ? (
                <DebriefPanel debrief={res.debrief} locale={locale} variant="tv" muted={false} />
              ) : null}

              {step.id === "epilogue" ? (
                <div className="tv-res-epilogue">
                  <div className="tv-res-grade-banner">
                    <div>
                      <span className="res-box-label">Utredargrad</span>
                      <div className="tv-res-rank">{res.grade.rank}</div>
                      <p className="tv-res-sub">{res.grade.subtitle}</p>
                    </div>
                    <div className="tv-res-kpis">
                      <div><span>Åtal</span><strong>{res.grade.score}/{res.grade.maxScore}</strong></div>
                      <div><span>Tid</span><strong>{res.grade.elapsedLabel}</strong></div>
                      <div><span>Ledtrådar</span><strong>{res.grade.totalHintsUsed}</strong></div>
                      <div><span>Dolda spår</span><strong>{res.grade.foundHiddenClues}/{res.grade.totalHiddenClues}</strong></div>
                    </div>
                  </div>
                  <div className="hit-strip tv-hit-strip">
                    {res.grade.hits.map((h, i) => (
                      <span key={i} className={`hit-square ${h === true ? "hit" : h === false ? "miss" : "none"}`}>
                        {h === true ? "✓" : h === false ? "✕" : "·"}
                      </span>
                    ))}
                  </div>
                  <p className="tv-res-explanation">{step.explanation}</p>
                  {epiloguePlaying ? (
                    <p className="tv-res-audio-live">🔊 Uppläst sammanfattning spelas…</p>
                  ) : res.audioUrl ? (
                    <p className="tv-res-audio-hint">Starta den upplästa epilogen från mobilen.</p>
                  ) : null}
                  {view.isDemo ? (
                    <div className="tv-demo-cta" data-testid="tv-demo-cta">
                      <p className="kicker">{t("demo.tvCtaKicker", undefined, locale)}</p>
                      <h3>{t("demo.tvCtaTitle", undefined, locale)}</h3>
                      <p>{t("demo.tvCtaBody", { duration: formatPlayTime(getCaseMetrics("grisslehamn-pilot")!, locale) }, locale)}</p>
                      <span className="tv-demo-cta-hint">{t("demo.tvCtaHint", undefined, locale)}</span>
                    </div>
                  ) : null}
                </div>
              ) : step.groupAnswer !== null && step.correctAnswer !== null ? (
                <>
                  <div className="tv-res-compare">
                    <div className="tv-res-box">
                      <span className="res-box-label">Ert åtal</span>
                      <p>{step.groupAnswer || "Inget svar inlämnat"}</p>
                    </div>
                    <div className="tv-res-box correct">
                      <span className="res-box-label">Utredningens facit</span>
                      <p>{step.correctAnswer}</p>
                    </div>
                  </div>
                  <p className="tv-res-explanation">{step.explanation}</p>
                  {step.highlights.length > 0 ? (
                    <ul className="tv-res-chain">
                      {step.highlights.slice(0, 4).map((line) => <li key={line}>{line}</li>)}
                    </ul>
                  ) : null}
                </>
              ) : (
                <div className="tv-res-intro">
                  {step.groupAnswer ? <p className="tv-res-verdict-line">{step.groupAnswer}</p> : null}
                  <p className="tv-res-explanation">{step.explanation}</p>
                  {step.highlights.length > 0 ? (
                    <div className="tv-res-chips">
                      {step.highlights.map((line) => <span key={line} className="tv-res-chip">{line}</span>)}
                    </div>
                  ) : null}
                </div>
              )}
            </div>

            <footer className="tv-res-footer">
              <span>Styr upplösningen från mobilen</span>
              <span>Steg {res.currentStep + 1} av {res.totalSteps}</span>
            </footer>
          </section>
        );
      })() : null}

      {!view.consumed && !view.onboarding.briefingSeen && !view.onboarding.legacyUnlocked ? (
        <section className="tv-panel dossier tv-fill tv-case-briefing" data-testid="tv-case-briefing">
          <p className="kicker">{t("onboarding.briefingKicker", undefined, locale)}</p>
          <h2>{view.caseTitle}</h2>
          <p className="fine">{view.location} · {locale === "en" ? "Victim:" : "Offer:"} {view.victim}</p>
          <TvScrollArea position={view.tv.remote?.scroll?.briefing ?? 0} className="tv-scroll-briefing">
          <p className="tv-briefing-text">{view.intro}</p>
        </TvScrollArea>
          {isTvClipActive(view.tv.audio, finishedPlaybackKey) ? (
            <p className="tv-briefing-audio-status">{t("onboarding.briefingPlayingTv", undefined, locale)}</p>
          ) : null}
        </section>
      ) : null}

      {!view.consumed && view.onboarding.briefingSeen ? (() => {
        const openDeduction = view.stages.find((s) => s.open && s.kind === "deduction");
        if (!view.onboarding.allStage1EvidenceSeen && !view.onboarding.legacyUnlocked) {
          return (
            <div className="tv-onboarding-bar" data-testid="tv-onboarding-hint" role="status">
              {!view.onboarding.allSuspectsSeen
                ? t("onboarding.hintSuspects", { seen: view.onboarding.suspectsSeen, total: view.onboarding.suspectsTotal }, locale)
                : t("onboarding.hintEvidence", { seen: view.onboarding.stage1EvidenceSeen, total: view.onboarding.stage1EvidenceTotal }, locale)}
            </div>
          );
        }
        if (openDeduction && !openDeduction.evidenceReady) {
          return (
            <div className="tv-onboarding-bar" data-testid="tv-stage-evidence-gate" role="status">
              {t("stage.tvGateHint", { stage: openDeduction.number, seen: openDeduction.evidenceSeen, total: openDeduction.evidenceTotal }, locale)}
            </div>
          );
        }
        if (openDeduction && view.lastCheckpoint && !view.lastCheckpoint.ok && view.lastCheckpoint.stageId === openDeduction.id) {
          return (
            <div className="tv-onboarding-bar tv-checkpoint-feedback" data-testid="tv-checkpoint-feedback" role="alert">
              {t("stage.wrongAnswer", undefined, locale)}
            </div>
          );
        }
        const openAccusation = view.stages.find((s) => s.open && s.kind === "accusation");
        if (openAccusation) {
          return (
            <div className="tv-onboarding-bar tv-atal-rules" data-testid="tv-atal-rules" role="note">
              ⚖ {t("atal.rulesBanner", undefined, locale)}
            </div>
          );
        }
        return null;
      })() : null}

      {view.tv.view === "tavla" && !view.consumed && (view.onboarding.briefingSeen || view.onboarding.legacyUnlocked) ? (
        <CorkBoard view={view} />
      ) : null}

      {view.tv.view === "karta" && !view.consumed && (view.onboarding.briefingSeen || view.onboarding.legacyUnlocked) ? (
        <CaseMapTimeline view={view} mode="tv" />
      ) : null}

      {view.tv.view === "misstankta" && !view.consumed && (view.onboarding.briefingSeen || view.onboarding.legacyUnlocked) ? (
        <TvScrollArea position={view.tv.remote?.scroll?.misstankta ?? 0} className="tv-scroll-suspects">
        <section className="tv-suspects">
          {view.suspects.map((suspect) => (
            <div
              key={suspect.id}
              className={view.tv.remote?.highlightSuspectId === suspect.id ? "tv-remote-highlight tv-remote-highlight-suspect" : undefined}
              data-highlighted={view.tv.remote?.highlightSuspectId === suspect.id ? "true" : undefined}
            >
            <SuspectDossier
              suspect={suspect}
              compact
              listenOnly
              remotePlaying={isTvClipActive(view.tv.audio, finishedPlaybackKey) && view.tv.audio.clipId === `testimony:${suspect.id}`}
            />
            </div>
          ))}
        </section>
        </TvScrollArea>
      ) : null}

      {view.tv.view === "tidslinje" && !view.consumed && (view.onboarding.briefingSeen || view.onboarding.legacyUnlocked) ? (
        <TvScrollArea position={view.tv.remote?.scroll?.tidslinje ?? 0} className="tv-scroll-timeline">
        <ol className="tv-timeline">
          {view.timeline.map((event) => (
            <li key={event.id} className={(event.unverified ? "unverified " : "") + (view.tv.remote?.highlightTimelineId === event.id ? "tv-remote-highlight" : "")}>
              <strong>{event.time}</strong> {event.title}
              {event.unverified ? <em className="unverified-stamp">Overifierad</em> : null}
              {event.unverified ? <span>Från: {event.sourceLabel}</span> : <span>{event.detail}</span>}
            </li>
          ))}
        </ol>
        </TvScrollArea>
      ) : null}

      {view.tv.view === "bevis" && focus && (view.onboarding.briefingSeen || view.onboarding.legacyUnlocked) ? (
        <section className={`tv-panel focus dossier kind-${focus.kind} tv-fill pinned-focus`}>
          <span className="pushpin" aria-hidden="true" />
          <p className="kicker">Bevis i fokus · {focus.kind}</p>
          <h2>{focus.title}</h2>
          <TvScrollArea position={view.tv.cardScroll?.[focus.id] ?? 0}>
            <EvidenceDocument item={focus} compact hideAudio photoFollow={view.tv.photoViews?.[focus.id] ?? null} />
          </TvScrollArea>
        </section>
      ) : null}

      {view.tv.view === "forhor" && !view.consumed && (view.onboarding.briefingSeen || view.onboarding.legacyUnlocked) ? (
        <section className="tv-panel dossier tv-fill">
          <p className="kicker">{locale === "en" ? "Interrogation Log" : "Förhörsprotokoll"}</p>
          <h2>{locale === "en" ? "Interviews & Audio" : "Förhör och ljudklipp"}</h2>
          {view.lastInterrogation ? <p>{view.lastInterrogation.message}</p> : <p>Inget förhör har hållits än.</p>}
          <TvScrollArea position={view.tv.remote?.scroll?.forhor ?? 0} className="tv-scroll-forhor">
          {view.testimonies.map((item) => (
            <p key={item.id} className={view.tv.remote?.highlightTestimonyId === item.id ? "tv-remote-highlight" : undefined}>
              <strong>{item.title}.</strong> {item.body}
            </p>
          ))}
          </TvScrollArea>
          <p>{isTvClipActive(view.tv.audio, finishedPlaybackKey) ? "Ljudklippet spelas." : "Ljudklippet är pausat."}</p>
        </section>
      ) : null}

      {(() => {
        const introStageNum = getVisibleTvStageIntro(view.tv.audio, finishedPlaybackKey, parseStageIntroClipId);
        if (introStageNum === null) return null;
        const stage = view.stages.find((s) => s.number === introStageNum);
        if (!stage) return null;
        return (
          <aside className="tv-stage-intro-banner" data-testid="tv-stage-intro-banner" role="status" aria-live="polite">
            <div className="tv-stage-intro-head">
              <span className="tv-stage-intro-badge">{t("tv.stageIntroBadge", undefined, locale)}</span>
              <strong>{stage.title}</strong>
            </div>
            {stage.introAudioTranscript ? (
              <TvScrollArea position={view.tv.remote?.scroll?.intro ?? 0} className="tv-scroll-intro">
                <p className="tv-stage-intro-text">{stage.introAudioTranscript}</p>
              </TvScrollArea>
            ) : null}
          </aside>
        );
      })()}

      <p className="tv-disclaimer">{view.disclaimer}</p>
      <audio
        ref={audioRef}
        onPlay={() => {
          setAudioElPlaying(true);
          const key = tvAudioPlaybackKey(view?.tv.audio);
          if (key && finishedPlaybackKey === key) setFinishedPlaybackKey(null);
        }}
        onPause={() => setAudioElPlaying(false)}
        onEnded={() => {
          setAudioElPlaying(false);
          const key = tvAudioPlaybackKey(view?.tv.audio);
          if (key) setFinishedPlaybackKey(key);
        }}
        onError={() => {
          setAudioElPlaying(false);
          const key = tvAudioPlaybackKey(view?.tv.audio);
          if (key) setFinishedPlaybackKey(key);
        }}
      />
    </main>
  );
}
