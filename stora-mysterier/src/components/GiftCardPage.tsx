import { useEffect, useMemo, useState, type ReactNode } from "react";
import { getCatalogCase, getPublishedCatalog } from "@/cases/catalog";
import { getLocalizedCatalog } from "@/cases/localize";
import { LocaleSwitcher } from "@/components/LocaleSwitcher";
import { t, useLocale, type Locale } from "@/i18n";
import { getDefaultCaseId } from "@/cases/registry";
import { formatDifficulty } from "@/cases/case-metrics";
import {
  buildGiftCardUrl,
  buildPlayUrl,
  GIFT_CODE_MAX,
  GIFT_GREETING_MAX,
  GIFT_NAME_MAX,
  parseGiftCardSearch,
  PUBLIC_PLAY_HOST_LABEL,
  QR_DARK,
  QR_LIGHT,
  qrSvgMarkup,
  sanitizeCaseId,
  sanitizeGiftCode,
  type GiftCardFormat,
} from "@/lib/qr";

export function QrCodeSvg({ value, size = 148, label = "Skanna för att öppna spelet" }: { value: string; size?: number; label?: string }) {
  const matrix = useMemo(() => qrSvgMarkup(value), [value]);
  const rects: ReactNode[] = [];
  for (let i = 0; i < matrix.cells.length; i++) {
    if (!matrix.cells[i]) continue;
    rects.push(<rect key={i} x={i % matrix.size} y={Math.floor(i / matrix.size)} width={1} height={1} />);
  }
  return (
    <svg
      className="gift-qr-svg"
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${matrix.size} ${matrix.size}`}
      width={size}
      height={size}
      shapeRendering="crispEdges"
      role="img"
      aria-label={label}
      data-qr-size={matrix.size}
      data-qr-modules={matrix.moduleCount}
    >
      <rect width={matrix.size} height={matrix.size} fill={QR_LIGHT} />
      <g fill={QR_DARK}>{rects}</g>
    </svg>
  );
}

function Seal() {
  return (
    <svg className="gift-seal" viewBox="0 0 64 64" width="54" height="54" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="32" cy="32" r="25" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 2" />
      <circle cx="27" cy="27" r="11" fill="none" stroke="currentColor" strokeWidth="3.2" />
      <line x1="35" y1="35" x2="47" y2="47" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

const HOST_GUIDE_STEPS = [
  "Samla 1–4 mobiler (större sällskap delar mobil) och en valfri TV eller dator för korktavlan.",
  `Skanna QR-koden eller gå till ${PUBLIC_PLAY_HOST_LABEL} och ange koden.`,
  `Öppna ${PUBLIC_PLAY_HOST_LABEL}/tv på TV:n och parkoppla med den 4-siffriga TV-koden.`,
  "Koden gäller i 7 dagar från att ni startar — ingen app eller konto krävs!",
];

function HostGuide({ compact, locale }: { compact?: boolean; locale: Locale }) {
  return (
    <div className={`gift-guide ${compact ? "gift-guide-compact" : ""}`}>
      <p className="gift-kicker">{t("gift.guideKicker", undefined, locale)}</p>
      <h2 className="gift-guide-title">{t("gift.guideTitle", undefined, locale)}</h2>
      <ol className="gift-guide-list">
        <li>{t("gift.guideStep1", undefined, locale)}</li>
        <li>{t("gift.guideStep2", { host: PUBLIC_PLAY_HOST_LABEL }, locale)}</li>
        <li>{t("gift.guideStep3", { host: PUBLIC_PLAY_HOST_LABEL }, locale)}</li>
        <li>{t("gift.guideStep4", undefined, locale)}</li>
      </ol>
      <p className="gift-guide-foot">{t("gift.guideFoot", undefined, locale)}</p>
    </div>
  );
}

export function GiftCardPage() {
  const [locale] = useLocale();
  const initial = useMemo(() => parseGiftCardSearch(window.location.search), []);
  const published = useMemo(() => getLocalizedCatalog(locale), [locale]);
  const [code, setCode] = useState(initial.kod);
  const [caseId, setCaseId] = useState(() => {
    if (initial.fall && getCatalogCase(initial.fall)) return initial.fall;
    return published[0]?.id ?? getDefaultCaseId();
  });
  const [to, setTo] = useState(initial.till);
  const [from, setFrom] = useState(initial.fran);
  const [greeting, setGreeting] = useState(initial.halsning);
  const [format, setFormat] = useState<GiftCardFormat>(initial.format);
  const validUntil = initial.giltig;
  const [copied, setCopied] = useState(false);

  const caseItem = published.find((c) => c.id === caseId) ?? getCatalogCase(caseId) ?? published[0] ?? null;
  const cleanCode = sanitizeGiftCode(code);
  const displayCode = cleanCode || "FALL-XXXX-XXXX";
  const playUrl = buildPlayUrl(displayCode);
  const shareUrl = buildGiftCardUrl({
    kod: cleanCode,
    fall: sanitizeCaseId(caseId),
    till: to,
    fran: from,
    halsning: greeting,
    format,
    giltig: validUntil,
  });

  useEffect(() => {
    document.title = `Presentkort · ${caseItem?.title ?? "Stora Mysterier"}`;
    document.body.classList.add("gift-card-body");
    return () => document.body.classList.remove("gift-card-body");
  }, [caseItem?.title]);

  useEffect(() => {
    document.body.classList.toggle("gift-print-a5", format === "a5");
    return () => document.body.classList.remove("gift-print-a5");
  }, [format]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt("Kopiera länken:", shareUrl);
    }
  }

  const duration = caseItem?.durationLabel ?? (locale === "en" ? "Estimated play time varies by case" : "Beräknad speltid varierar mellan fallen");
  const players = caseItem?.playersLabel ?? "1–4 mobiler + valfri TV";

  const cardFace = (
    <section className="gift-face" aria-label="Presentkort">
      <div className="gift-face-inner">
        <header className="gift-head">
          <Seal />
          <p className="gift-kicker">{t("gift.cardKicker", undefined, locale)}</p>
          <h1 className="gift-title">{caseItem?.title ?? "Stora Mysterier"}</h1>
          {caseItem?.locationLabel ? <p className="gift-location">{caseItem.locationLabel}</p> : null}
          <p className="gift-meta">
            {caseItem?.metrics ? (
              <>
                {locale === "en" ? "Difficulty" : "Svårighetsgrad"}: {formatDifficulty(caseItem.metrics.difficulty, locale)} ·{" "}
              </>
            ) : null}
            {duration} · {players}
          </p>
        </header>

        <div className="gift-names">
          <div className="gift-name">
            <span className="gift-label">{t("gift.cardTo", undefined, locale)}</span>
            <span className="gift-hand">{to || " "}</span>
          </div>
          <div className="gift-name">
            <span className="gift-label">{t("gift.cardFrom", undefined, locale)}</span>
            <span className="gift-hand">{from || " "}</span>
          </div>
        </div>

        {greeting ? <blockquote className="gift-greeting">”{greeting}”</blockquote> : null}

        <div className="gift-bottom">
          <div className="gift-code" role="group" aria-label="Spelkod">
            <span className="gift-label">{t("gift.cardCodeLabel", undefined, locale)}</span>
            <strong className="gift-code-value" data-testid="gift-code">
              {displayCode}
            </strong>
            <span className="gift-code-note">Ange koden i spelet för att låsa upp aktmappen.</span>
            {validUntil ? (
              <span className="gift-code-note gift-valid-until" data-testid="gift-valid-until">
                {t("gift.validUntil", { date: validUntil }, locale)}
              </span>
            ) : null}
          </div>
          <figure className="gift-qr">
            <QrCodeSvg value={playUrl} size={format === "a5" ? 118 : 150} />
            <figcaption>
              Skanna för att starta på {PUBLIC_PLAY_HOST_LABEL}
              <strong className="gift-qr-host">{PUBLIC_PLAY_HOST_LABEL}</strong>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );

  return (
    <main className={`gift-page gift-format-${format}`}>
      <section className="gift-editor no-print" aria-label="Redigera presentkort">
        <div className="gift-editor-head">
          <div>
            <p className="kicker">{t("gift.kicker", undefined, locale)}</p>
            <h1>{t("gift.title", undefined, locale)}</h1>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <LocaleSwitcher compact />
            <a className="button-link" href="/">
              {t("common.backToCatalog", undefined, locale)}
            </a>
          </div>
        </div>
        <div className="gift-editor-grid">
          <label>
            Spelkod
            <input
              type="text"
              value={code}
              maxLength={GIFT_CODE_MAX}
              placeholder="FALL-XXXX-XXXX"
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              autoCapitalize="characters"
              spellCheck={false}
            />
          </label>
          <label>
            Fall
            <select value={caseId} onChange={(e) => setCaseId(e.target.value)}>
              {published.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
              {caseItem && !published.some((c) => c.id === caseItem.id) ? (
                <option value={caseItem.id}>{caseItem.title}</option>
              ) : null}
            </select>
          </label>
          <label>
            Till
            <input type="text" value={to} maxLength={GIFT_NAME_MAX} placeholder="Mottagarens namn" onChange={(e) => setTo(e.target.value)} />
          </label>
          <label>
            Från
            <input type="text" value={from} maxLength={GIFT_NAME_MAX} placeholder="Avsändare" onChange={(e) => setFrom(e.target.value)} />
          </label>
          <label className="gift-editor-wide">
            Personlig hälsning ({greeting.length}/{GIFT_GREETING_MAX})
            <textarea
              rows={2}
              value={greeting}
              maxLength={GIFT_GREETING_MAX}
              placeholder="Skriv en personlig hälsning…"
              onChange={(e) => setGreeting(e.target.value.slice(0, GIFT_GREETING_MAX))}
            />
          </label>
          <fieldset className="gift-editor-wide gift-format-picker">
            <legend>Format</legend>
            <label className="gift-radio">
              <input type="radio" name="gift-format" checked={format === "a4"} onChange={() => setFormat("a4")} />
              A4 vikbart kort (framsida + värdguide)
            </label>
            <label className="gift-radio">
              <input type="radio" name="gift-format" checked={format === "a5"} onChange={() => setFormat("a5")} />
              A5 kompakt kort
            </label>
          </fieldset>
        </div>
        <div className="gift-editor-actions">
          <button className="primary" type="button" onClick={() => window.print()}>
            {t("gift.printBtn", undefined, locale)}
          </button>
          <button type="button" onClick={() => void copyLink()}>
            {copied ? t("gift.copiedLink", undefined, locale) : t("gift.copyLink", undefined, locale)}
          </button>
        </div>
        <p className="fine">
          Tips: välj ”Spara som PDF” i utskriftsdialogen och aktivera bakgrundsgrafik för full mässingsfärg.
        </p>
      </section>

      {format === "a4" ? (
        <div className="gift-sheet gift-sheet-a4" data-format="a4">
          {cardFace}
          <div className="gift-fold" aria-hidden="true">
            <span>✂ Vik här</span>
          </div>
          <section className="gift-back" aria-label="Värdguide">
            <div className="gift-face-inner">
              <HostGuide locale={locale} />
              <div className="gift-back-code">
                <span className="gift-label">{t("gift.cardCodeLabel", undefined, locale)}</span>
                <strong>{displayCode}</strong>
                <span className="gift-back-host">{PUBLIC_PLAY_HOST_LABEL}</span>
              </div>
            </div>
          </section>
        </div>
      ) : (
        <div className="gift-sheet gift-sheet-a5" data-format="a5">
          {cardFace}
          <section className="gift-back gift-back-a5" aria-label="Värdguide">
            <div className="gift-face-inner">
              <HostGuide compact locale={locale} />
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
