import { useState } from "react";
import { copyText, shareProgress } from "../game/share";
import { trackEvent } from "../lib/analytics";

export function ShareCard({
  text,
  onToast,
  prominent = false,
  eyebrow,
  weekId,
  shareType,
}: {
  text: string;
  onToast: (message: string) => void;
  prominent?: boolean;
  eyebrow?: string;
  weekId: string;
  shareType: "day" | "week";
}) {
  const [copied, setCopied] = useState<"share" | "copy" | null>(null);

  function markCopied(which: "share" | "copy") {
    setCopied(which);
    onToast("Kopierat!");
    window.setTimeout(() => setCopied(null), 2200);
  }

  function trackShare() {
    trackEvent("share_clicked", { week_id: weekId, share_type: shareType });
  }

  async function onShare() {
    trackShare();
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
