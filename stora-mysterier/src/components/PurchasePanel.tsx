import { useEffect, useMemo, useState } from "react";
import { getPublishedCatalog, type CaseCatalogItem } from "@/cases/catalog";
import { getLocalizedCatalog } from "@/cases/localize";
import { formatCasePrice, t, useEnglishCurrency, useLocale, type EnglishCurrency } from "@/i18n";
import { api } from "@/lib/client";
import { buildGiftCardPath } from "@/lib/qr";
import { BundleSection } from "@/components/BundleSection";
import { CaseMetricsInfo } from "@/components/CaseMetricsInfo";

interface CatalogResponse {
  cases: CaseCatalogItem[];
  checkoutEnabled: boolean;
  demoCheckoutEnabled: boolean;
}

export function PurchasePanel() {
  const [locale] = useLocale();
  const [englishCurrency, setEnglishCurrency] = useEnglishCurrency();
  const initialCases = getPublishedCatalog();
  const [catalog, setCatalog] = useState<CatalogResponse>({
    cases: initialCases,
    checkoutEnabled: false,
    demoCheckoutEnabled: false,
  });
  const [selectedCaseId, setSelectedCaseId] = useState<string>(initialCases[0]?.id ?? "");
  const [loaded, setLoaded] = useState(false);
  const [isGift, setIsGift] = useState(false);
  const [email, setEmail] = useState("");
  const [buyerName, setBuyerName] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [giftMessage, setGiftMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    void api<CatalogResponse>("/api/catalog")
      .then((data) => {
        if (alive) {
          setCatalog(data);
          setSelectedCaseId((prev) =>
            data.cases.some((c) => c.id === prev) ? prev : (data.cases[0]?.id ?? ""),
          );
          setLoaded(true);
        }
      })
      .catch(() => {
        if (alive) setLoaded(true);
      });
    return () => {
      alive = false;
    };
  }, []);

  const localizedCases = useMemo(() => {
    const locMap = new Map(getLocalizedCatalog(locale).map((c) => [c.id, c]));
    return catalog.cases.map((c) => locMap.get(c.id) ?? c);
  }, [catalog.cases, locale]);

  const item =
    localizedCases.find((c) => c.id === selectedCaseId) ?? localizedCases[0] ?? initialCases[0];
  const canPay = catalog.checkoutEnabled || catalog.demoCheckoutEnabled;
  if (!item) return null;

  const priceLabel = formatCasePrice(item.priceOre, locale, englishCurrency);
  const giftPlaceholder =
    item.giftPlaceholder ?? t("purchase.giftPlaceholderFallback", { title: item.title }, locale);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!canPay || submitting) return;
    setError("");
    setSubmitting(true);
    try {
      const res = await api<{ url: string; sessionId: string }>("/api/checkout/session", {
        method: "POST",
        body: JSON.stringify({
          caseId: item.id,
          email,
          buyerName: buyerName.trim() || undefined,
          isGift,
          recipientEmail: isGift ? recipientEmail : undefined,
          giftMessage: isGift ? giftMessage : undefined,
          locale,
          currency: locale === "en" ? englishCurrency : "sek",
        }),
      });
      window.location.href = res.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : t("purchase.errorStart", undefined, locale));
      setSubmitting(false);
    }
  }

  return (
    <>
    <section id="kop" className="card purchase-card" aria-labelledby="purchase-title">
      {localizedCases.length > 1 ? (
        <div className="case-picker" role="tablist" aria-label={t("purchase.selectCase", undefined, locale)}>
          {localizedCases.map((c) => {
            const active = c.id === item.id;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`case-picker-btn ${active ? "active" : ""}`}
                onClick={() => setSelectedCaseId(c.id)}
              >
                <span className="case-picker-sub">{c.badge ?? c.subtitle}</span>
                <strong className="case-picker-title">{c.title}</strong>
                <CaseMetricsInfo metrics={c.metrics} locale={locale} testId={"case-metrics-" + c.id} />
                <span className="case-picker-price">{formatCasePrice(c.priceOre, locale, englishCurrency)}</span>
              </button>
            );
          })}
        </div>
      ) : null}

      <div className="purchase-head">
        <div>
          <p className="kicker">{item.subtitle}</p>
          <h2 id="purchase-title">{item.title}</h2>
        </div>
        <span className="price-stamp">{priceLabel}</span>
      </div>

      {locale === "en" ? (
        <div className="currency-toggle" role="group" aria-label="Payment currency">
          <span className="currency-toggle-label">Currency</span>
          {(["usd", "eur"] as EnglishCurrency[]).map((cur) => (
            <button
              key={cur}
              type="button"
              aria-pressed={englishCurrency === cur}
              className={englishCurrency === cur ? "currency-toggle-btn active" : "currency-toggle-btn"}
              onClick={() => setEnglishCurrency(cur)}
            >
              {cur === "usd" ? "USD ($10)" : "EUR (€9)"}
            </button>
          ))}
        </div>
      ) : null}

      <p className="purchase-meta">
        {item.playersLabel}{item.metrics ? "" : " · " + item.durationLabel} · {t("purchase.oneTime", undefined, locale)}
      </p>
      <CaseMetricsInfo metrics={item.metrics} locale={locale} testId="purchase-case-metrics" detailed />
      <p className="purchase-validity fine" data-testid="purchase-validity">
        {t("purchase.validity", undefined, locale)}
      </p>
      <p className="purchase-teaser">{item.teaser}</p>

      <ul className="purchase-highlights">
        {item.highlights.map((line) => {
          const text =
            locale === "en" ? line.replace(/€9|\$10/g, priceLabel) : line;
          return <li key={line}>{text}</li>;
        })}
      </ul>

      {!loaded ? (
        <p className="fine">{t("purchase.loading", undefined, locale)}</p>
      ) : !canPay ? (
        <div className="coming-soon-box" role="status">
          <strong>{t("purchase.comingSoonTitle", undefined, locale)}</strong>
          <p>{t("purchase.comingSoonBody", undefined, locale)}</p>
        </div>
      ) : (
        <form className="purchase-form" onSubmit={(e) => void handleSubmit(e)}>
          {catalog.demoCheckoutEnabled && !catalog.checkoutEnabled ? (
            <p className="demo-badge">{t("purchase.demoBadge", undefined, locale)}</p>
          ) : null}

          <label className="gift-toggle">
            <input
              type="checkbox"
              checked={isGift}
              onChange={(event) => setIsGift(event.target.checked)}
            />
            <span>{t("purchase.giftToggle", undefined, locale)}</span>
          </label>

          <label>
            {isGift ? t("purchase.emailGift", undefined, locale) : t("purchase.emailSelf", undefined, locale)}
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={t("purchase.emailPlaceholder", undefined, locale)}
              autoComplete="email"
            />
          </label>

          <label>
            {isGift
              ? t("purchase.buyerNameGift", undefined, locale)
              : t("purchase.buyerNameSelf", undefined, locale)}
            <input
              type="text"
              maxLength={80}
              value={buyerName}
              onChange={(event) => setBuyerName(event.target.value)}
              placeholder={
                isGift
                  ? t("purchase.buyerNameGiftPlaceholder", undefined, locale)
                  : t("purchase.buyerNameSelfPlaceholder", undefined, locale)
              }
              autoComplete="name"
            />
          </label>

          {isGift ? (
            <div className="gift-fields">
              <label>
                {t("purchase.recipientEmail", undefined, locale)}
                <input
                  type="email"
                  required
                  value={recipientEmail}
                  onChange={(event) => setRecipientEmail(event.target.value)}
                  placeholder={t("purchase.recipientEmailPlaceholder", undefined, locale)}
                />
              </label>
              <label>
                {t("purchase.giftMessage", undefined, locale)}
                <textarea
                  rows={3}
                  maxLength={300}
                  value={giftMessage}
                  onChange={(event) => setGiftMessage(event.target.value)}
                  placeholder={giftPlaceholder}
                />
              </label>
            </div>
          ) : null}

          {error ? <p className="error">{error}</p> : null}

          <button className="primary" type="submit" disabled={submitting || !loaded}>
            {submitting
              ? t("purchase.submitting", undefined, locale)
              : isGift
                ? t("purchase.buyGift", { price: priceLabel }, locale)
                : t("purchase.buySelf", { price: priceLabel }, locale)}
          </button>
          <p className="fine purchase-footnote">{t("purchase.footnote", undefined, locale)}</p>
          <p className="fine purchase-validity" data-testid="checkout-validity">
            {t("purchase.validity", undefined, locale)}
          </p>
        </form>
      )}
      <p className="gift-link-row">
        <a
          className="gift-preview-link"
          href={buildGiftCardPath({ kod: "FALL-EXEMPEL", fall: item.id })}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("purchase.giftPreviewLink", undefined, locale)}
        </a>
      </p>
    </section>
    <BundleSection
      cases={localizedCases}
      locale={locale}
      englishCurrency={englishCurrency}
      canPay={canPay}
      loaded={loaded}
    />
    </>
  );
}
