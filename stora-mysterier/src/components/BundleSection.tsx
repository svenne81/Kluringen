import { useMemo, useState } from "react";
import type { CaseCatalogItem } from "@/cases/catalog";
import { CaseMetricsInfo } from "@/components/CaseMetricsInfo";
import { t, type EnglishCurrency, type Locale } from "@/i18n";
import { api } from "@/lib/client";
import {
  bundleSavings,
  formatBundlePrice,
  type BundleSize,
} from "@/lib/bundles";
import { CHECKOUT_AMOUNTS, type CheckoutCurrency } from "@/lib/currency";

interface BundleSectionProps {
  cases: CaseCatalogItem[];
  locale: Locale;
  englishCurrency: EnglishCurrency;
  canPay: boolean;
  loaded: boolean;
}

function formatSaving(amountMinor: number, currency: CheckoutCurrency, locale: Locale): string {
  const value = amountMinor / 100;
  const text = Number.isInteger(value) ? String(value) : value.toFixed(2);
  if (locale !== "en" || currency === "sek") return text + " kr";
  return (currency === "eur" ? "€" : "$") + text;
}

function BundleOffer({
  size,
  cases,
  locale,
  currency,
  canPay,
  loaded,
}: {
  size: BundleSize;
  cases: CaseCatalogItem[];
  locale: Locale;
  currency: CheckoutCurrency;
  canPay: boolean;
  loaded: boolean;
}) {
  // När exakt så många fall är publicerade som paketet rymmer är alla förvalda.
  const [picked, setPicked] = useState<string[]>(() => (cases.length === size ? cases.map((c) => c.id) : []));
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const selected = useMemo(() => {
    const ids = new Set(cases.map((c) => c.id));
    const kept = picked.filter((id) => ids.has(id));
    if (kept.length === 0 && cases.length === size) return cases.map((c) => c.id);
    return kept;
  }, [picked, cases, size]);

  const price = formatBundlePrice(size, locale, currency);
  const saving = formatSaving(bundleSavings(size, currency, CHECKOUT_AMOUNTS[currency]), currency, locale);
  const ready = selected.length === size;

  function toggle(id: string) {
    setPicked(() => {
      if (selected.includes(id)) return selected.filter((x) => x !== id);
      if (selected.length >= size) return [...selected.slice(1), id];
      return [...selected, id];
    });
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!canPay || submitting || !ready) return;
    setError("");
    setSubmitting(true);
    try {
      const res = await api<{ url: string }>("/api/checkout/session", {
        method: "POST",
        body: JSON.stringify({
          caseIds: selected,
          email,
          locale,
          currency,
        }),
      });
      window.location.href = res.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : t("purchase.errorStart", undefined, locale));
      setSubmitting(false);
    }
  }

  return (
    <div className="bundle-offer" data-testid={`bundle-offer-${size}`}>
      <div className="bundle-offer-head">
        <strong className="bundle-offer-title">
          {t(size === 2 ? "bundle.twoTitle" : "bundle.threeTitle", { price }, locale)}
        </strong>
        <span className="bundle-save">{t("bundle.save", { amount: saving }, locale)}</span>
      </div>
      <p className="fine bundle-pick-label">{t(size === 2 ? "bundle.pickTwo" : "bundle.pickThree", undefined, locale)}</p>
      <div className="bundle-case-list" role="group" aria-label={t(size === 2 ? "bundle.pickTwo" : "bundle.pickThree", undefined, locale)}>
        {cases.map((c) => {
          const active = selected.includes(c.id);
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={active}
              className={`bundle-case-btn ${active ? "active" : ""}`}
              onClick={() => toggle(c.id)}
            >
              <span aria-hidden="true">{active ? "✓" : "+"}</span> {c.title}
              <CaseMetricsInfo metrics={c.metrics} locale={locale} testId={"bundle-" + size + "-metrics-" + c.id} />
            </button>
          );
        })}
      </div>
      <p className="fine bundle-validity" data-testid="bundle-validity">
        {t("bundle.validity", undefined, locale)}
      </p>
      {!loaded ? null : !canPay ? (
        <button className="bundle-coming-soon" type="button" disabled data-testid={`bundle-coming-soon-${size}`}>
          {t("bundle.comingSoon", undefined, locale)}
        </button>
      ) : (
        <form className="purchase-form bundle-form" onSubmit={(e) => void handleSubmit(e)}>
          <label>
            {t("bundle.email", undefined, locale)}
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={t("purchase.emailPlaceholder", undefined, locale)}
              autoComplete="email"
            />
          </label>
          {error ? <p className="error">{error}</p> : null}
          <button className="primary" type="submit" disabled={submitting || !ready}>
            {submitting ? t("purchase.submitting", undefined, locale) : t("bundle.buy", { price }, locale)}
          </button>
          {!ready ? <p className="fine">{t("bundle.needMore", { size }, locale)}</p> : null}
        </form>
      )}
    </div>
  );
}

export function BundleSection({ cases, locale, englishCurrency, canPay, loaded }: BundleSectionProps) {
  if (cases.length < 2) return null;
  const currency: CheckoutCurrency = locale === "en" ? englishCurrency : "sek";
  const sizes: BundleSize[] = cases.length >= 3 ? [2, 3] : [2];
  return (
    <section className="card bundle-card" aria-labelledby="bundle-title" data-testid="bundle-section">
      <p className="kicker">{t("bundle.kicker", undefined, locale)}</p>
      <h2 id="bundle-title">{t("bundle.title", undefined, locale)}</h2>
      {sizes.map((size) => (
        <BundleOffer
          key={size}
          size={size}
          cases={cases}
          locale={locale}
          currency={currency}
          canPay={canPay}
          loaded={loaded}
        />
      ))}
    </section>
  );
}

