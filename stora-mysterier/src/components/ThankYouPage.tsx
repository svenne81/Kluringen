import { useEffect, useState } from "react";
import { formatSek } from "@/cases/catalog";
import { api } from "@/lib/client";
import { buildGiftCardPath } from "@/lib/qr";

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
}

export function ThankYouPage() {
  const [sessionId] = useState(() => new URLSearchParams(window.location.search).get("session_id") ?? "");
  const [order, setOrder] = useState<OrderStatusResponse | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [polls, setPolls] = useState(0);

  async function fetchStatus() {
    if (!sessionId) {
      setError("Saknar sessions-id i länken. Kontrollera länken i ditt bekräftelsemejl.");
      return;
    }
    try {
      const data = await api<OrderStatusResponse>(
        `/api/checkout/status?session_id=${encodeURIComponent(sessionId)}`,
      );
      setOrder(data);
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Kunde inte hämta beställningen.");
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

  async function copyCode() {
    if (!order?.code) return;
    try {
      await navigator.clipboard.writeText(order.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <main className="phone thank-you-page">
      <p className="kicker">Veckans Fall · Stora Mysterier</p>
      <h1>{order?.status === "paid" ? "Tack för ditt köp!" : "Bekräftar din beställning"}</h1>

      {error ? (
        <section className="card">
          <h2>Kunde inte hämta beställningen</h2>
          <p className="error">{error}</p>
          <a className="button-link" href="/">Tillbaka till startsidan</a>
        </section>
      ) : null}

      {!error && !order ? (
        <section className="card">
          <p>Hämtar din spelkod…</p>
        </section>
      ) : null}

      {order && order.status === "pending" ? (
        <section className="card">
          <p className="kicker">Väntar på Stripe</p>
          <h2>Betalningen bearbetas</h2>
          <p>Så fort betalningen är bekräftad visas din spelkod direkt här på sidan.</p>
          <button className="primary" onClick={() => void fetchStatus()}>
            Kontrollera igen
          </button>
        </section>
      ) : null}

      {order && order.status === "paid" && order.code ? (
        <>
          <section className="card dossier">
            <p className="kicker">{order.isGift ? "Presentkort klart" : "Aktmapp upplåst"}</p>
            <h2>{order.caseTitle}</h2>
            <p className="fine">
              Betald · {formatSek(order.amountOre)} · 1–4 mobiler + valfri TV
            </p>

            <div className="code-box" role="region" aria-label="Din spelkod">
              <span className="code-box-label">Spelkod</span>
              <strong className="code-box-value">{order.code}</strong>
            </div>

            <div className="row">
              <button className="primary" onClick={() => void copyCode()}>
                {copied ? "Kopierad!" : "Kopiera kod"}
              </button>
              <a className="button-link" href={`/?kod=${encodeURIComponent(order.code)}`}>
                Öppna spelet med koden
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
                })}
              >
                Öppna utskrivbart presentkort (PDF)
              </a>
            </p>

            <p className="fine" style={{ marginTop: 12 }}>
              {order.emailStatus === "sent"
                ? order.isGift
                  ? "Presentkortet har även skickats via e-post till mottagaren."
                  : "Koden har även skickats till din e-postadress."
                : order.emailStatus === "skipped"
                  ? "Spara koden ovan (e-postutskick är avstängt i den här miljön)."
                  : "Spara koden ovan som säkerhetskopia."}
            </p>
          </section>

          <section className="card">
            <p className="kicker">Snabbguide</p>
            <h2>Så startar ni utredningen</h2>
            <ol className="guide-list">
              <li>Öppna spelet på 1–4 mobiler och skriv in spelkoden <strong>{order.code}</strong>.</li>
              <li>Vill ni ha en gemensam utredningstavla? Öppna <strong>/tv</strong> på en TV eller dator.</li>
              <li>När alla är inne i väntrummet startar utredningsledaren fallet. Koden gäller i 7 dagar från start.</li>
            </ol>
          </section>
        </>
      ) : null}

      <p className="fine disclaimer">
        <a className="tv-link" href="/">Tillbaka till Stora Mysterier</a>
      </p>
    </main>
  );
}
