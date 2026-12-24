import { useEffect, useState } from "react";
import { formatSek, getPublishedCatalog, type CaseCatalogItem } from "@/cases/catalog";
import { api } from "@/lib/client";
import { buildGiftCardPath } from "@/lib/qr";

interface CatalogResponse {
  cases: CaseCatalogItem[];
  checkoutEnabled: boolean;
  demoCheckoutEnabled: boolean;
}

export function PurchasePanel() {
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

  const item =
    catalog.cases.find((c) => c.id === selectedCaseId) ?? catalog.cases[0] ?? initialCases[0];
  const canPay = catalog.checkoutEnabled || catalog.demoCheckoutEnabled;
  if (!item) return null;

  const giftPlaceholder = item.giftPlaceholder ?? `Samla gänget och lös ${item.title}!`;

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
        }),
      });
      window.location.href = res.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Kunde inte starta betalningen.");
      setSubmitting(false);
    }
  }

  return (
    <section id="kop" className="card purchase-card" aria-labelledby="purchase-title">
      {catalog.cases.length > 1 ? (
        <div className="case-picker" role="tablist" aria-label="Välj fall">
          {catalog.cases.map((c) => {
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
                <span className="case-picker-price">{formatSek(c.priceOre)}</span>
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
        <span className="price-stamp">{formatSek(item.priceOre)}</span>
      </div>

      <p className="purchase-meta">
        {item.playersLabel} · {item.durationLabel} · Engångsköp
      </p>
      <p className="purchase-teaser">{item.teaser}</p>

      <ul className="purchase-highlights">
        {item.highlights.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>

      {!loaded ? (
        <p className="fine">Laddar köpalternativ…</p>
      ) : !canPay ? (
        <div className="coming-soon-box" role="status">
          <strong>Direktköp öppnar snart</strong>
          <p>
            Betalning via Stripe håller på att kopplas in. Under tiden kan du spela med en befintlig spelkod
            eller skapa en gratis testkod i aktmappen ovan.
          </p>
        </div>
      ) : (
        <form className="purchase-form" onSubmit={(e) => void handleSubmit(e)}>
          {catalog.demoCheckoutEnabled && !catalog.checkoutEnabled ? (
            <p className="demo-badge">Lokal demobetalning aktiverad (ingen riktig debitering)</p>
          ) : null}

          <label className="gift-toggle">
            <input
              type="checkbox"
              checked={isGift}
              onChange={(event) => setIsGift(event.target.checked)}
            />
            <span>Ge bort som presentkort</span>
          </label>

          <label>
            {isGift ? "Din e-post (för kvitto)" : "Din e-post (här skickas spelkoden)"}
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="namn@exempel.se"
              autoComplete="email"
            />
          </label>

          <label>
            {isGift ? "Ditt namn (givare)" : "Ditt namn (valfritt)"}
            <input
              type="text"
              maxLength={80}
              value={buyerName}
              onChange={(event) => setBuyerName(event.target.value)}
              placeholder={isGift ? "t.ex. Familjen Lind" : "Anna"}
              autoComplete="name"
            />
          </label>

          {isGift ? (
            <div className="gift-fields">
              <label>
                Mottagarens e-post
                <input
                  type="email"
                  required
                  value={recipientEmail}
                  onChange={(event) => setRecipientEmail(event.target.value)}
                  placeholder="mottagare@exempel.se"
                />
              </label>
              <label>
                Personlig hälsning (valfritt)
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
              ? "Öppnar betalning…"
              : isGift
                ? `Köp presentkort · ${formatSek(item.priceOre)}`
                : `Köp spelkod · ${formatSek(item.priceOre)}`}
          </button>
          <p className="fine purchase-footnote">
            Säker engångsbetalning via Stripe. Spelkoden visas direkt efter köp och skickas även med e-post.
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
          Se exempel på utskrivbart presentkort
        </a>
      </p>
    </section>
  );
}
