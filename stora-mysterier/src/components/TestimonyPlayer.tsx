import { useEffect, useRef, useState } from "react";
import { speechText } from "@/game/audio";
import type { TestimonyAudio } from "@/cases/types";
import { t, useLocale } from "@/i18n";

export function TestimonyPlayer({
  audio,
  compact = false,
  tvPaired = false,
  remotePlaying = false,
  listenOnly = false,
  onPlayTv,
  onPauseTv,
  onPlayLocal,
}: {
  audio: TestimonyAudio;
  compact?: boolean;
  tvPaired?: boolean;
  remotePlaying?: boolean;
  listenOnly?: boolean;
  onPlayTv?: () => void;
  onPauseTv?: () => void;
  onPlayLocal?: () => void;
}) {
  const [locale] = useLocale();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [fileReady, setFileReady] = useState<boolean | null>(null);
  const [playing, setPlaying] = useState(false);
  const [usingSpeech, setUsingSpeech] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void fetch(audio.url, { method: "HEAD" })
      .then((response) => {
        const type = response.headers.get("content-type") ?? "";
        if (!cancelled) setFileReady(response.ok && type.includes("audio"));
      })
      .catch(() => {
        if (!cancelled) setFileReady(false);
      });
    return () => {
      cancelled = true;
      window.speechSynthesis?.cancel();
    };
  }, [audio.url]);

  function stopLocal() {
    audioRef.current?.pause();
    window.speechSynthesis?.cancel();
    setPlaying(false);
    setUsingSpeech(false);
  }

  async function playLocal() {
    stopLocal();
    onPlayLocal?.();
    const element = audioRef.current;
    if (element && fileReady) {
      try {
        await element.play();
        setPlaying(true);
        return;
      } catch {
        // Fall through to the offline speech preview.
      }
    }
    if (!window.speechSynthesis) {
      setUsingSpeech(true);
      setPlaying(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(speechText(audio.transcript));
    utterance.lang = locale === "en" ? "en-US" : "sv-SE";
    utterance.rate = 0.96;
    utterance.onend = () => {
      setPlaying(false);
      setUsingSpeech(false);
    };
    window.speechSynthesis.speak(utterance);
    setUsingSpeech(true);
    setPlaying(true);
  }

  const live = playing || remotePlaying;

  return (
    <div className={`recorder ${compact ? "compact" : ""} ${live ? "live" : ""}`}>
      <div className="recorder-top">
        <span className="recorder-label">{listenOnly ? t("testimony.labelListenOnly", undefined, locale) : t("testimony.labelPlay", undefined, locale)}</span>
        <span className="recorder-time">{audio.durationHint}</span>
      </div>
      <audio
        ref={audioRef}
        src={audio.url}
        preload="none"
        onEnded={() => setPlaying(false)}
        onError={() => setFileReady(false)}
      />
      {listenOnly ? (
        <p className="recorder-fallback">{live ? t("testimony.playing", undefined, locale) : t("testimony.startFromPhone", undefined, locale)}</p>
      ) : (
      <div className="recorder-actions">
        {tvPaired ? (
          <>
            <button type="button" onClick={() => onPlayTv?.()}>{t("testimony.playOnTv", undefined, locale)}</button>
            <button type="button" onClick={() => { stopLocal(); onPauseTv?.(); }}>{t("testimony.pause", undefined, locale)}</button>
          </>
        ) : (
          <>
            <button type="button" onClick={() => void playLocal()}>{t("testimony.play", undefined, locale)}</button>
            <button type="button" onClick={stopLocal}>{t("testimony.pause", undefined, locale)}</button>
          </>
        )}
      </div>
      )}
      {fileReady === false && !listenOnly ? (
        <p className="recorder-fallback">
          {t("testimony.fallback", undefined, locale)}
          {usingSpeech ? t("testimony.fallbackPlaying", undefined, locale) : ""}
        </p>
      ) : null}
      {compact ? null : <p className="recorder-transcript">{audio.transcript}</p>}
    </div>
  );
}
