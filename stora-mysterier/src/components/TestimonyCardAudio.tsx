import { useEffect, useRef } from "react";
import { testimonyPlaybackQueue } from "@/game/testimony-voice";
import { t, type Locale } from "@/i18n";

/** Kort paus mellan vittnets egen replik och kortets vanliga uppläsning. */
export const TESTIMONY_VOICE_PAUSE_MS = 600;

type Phase = "fresh" | "voice" | "gap" | "narration" | "done";

/**
 * Ljudspelare för ett vittnesmålskort. Samma <audio controls> som tidigare.
 *
 * Finns en replik (ElevenLabs, personens egen röst) spelas den automatiskt
 * först när spelaren trycker på play, sedan en kort paus, sedan kortets
 * vanliga uppläsning med gratisrösten. Paus stoppar båda; play fortsätter
 * där det pausades. Saknas replikfilen spelas kortet upp precis som förut.
 *
 * Repliken ligger som en egen fil med eget manifest
 * (src/cases/testimony-voice-manifest.json) och bakas inte ihop med kortljudet.
 *
 * FRAMTIDA VITTNESFILM: när förhörsvideor införs ska filmen spela upp samma
 * replikfil under filmen. Hämta adressen med
 * getTestimonyVoiceUrl(locale, caseId, testimonyId) från @/game/testimony-voice
 * och spela den tillsammans med filmen i stället för (eller före) kedjan här.
 * Ändra inte filnamn eller manifestformat.
 */
export function TestimonyCardAudio({
  narrationSrc,
  voiceSrc,
  locale,
}: {
  narrationSrc: string | null;
  voiceSrc: string | null;
  locale: Locale;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const phaseRef = useRef<Phase>("fresh");
  const timerRef = useRef<number | null>(null);
  /** Sant medan vi själva byter källa, så att webbläsarens paus vid bytet inte tolkas som användarens paus. */
  const switchingRef = useRef(false);

  const queue = testimonyPlaybackQueue(voiceSrc, narrationSrc);
  const voice = voiceSrc && narrationSrc ? voiceSrc : null;
  const narration = narrationSrc ?? voiceSrc;
  const first = queue[0];

  function clearTimer() {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }

  function setSource(element: HTMLAudioElement, src: string) {
    if (element.src.endsWith(src)) return;
    switchingRef.current = true;
    element.src = src;
  }

  function play(element: HTMLAudioElement) {
    void element
      .play()
      .catch(() => undefined)
      .finally(() => {
        switchingRef.current = false;
      });
  }

  useEffect(() => {
    clearTimer();
    phaseRef.current = "fresh";
    return () => clearTimer();
  }, [first]);

  if (!first || !narration) return null;

  function handlePlay() {
    const element = audioRef.current;
    if (!element || !voice) return;
    const phase = phaseRef.current;
    if (phase === "fresh" || phase === "done") {
      phaseRef.current = "voice";
      if (!element.src.endsWith(voice)) {
        setSource(element, voice);
        play(element);
      }
      return;
    }
    if (phase === "gap") {
      // Play under pausen: hoppa direkt till uppläsningen.
      clearTimer();
      phaseRef.current = "narration";
      setSource(element, narration!);
      play(element);
    }
  }

  function handlePause() {
    if (switchingRef.current) return;
    // Paus under pausen mellan replik och uppläsning avbryter fortsättningen.
    if (phaseRef.current === "gap") {
      clearTimer();
      phaseRef.current = "narration";
      const element = audioRef.current;
      if (element && narration) setSource(element, narration);
      switchingRef.current = false;
    }
  }

  function handleEnded() {
    const element = audioRef.current;
    if (!element || !voice) return;
    if (phaseRef.current === "voice") {
      phaseRef.current = "gap";
      clearTimer();
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        if (phaseRef.current !== "gap") return;
        phaseRef.current = "narration";
        setSource(element, narration!);
        play(element);
      }, TESTIMONY_VOICE_PAUSE_MS);
      return;
    }
    if (phaseRef.current === "narration") {
      phaseRef.current = "done";
      setSource(element, voice);
      switchingRef.current = false;
    }
  }

  function handleError() {
    const element = audioRef.current;
    if (!element || !voice || !narration) return;
    // Replikfilen saknas eller går inte att spela: falla tillbaka till kortets vanliga uppläsning.
    if (phaseRef.current === "voice" && !element.src.endsWith(narration)) {
      clearTimer();
      phaseRef.current = "narration";
      setSource(element, narration);
      play(element);
    }
  }

  return (
    <div
      className="audio testimony-card-audio"
      data-testid="testimony-card-audio"
      data-voice-src={voice ?? undefined}
    >
      <span className="fine">{t("testimony.listen", undefined, locale)}</span>
      <audio
        ref={audioRef}
        controls
        preload="none"
        src={first}
        onPlay={handlePlay}
        onPause={handlePause}
        onEnded={handleEnded}
        onError={handleError}
      />
    </div>
  );
}
