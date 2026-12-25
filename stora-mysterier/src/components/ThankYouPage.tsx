import { useEffect, useState } from "react";
import { formatSek } from "@/cases/catalog";
import { LocaleSwitcher } from "@/components/LocaleSwitcher";
import { t, useLocale } from "@/i18n";
import { api } from "@/lib/client";
import { buildGiftCardPath } from "@/lib/qr";
import { formatExpiryDate } from "@/lib/code-validity";

interface OrderStatusResponse {
  status: "pending" | "paid" | "refunded" | "failed";
  caseId: string;
  caseTitle: string;
  amountOre: number;
  currency: string;
  isGift: boolean;
  code: string | null;
  emailStatus: "pending" | "sent" | "skipped" | "error";
  paidAt: string | null;
  buyerName?: string | null;
  giftMessage?: string | null;
  expiresAt?: string | null;
  caseIds?: string[];
  codes?: Array<{ caseId: string; caseTitle: string; code: string; startExpiresAt: string | null }>;
  isBundle?: boolean;
}

function formatOrderAmount(amountOre: number, currency: string): string {
  if (currency.toLowerCase() === "usd") {
    return "$" + (amountOre / 100).toFixed(amountOre % 100 === 0 ? 0 : 2);
  }
  if (currency.toLowerCase() === "eur") {
    return `€${(amountOre / 100).toFixed(amountOre % 100 === 0 ? 0 : 2)}`;
  }
  return formatSek(amountOre);
}

export function ThankYouPage() {
  const [locale] = useLocale();
  const [sessionId] = useState(() => new URLSearchParams(window.location.search).get("session_id") ?? "");
  const [order, setOrder] = useState<OrderStatusResponse | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState<string | null>(null);
  const [polls, setPolls] = useState(0);

  async function fetchStatus() {
    if (!sessionId) {
      setError(t("thankYou.errorMissing", undefined, locale));
      return;
    }
    try {
      const data = await api<OrderStatusResponse>(
        `/api/checkout/status?session_id=${encodeURIComponent(sessionId)}`,
      );
      setOrder(data);
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : t("thankYou.errorFetch", undefined, locale));
    }
  }

  useEffect(() => {
    void fetchStatus();
  }, [sessionId]);

  useEffect(() => {
    if (!sessionId || !order || order.status !== "pending" || polls >= 20) return;
    const timer = window.setTimeout(() => {
      setPolls((n) => n + 1);
      void fetchStatus();
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [sessionId, order, polls]);

  async function copyCode(code?: string | null) {
    const value = code ?? order?.code;
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
      window.setTimeout(() => setCopied(null), 2500);
    } catch {
      setCopied(null);
    }
  }

  return (
    <main className="phone thank-you-page">
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        <p className="kicker" style={{ margin: 0 }}>
          {t("common.brand", undefined, locale)} · {t("common.appTitle", undefined, locale)}
        </p>
        <LocaleSwitcher compact />
      </div>
      <h1>
        {order?.status === "paid"
          ? t("thankYou.titlePaid", undefined, locale)
          : t("thankYou.titlePending", undefined, locale)}
      </h1>

      {error ? (
        <section className="card">
          <h2>{t("thankYou.errorTitle", undefined, locale)}</h2>
          <p className="error">{error}</p>
          <a className="button-link" href="/">{t("common.backToCatalog", undefined, locale)}</a>
        </section>
      ) : null}

      {!error && !order ? (
        <section className="card">
          <p>{t("thankYou.loading", undefined, locale)}</p>
        </section>
      ) : null}

      {order && order.status === "pending" ? (
        <section className="card">
          <p className="kicker">{t("thankYou.pendingKicker", undefined, locale)}</p>
          <h2>{t("thankYou.pendingTitle", undefined, locale)}</h2>
          <p>{t("thankYou.pendingBody", undefined, locale)}</p>
          <button className="primary" onClick={() => void fetchStatus()}>
            {t("thankYou.checkAgain", undefined, locale)}
          </button>
        </section>
      ) : null}

      {order && order.status === "paid" && order.code && order.codes && order.codes.length > 1 ? (
        <>
          <section className="card dossier" data-testid="bundle-receipt">
            <p className="kicker">
              {order.isGift
                ? t("thankYou.giftReady", undefined, locale)
                : t("thankYou.dossierUnlocked", undefined, locale)}
            </p>
            <h2>{t("thankYou.bundleTitle", { count: order.codes.length }, locale)}</h2>
            <p className="fine">
              {t("thankYou.paidMeta", { price: formatOrderAmount(order.amountOre, order.currency) }, locale)}
            </p>
            <p className="fine" style={{ marginTop: 12 }}>
              {order.emailStatus === "sent"
                ? order.isGift
                  ? t("thankYou.emailSentGift", undefined, locale)
                  : t("thankYou.emailSentSelf", undefined, locale)
                : order.emailStatus === "skipped"
                  ? t("thankYou.emailSkipped", undefined, locale)
                  : t("thankYou.emailBackup", undefined, locale)}
            </p>
          </section>

          {order.codes.map((entry) => (
            <section className="card dossier bundle-receipt-code" key={entry.code} data-testid="bundle-receipt-code">
              <h2>{entry.caseTitle}</h2>
              <div className="code-box" role="region" aria-label={t("thankYou.codeRegion", undefined, locale)}>
                <span className="code-box-label">{t("thankYou.codeLabel", undefined, locale)}</span>
                <strong className="code-box-value">{entry.code}</strong>
              </div>
              {entry.startExpiresAt && formatExpiryDate(entry.startExpiresAt) ? (
                <p className="fine code-validity" data-testid="receipt-validity">
                  {t("thankYou.validUntil", { date: formatExpiryDate(entry.startExpiresAt) }, locale)}
                </p>
              ) : null}
              <div className="row">
                <button className="primary" onClick={() => void copyCode(entry.code)}>
                  {copied === entry.code ? t("thankYou.copied", undefined, locale) : t("thankYou.copyCode", undefined, locale)}
                </button>
                <a className="button-link" href={`/?kod=${encodeURIComponent(entry.code)}`}>
                  {t("thankYou.openWithCode", undefined, locale)}
                </a>
              </div>
              <p className="gift-link-row">
                <a
                  className="button-link"
                  href={buildGiftCardPath({
                    kod: entry.code,
                    fall: entry.caseId,
                    fran: order.isGift ? order.buyerName ?? "" : "",
                    halsning: order.isGift ? order.giftMessage ?? "" : "",
                    giltig: entry.startExpiresAt ? formatExpiryDate(entry.startExpiresAt) : "",
                  })}
                >
                  {t("thankYou.openGiftCard", undefined, locale)}
                </a>
              </p>
            </section>
          ))}

          <section className="card">
            <p className="kicker">{t("thankYou.guideKicker", undefined, locale)}</p>
            <h2>{t("thankYou.guideTitle", undefined, locale)}</h2>
            <ol className="guide-list">
              <li>{t("thankYou.guideStep1", { code: order.code }, locale)}</li>
              <li>{t("thankYou.guideStep2", undefined, locale)}</li>
              <li>{t("thankYou.guideStep3", undefined, locale)}</li>
            </ol>
          </section>
        </>
      ) : null}

      {order && order.status === "paid" && order.code && !(order.codes && order.codes.length > 1) ? (
        <>
          <section className="card dossier">
            <p className="kicker">
              {order.isGift
                ? t("thankYou.giftReady", undefined, locale)
                : t("thankYou.dossierUnlocked", undefined, locale)}
            </p>
            <h2>{order.caseTitle}</h2>
            <p className="fine">
              {t("thankYou.paidMeta", { price: formatOrderAmount(order.amountOre, order.currency) }, locale)}
            </p>

            <div className="code-box" role="region" aria-label={t("thankYou.codeRegion", undefined, locale)}>
              <span className="code-box-label">{t("thankYou.codeLabel", undefined, locale)}</span>
              <strong className="code-box-value">{order.code}</strong>
            </div>
            {order.expiresAt && formatExpiryDate(order.expiresAt) ? (
              <p className="fine code-validity" data-testid="receipt-validity">
                {t("thankYou.validUntil", { date: formatExpiryDate(order.expiresAt) }, locale)}
              </p>
            ) : null}

            <div className="row">
              <button className="primary" onClick={() => void copyCode()}>
                {copied && copied === order.code ? t("thankYou.copied", undefined, locale) : t("thankYou.copyCode", undefined, locale)}
              </button>
              <a className="button-link" href={`/?kod=${encodeURIComponent(order.code)}`}>
                {t("thankYou.openWithCode", undefined, locale)}
              </a>
            </div>

            <p className="gift-link-row">
              <a
                className="button-link"
                href={buildGiftCardPath({
                  kod: order.code,
                  fall: order.caseId,
                  fran: order.isGift ? order.buyerName ?? "" : "",
                  halsning: order.isGift ? order.giftMessage ?? "" : "",
                  giltig: order.expiresAt ? formatExpiryDate(order.expiresAt) : "",
                })}
              >
                {t("thankYou.openGiftCard", undefined, locale)}
              </a>
            </p>

            <p className="fine" style={{ marginTop: 12 }}>
              {order.emailStatus === "sent"
                ? order.isGift
                  ? t("thankYou.emailSentGift", undefined, locale)
                  : t("thankYou.emailSentSelf", undefined, locale)
                : order.emailStatus === "skipped"
                  ? t("thankYou.emailSkipped", undefined, locale)
                  : t("thankYou.emailBackup", undefined, locale)}
            </p>
          </section>

          <section className="card">
            <p className="kicker">{t("thankYou.guideKicker", undefined, locale)}</p>
            <h2>{t("thankYou.guideTitle", undefined, locale)}</h2>
            <ol className="guide-list">
              <li>{t("thankYou.guideStep1", { code: order.code }, locale)}</li>
              <li>{t("thankYou.guideStep2", undefined, locale)}</li>
              <li>{t("thankYou.guideStep3", undefined, locale)}</li>
            </ol>
          </section>
        </>
      ) : null}

      <p className="fine disclaimer">
        <a className="tv-link" href="/">{t("thankYou.backLink", undefined, locale)}</a>
      </p>
    </main>
  );
}
