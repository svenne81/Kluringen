import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import type { Locale } from "@/i18n";
import type { TvVideoKind } from "@/game/types";

/** Fullskärmsvideo på TV:n. Startar direkt, med ljud om TV:n är upplåst. */
export function TvVideoOverlay({
  src,
  kind,
  caseTitle,
  locale,
  soundUnlocked,
  onUnlock,
  onClose,
}: {
  src: string;
  kind: TvVideoKind;
  caseTitle?: string;
  locale: Locale;
  soundUnlocked: boolean;
  onUnlock: () => void;
  onClose: () => void;
}) {
  const en = locale === "en";
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  const unlockedRef = useRef(soundUnlocked);
  unlockedRef.current = soundUnlocked;
  const closed = useRef(false);
  const [muted, setMuted] = useState(!soundUnlocked);
  const [blocked, setBlocked] = useState(false);

  function close() {
    if (closed.current) return;
    closed.current = true;
    videoRef.current?.pause();
    closeRef.current();
  }

  function playMuted(video: HTMLVideoElement, cancelled: () => boolean = () => false) {
    video.muted = true;
    setMuted(true);
    Promise.resolve(video.play()).catch((err: unknown) => {
      if (cancelled() || (err as { name?: string })?.name === "AbortError") return;
      setBlocked(true);
    });
  }

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let cancelled = false;
    closed.current = false;
    const withSound = unlockedRef.current;
    video.muted = !withSound;
    setMuted(!withSound);
    setBlocked(false);
    try {
      video.currentTime = 0;
    } catch {
      // Startar från början ändå.
    }
    Promise.resolve(video.play()).catch((err: unknown) => {
      if (cancelled || (err as { name?: string })?.name === "AbortError") return;
      if (!video.muted) playMuted(video, () => cancelled);
      else setBlocked(true);
    });
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelled = true;
      window.removeEventListener("keydown", onKey);
      video.pause();
    };
    // Föräldern monterar en ny komponent för varje uppspelning.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  // Ljudet låstes upp någon annanstans under uppspelningen.
  useEffect(() => {
    const video = videoRef.current;
    if (!soundUnlocked || !video || video.ended) return;
    video.muted = false;
    setMuted(false);
  }, [soundUnlocked]);

  function enableSound() {
    const video = videoRef.current;
    if (!video) return;
    // Starta ljudet direkt i klicket så att webbläsaren godkänner åtgärden.
    if (video.muted) {
      try {
        video.currentTime = 0;
      } catch {
        // Klippets början kan saknas kort; fortsätt uppspelningen.
      }
    }
    video.muted = false;
    setMuted(false);
    setBlocked(false);
    Promise.resolve(video.play()).catch((err: unknown) => {
      if ((err as { name?: string })?.name === "AbortError") return;
      playMuted(video);
    });
    onUnlock();
  }

  const overlay = (
    <div
      className="case-intro-video-backdrop tv-video-fullscreen"
      role="dialog"
      aria-modal="true"
      aria-label={kind === "intro" ? (en ? "Case intro clip" : "Introklipp till fallet") : (en ? "Resolution film" : "Upplösningens film")}
      data-testid={kind === "intro" ? "case-intro-video" : "tv-resolution-video"}
    >
      <video
        ref={videoRef}
        className="case-intro-video"
        src={src}
        playsInline
        autoPlay
        muted={muted}
        preload="auto"
        disablePictureInPicture
        onPlaying={() => setBlocked(false)}
        onEnded={close}
        onError={close}
        data-testid="tv-video-el"
      />
      <div className="case-intro-video-vignette" aria-hidden="true" />
      <div className="case-intro-video-top">
        <div className="case-intro-video-kicker-wrap">
          <span className="case-intro-video-rec" aria-hidden="true">● REC</span>
          <span className="case-intro-video-kicker">{kind === "intro" ? "Aktmapp · Intro" : (en ? "Resolution film" : "Upplösningens film")}</span>
          {caseTitle ? <span className="case-intro-video-title">{caseTitle}</span> : null}
        </div>
        <button type="button" className="case-intro-video-skip" onClick={close} data-testid="case-intro-video-skip">
          {en ? "Skip" : "Hoppa över"} ✕
        </button>
      </div>
      <div className="case-intro-video-bottom">
        {blocked ? (
          <button type="button" className="case-intro-video-unmute" onClick={enableSound} data-testid="tv-video-start">
            ▶ {en ? "Start the video on the TV" : "Starta videon på TV:n"}
          </button>
        ) : muted ? (
          <button type="button" className="case-intro-video-unmute" onClick={enableSound} data-testid="tv-video-unmute">
            🔊 {en ? "Playing without sound – enable sound on the TV" : "Spelas utan ljud – slå på ljudet på TV:n"}
          </button>
        ) : null}
      </div>
    </div>
  );
  return typeof document === "undefined" ? overlay : createPortal(overlay, document.body);
}

/** Liten fjärrkontroll på mobilen för en video som spelas på TV:n. */
export function TvVideoRemote({
  kind,
  playing,
  locale,
  audioUnlocked,
  connected,
  onPlay,
  onStop,
  onPlayLocally,
  floating = false,
}: {
  kind: TvVideoKind;
  playing: boolean;
  locale: Locale;
  audioUnlocked: boolean;
  connected: boolean;
  onPlay: () => Promise<boolean> | void;
  onStop: () => Promise<boolean> | void;
  onPlayLocally?: () => void;
  floating?: boolean;
}): ReactNode {
  const en = locale === "en";
  const [busy, setBusy] = useState(false);
  async function run(fn: () => Promise<boolean> | void) {
    if (busy) return;
    setBusy(true);
    try {
      await fn();
    } finally {
      setBusy(false);
    }
  }
  return (
    <div
      className={"tv-video-remote" + (floating ? " floating" : "")}
      role="status"
      aria-live="polite"
      data-testid={"tv-video-remote-" + kind}
    >
      {playing ? (
        <strong>📺 {en ? "Playing on the TV" : "Spelas på TV:n"}</strong>
      ) : (
        <span className="fine">📺 {en ? "The video plays on the TV." : "Videon spelas på TV:n."}</span>
      )}
      <div className="tv-video-remote-buttons">
        <button type="button" className={playing ? "ghost" : "primary"} disabled={busy} onClick={() => void run(onPlay)} data-testid="tv-video-play">
          ▶ {playing ? (en ? "Play again" : "Spela igen") : (en ? "Play" : "Spela")}
        </button>
        {playing ? (
          <button type="button" className="ghost" disabled={busy} onClick={() => void run(onStop)} data-testid="tv-video-stop">
            ■ {en ? "Stop" : "Stoppa"}
          </button>
        ) : null}
      </div>
      {!audioUnlocked || !connected ? (
        <div className="tv-video-remote-fallback">
          <span className="fine">
            {!connected
              ? (en ? "The TV is temporarily disconnected." : "TV:n är tillfälligt frånkopplad.")
              : (en
                ? "Sound is not enabled on the TV. Enable sound on the TV to hear the video."
                : "Ljudet är inte aktiverat på TV:n. Slå på ljudet på TV:n för att höra videon.")}
          </span>
          {onPlayLocally ? (
            <button type="button" className="ghost" disabled={busy} onClick={onPlayLocally} data-testid="tv-video-local-fallback">
              {en ? "Watch on the phone" : "Se i mobilen"}
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
