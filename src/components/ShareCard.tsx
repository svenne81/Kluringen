import { useState } from "react";
import { encodeChallengeUrl } from "../game/challenge";
import { copyText, shareProgress } from "../game/share";
import type { Slot } from "../game/types";
import { trackEvent } from "../lib/analytics";

export type ShareChallengeInfo = {
  weekId: string;
  slot: Slot;
  attempts: number;
  seconds?: number;
};

export function ShareCard({
  text,
  onToast,
  prominent = false,
  eyebrow,
  weekId,
  shareType,
  challenge,
}: {
  text: string;
  onToast: (message: string) => void;
  prominent?: boolean;
  eyebrow?: string;
  weekId: string;
  shareType: "day" | "week";
  challenge?: ShareChallengeInfo;
}) {
  const [copied, setCopied] = useState<"share" | "copy" | null>(null);
  const [challengerName, setChallengerName] = useState("");

  const origin =
    typeof window !== "undefined" && window.location.origin.startsWith("http")
      ? window.location.origin
      : "https://veckansfall.se";

  const challengeUrl = challenge
    ? encodeChallengeUrl(
        {
          weekId: challenge.weekId,
          slot: challenge.slot,
          attempts: challenge.attempts,
          seconds: challenge.seconds,
          name: challengerName,
        },
        origin,
      )
    : null;

  function markCopied(which: "share" | "copy", message = "Kopierat!") {
    setCopied(which);
    onToast(message);
    window.setTimeout(() => setCopied(null), 2200);
  }

  function trackShare() {
    trackEvent("share_clicked", { week_id: weekId, share_type: shareType });
  }

  async function onShare() {
    trackShare();
    if (challengeUrl) {
      const ok = await copyText(challengeUrl);
      if (ok) {
        markCopied("share", "Utmaningslänk kopierad!");
        return;
      }
      onToast("Kunde inte kopiera länken. Markera den här under.");
      return;
    }
    const result = await shareProgress(text);
    if (result === "shared") {
      onToast("Delat");
      return;
    }
    if (result === "copied") {
      markCopied("share");
      return;
    }
    if (result === "cancelled") return;
    onToast("Kunde inte dela. Markera texten här under.");
  }

  async function onCopy() {
    trackShare();
    const ok = await copyText(text);
    if (ok) {
      markCopied("copy");
      return;
    }
    onToast("Kunde inte kopiera. Markera texten här under.");
  }

  return (
    <section className={prominent ? "share is-prominent" : "share"} aria-label="Dela dina framsteg" data-testid="share-card">
      <p className="eyebrow">{eyebrow ?? (prominent ? "Nyss löst" : "Resultat")}</p>
      <h2>Dela dina framsteg</h2>
      <p className="share-lead">
        Utmana en vän med rutnätet utan spoilers. Grönt är löst på rätt dag, gult är i efterhand, rött är låst efter tre försök.
      </p>
      <pre data-testid="share-text">{text}</pre>
      {challengeUrl ? (
        <div className="challenge-box">
          <label className="challenge-name-label" htmlFor={`challenge-name-${weekId}-${challenge?.slot}`}>
            Ditt namn på utmaningen <span>(valfritt)</span>
          </label>
          <input
            id={`challenge-name-${weekId}-${challenge?.slot}`}
            className="challenge-name-input"
            data-testid="challenge-name"
            type="text"
            maxLength={24}
            placeholder="t.ex. Sven"
            value={challengerName}
            onChange={(event) => setChallengerName(event.target.value)}
          />
          <p className="challenge-url-preview" data-testid="challenge-url">
            {challengeUrl}
          </p>
        </div>
      ) : null}
      <div className="share-actions">
        <button type="button" className="primary" data-testid="share-challenge" onClick={onShare}>
          {copied === "share" ? "Kopierat!" : "Utmana en vän"}
        </button>
        <button type="button" className="ghost" data-testid="copy-result" onClick={onCopy}>
          {copied === "copy" ? "Kopierat!" : "Kopiera resultat"}
        </button>
      </div>
    </section>
  );
}
