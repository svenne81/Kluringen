import { useEffect, useRef, useState } from "react";
import { t, useLocale } from "@/i18n";

interface CaseIntroVideoOverlayProps {
  open: boolean;
  src: string | null | undefined;
  caseTitle?: string;
  onClose: () => void;
  /** Tvinga tyst uppspelning (t.ex. mobil när "Ljud bara på TV:n" är på). */
  forceMuted?: boolean;
}

/**
 * Full-screen dark Nordic noir overlay that plays the case intro clip.
 * Tries to start with sound; if the browser blocks autoplay with sound it
 * falls back to muted playback and shows a prominent "Slå på ljud" pill.
 * Closes on "Hoppa över", when the clip ends, or on Escape.
 */
export function CaseIntroVideoOverlay({ open, src, caseTitle, onClose, forceMuted = false }: CaseIntroVideoOverlayProps) {
  const forceMutedRef = useRef(forceMuted);
  forceMutedRef.current = forceMuted;
  const [locale] = useLocale();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(false);
  const [autoMuted, setAutoMuted] = useState(false);
  const [closing, setClosing] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  function finish() {
    if (closeTimer.current !== null) return;
    setClosing(true);
    closeTimer.current = window.setTimeout(() => {
      closeTimer.current = null;
      setClosing(false);
      onCloseRef.current();
    }, 380);
  }

  useEffect(() => {
    if (!open) return;
    setMuted(false);
    setAutoMuted(false);
    setClosing(false);
    const video = videoRef.current;
    if (!video) return;
    video.muted = forceMutedRef.current;
    if (forceMutedRef.current) setMuted(true);
    try {
      video.currentTime = 0;
    } catch {
      // Not seekable yet; it starts from the beginning anyway.
    }
    const attempt = video.play();
    if (attempt && typeof attempt.catch === "function") {
      attempt.catch(() => {
        // Autoplay with sound blocked (common on iOS/Android/TV browsers): play muted instead.
        video.muted = true;
        setMuted(true);
        setAutoMuted(true);
        const retry = video.play();
        if (retry && typeof retry.catch === "function") retry.catch(() => undefined);
      });
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      video.pause();
      if (closeTimer.current !== null) {
        window.clearTimeout(closeTimer.current);
        closeTimer.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, src]);

  if (!open || !src) return null;

  function toggleMute() {
    if (forceMutedRef.current) return;
    const video = videoRef.current;
    const next = !muted;
    setMuted(next);
    if (!next) setAutoMuted(false);
    if (video) {
      video.muted = next;
      if (video.paused) void video.play().catch(() => undefined);
    }
  }

  function unmute() {
    if (forceMutedRef.current) return;
    const video = videoRef.current;
    setMuted(false);
    setAutoMuted(false);
    if (video) {
      video.muted = false;
      // Restart from the beginning so the background-sound clues are heard in full.
      try {
        video.currentTime = 0;
      } catch {
        // ignore
      }
      void video.play().catch(() => undefined);
    }
  }

  return (
    <div
      className={"case-intro-video-backdrop" + (closing ? " closing" : "")}
      role="dialog"
      aria-modal="true"
      aria-label={t("introVideo.dialogLabel", undefined, locale)}
      data-testid="case-intro-video"
    >
      <video
        ref={videoRef}
        className="case-intro-video"
        src={src}
        playsInline
        autoPlay
        controls={false}
        preload="auto"
        disablePictureInPicture
        onEnded={finish}
        onError={finish}
        data-testid="case-intro-video-el"
      />
      <div className="case-intro-video-vignette" aria-hidden="true" />
      <div className="case-intro-video-top">
        <div className="case-intro-video-kicker-wrap">
          <span className="case-intro-video-rec" aria-hidden="true">● REC</span>
          <span className="case-intro-video-kicker">{t("introVideo.kicker", undefined, locale)}</span>
          {caseTitle ? <span className="case-intro-video-title">{caseTitle}</span> : null}
        </div>
        <button
          type="button"
          className="case-intro-video-skip"
          onClick={finish}
          data-testid="case-intro-video-skip"
        >
          {t("introVideo.skip", undefined, locale)} ✕
        </button>
      </div>
      <div className="case-intro-video-bottom">
        {muted && autoMuted && !forceMuted ? (
          <button
            type="button"
            className="case-intro-video-unmute"
            onClick={unmute}
            data-testid="case-intro-video-unmute"
          >
            🔊 {t("introVideo.unmuteProminent", undefined, locale)}
          </button>
        ) : null}
        {forceMuted ? (
          <span className="case-intro-video-mute" data-testid="case-intro-video-tv-only">🔇 {t("audio.tvOnlyPhoneNote", undefined, locale)}</span>
        ) : (
        <button
          type="button"
          className="case-intro-video-mute"
          onClick={toggleMute}
          aria-pressed={muted}
          data-testid="case-intro-video-mute"
        >
          {muted ? "🔇 " + t("introVideo.soundOn", undefined, locale) : "🔊 " + t("introVideo.soundOff", undefined, locale)}
        </button>
        )}
      </div>
    </div>
  );
}
