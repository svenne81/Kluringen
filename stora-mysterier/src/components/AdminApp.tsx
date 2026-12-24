import { useEffect, useMemo, useState } from "react";
import { formatSek } from "@/cases/catalog";
import { getDefaultCaseId } from "@/cases/registry";
import type { CaseCodeRecord, CodeSource, OrderRecord } from "@/game/types";
import { api } from "@/lib/client";
import { buildGiftCardPath } from "@/lib/qr";

function GiftCardLink({ code, caseId }: { code: string; caseId?: string | null }) {
  return (
    <a
      className="admin-gift-link"
      href={buildGiftCardPath({ kod: code, fall: caseId || getDefaultCaseId() })}
      target="_blank"
      rel="noopener noreferrer"
      title="Öppna utskrivbart presentkort"
    >
      Presentkort
    </a>
  );
}

interface OverviewResponse {
  summary: {
    totalCodes: number;
    revokedCodes: number;
    byStatus: Record<string, number>;
    bySource: Record<string, number>;
    totalOrders: number;
    paidOrders: number;
    totalRevenueOre: number;
    totalRevenueSek: number;
    stripeConfigured: boolean;
    webhookConfigured: boolean;
    resendConfigured: boolean;
  };
  cases: { id: string; title: string }[];
  codes: CaseCodeRecord[];
  orders: OrderRecord[];
}

const SOURCE_LABELS: Record<string, string> = {
  stripe: "Stripe",
  gift: "Presentkort",
  admin: "Admin",
  test: "Test",
};

const STATUS_LABELS: Record<string, string> = {
  unused: "Oanvänd",
  lobby: "Väntrum",
  active: "Aktiv",
  solved: "Löst",
  revealed: "Facit",
  expired: "Utgången",
};

export function AdminApp() {
  const [token, setToken] = useState("");
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [overview, setOverview] = useState<OverviewResponse | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  // Create codes form
  const [count, setCount] = useState(1);
  const [source, setSource] = useState<CodeSource>("gift");
  const [caseId, setCaseId] = useState(() => getDefaultCaseId());
  const [maxPlayers, setMaxPlayers] = useState(4);
  const [note, setNote] = useState("");
  const [sendToEmail, setSendToEmail] = useState("");
  const [buyerName, setBuyerName] = useState("");
  const [giftMessage, setGiftMessage] = useState("");
  const [createdCodes, setCreatedCodes] = useState<CaseCodeRecord[]>([]);

  // Filters
  const [codeFilter, setCodeFilter] = useState("");
  const [sourceFilter, setSourceFilter] = useState("all");
  const [orderFilter, setOrderFilter] = useState("");
  const [copiedCode, setCopiedCode] = useState("");

  async function loadOverview() {
    setLoading(true);
    try {
      const response = await fetch("/api/admin/overview", {
        headers: { "content-type": "application/json" },
      });
      if (response.status === 401) {
        setAuthed(false);
        setOverview(null);
        return;
      }
      const data = (await response.json().catch(() => ({}))) as OverviewResponse & { error?: string };
      if (!response.ok) {
        setAuthed(false);
        setError(data.error || "Kunde inte ladda adminvyn.");
        return;
      }
      setOverview(data);
      if (data.cases?.length) {
        setCaseId((prev) => (data.cases.some((c) => c.id === prev) ? prev : data.cases[0].id));
      }
      setAuthed(true);
      setError("");
    } catch {
      setError("Nätverksfel vid hämtning av adminöversikt.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadOverview();
  }, []);

  async function handleLogin(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setNotice("");
    try {
      await api("/api/admin/login", {
        method: "POST",
        body: JSON.stringify({ token }),
      });
      setToken("");
      await loadOverview();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Inloggningen misslyckades.");
    }
  }

  async function handleLogout() {
    await api("/api/admin/logout", { method: "POST" }).catch(() => undefined);
    setAuthed(false);
    setOverview(null);
    setCreatedCodes([]);
  }

  async function handleCreateCodes(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setNotice("");
    try {
      const res = await api<{ codes: CaseCodeRecord[]; emailResult?: { status: string; error?: string } | null }>(
        "/api/admin/codes",
        {
          method: "POST",
          body: JSON.stringify({
            count,
            source,
            caseId,
            maxPlayers,
            note: note.trim() || undefined,
            sendToEmail: count === 1 && sendToEmail.trim() ? sendToEmail.trim() : undefined,
            buyerName: buyerName.trim() || undefined,
            giftMessage: giftMessage.trim() || undefined,
          }),
        },
      );
      setCreatedCodes(res.codes);
      const emailNote = res.emailResult
        ? res.emailResult.status === "sent"
          ? " Mejl skickat via Resend."
          : res.emailResult.status === "skipped"
            ? " (Resend ej konfigurerad — mejl hoppades över.)"
            : ` (Mejlfel: ${res.emailResult.error})`
        : "";
      setNotice(`Skapade ${res.codes.length} kod${res.codes.length === 1 ? "" : "er"}.${emailNote}`);
      setNote("");
      setSendToEmail("");
      setGiftMessage("");
      await loadOverview();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Kunde inte skapa koder.");
    }
  }

  async function handleToggleRevoke(record: CaseCodeRecord) {
    setError("");
    setNotice("");
    const unrevoke = Boolean(record.revokedAt);
    try {
      await api(`/api/admin/codes/${encodeURIComponent(record.code)}/revoke`, {
        method: "POST",
        body: JSON.stringify({ unrevoke }),
      });
      setNotice(unrevoke ? `Koden ${record.code} återaktiverades.` : `Koden ${record.code} återkallades.`);
      await loadOverview();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Kunde inte uppdatera koden.");
    }
  }

  async function handleResendOrder(order: OrderRecord) {
    setError("");
    setNotice("");
    try {
      const res = await api<{ emailResult: { status: string; error?: string } }>(
        `/api/admin/orders/${encodeURIComponent(order.id)}/resend`,
        { method: "POST" },
      );
      if (res.emailResult.status === "sent") {
        setNotice(`Skickade om kodmejlet för order ${order.id}.`);
      } else if (res.emailResult.status === "skipped") {
        setNotice(`Order ${order.id}: Resend är inte konfigurerad ännu (email_status = skipped).`);
      } else {
        setError(`Kunde inte skicka om mejlet: ${res.emailResult.error ?? "okänt fel"}`);
      }
      await loadOverview();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Kunde inte skicka om mejlet.");
    }
  }

  async function copyText(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      window.setTimeout(() => setCopiedCode(""), 2000);
    } catch {
      // ignore
    }
  }

  const filteredCodes = useMemo(() => {
    if (!overview) return [];
    const q = codeFilter.trim().toLowerCase();
    return overview.codes.filter((item) => {
      if (sourceFilter !== "all" && (item.source ?? "test") !== sourceFilter) return false;
      if (!q) return true;
      return (
        item.code.toLowerCase().includes(q) ||
        (item.note ?? "").toLowerCase().includes(q) ||
        item.status.toLowerCase().includes(q)
      );
    });
  }, [overview, codeFilter, sourceFilter]);

  const filteredOrders = useMemo(() => {
    if (!overview) return [];
    const q = orderFilter.trim().toLowerCase();
    if (!q) return overview.orders;
    return overview.orders.filter(
      (item) =>
        item.id.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        (item.code ?? "").toLowerCase().includes(q) ||
        (item.giftRecipientEmail ?? "").toLowerCase().includes(q),
    );
  }, [overview, orderFilter]);

  if (authed === null && !error) {
    return (
      <main className="admin-shell">
        <p className="kicker">Veckans Fall · Admin</p>
        <h1>Laddar adminvyn…</h1>
      </main>
    );
  }

  if (!authed) {
    return (
      <main className="phone">
        <p className="kicker">Veckans Fall · Stora Mysterier</p>
        <h1>Admininloggning</h1>
        <section className="card dossier">
          <form onSubmit={(e) => void handleLogin(e)}>
            <label>
              Admin-token
              <input
                type="password"
                required
                value={token}
                onChange={(event) => setToken(event.target.value)}
                placeholder="Klistra in ADMIN_TOKEN"
                autoComplete="current-password"
              />
            </label>
            {error ? <p className="error">{error}</p> : null}
            <button className="primary" type="submit">Logga in</button>
          </form>
        </section>
      </main>
    );
  }

  const s = overview!.summary;

  return (
    <main className="admin-shell">
      <header className="admin-header">
        <div>
          <p className="kicker">Veckans Fall · Stora Mysterier</p>
          <h1>Admin · Koder &amp; Ordrar</h1>
        </div>
        <div className="admin-header-actions">
          <button onClick={() => void loadOverview()} disabled={loading}>
            {loading ? "Uppdaterar…" : "Uppdatera"}
          </button>
          <button className="ghost" onClick={() => void handleLogout()}>Logga ut</button>
        </div>
      </header>

      <div className="admin-status-bar">
        <span className={`status-pill ${s.stripeConfigured ? "ok" : "warn"}`}>
          Stripe: {s.stripeConfigured ? "Ansluten" : "Ej konfigurerad"}
        </span>
        <span className={`status-pill ${s.webhookConfigured ? "ok" : "warn"}`}>
          Webhook: {s.webhookConfigured ? "Aktiv" : "Saknas"}
        </span>
        <span className={`status-pill ${s.resendConfigured ? "ok" : "warn"}`}>
          Resend-mejl: {s.resendConfigured ? "Aktiv" : "Ej konfigurerad"}
        </span>
      </div>

      {error ? <p className="error">{error}</p> : null}
      {notice ? <p className="note">{notice}</p> : null}

      <section className="admin-stats">
        <article className="card stat-card">
          <p className="kicker">Betalda ordrar</p>
          <strong className="stat-num">{s.paidOrders}</strong>
          <span className="fine">av {s.totalOrders} totalt</span>
        </article>
        <article className="card stat-card">
          <p className="kicker">Intäkt</p>
          <strong className="stat-num">{formatSek(s.totalRevenueOre)}</strong>
          <span className="fine">Stripe &amp; presentkort</span>
        </article>
        <article className="card stat-card">
          <p className="kicker">Spelkoder</p>
          <strong className="stat-num">{s.totalCodes}</strong>
          <span className="fine">
            Oanvända: {s.byStatus.unused ?? 0} · Aktiva: {(s.byStatus.lobby ?? 0) + (s.byStatus.active ?? 0)}
          </span>
        </article>
        <article className="card stat-card">
          <p className="kicker">Återkallade</p>
          <strong className="stat-num">{s.revokedCodes}</strong>
          <span className="fine">
            Stripe: {s.bySource.stripe ?? 0} · Gåva: {s.bySource.gift ?? 0} · Test: {s.bySource.test ?? 0}
          </span>
        </article>
      </section>

      <section className="card">
        <p className="kicker">Generera spelkoder</p>
        <h2>Skapa test-, present- eller adminkoder</h2>
        <form className="admin-form-grid" onSubmit={(e) => void handleCreateCodes(e)}>
          <label>
            Antal (1–20)
            <input
              type="number"
              min={1}
              max={20}
              value={count}
              onChange={(e) => setCount(Math.min(20, Math.max(1, Number(e.target.value) || 1)))}
            />
          </label>
          <label>
            Källa
            <select value={source} onChange={(e) => setSource(e.target.value as CodeSource)}>
              <option value="gift">Presentkort (GAVA-…)</option>
              <option value="admin">Adminkod (FALL-…)</option>
              <option value="test">Testkod (TEST-…)</option>
            </select>
          </label>
          <label>
            Fall
            <select value={caseId} onChange={(e) => setCaseId(e.target.value)}>
              {overview!.cases.map((c) => (
                <option key={c.id} value={c.id}>{c.title}</option>
              ))}
            </select>
          </label>
          <label>
            Max mobiler
            <select value={maxPlayers} onChange={(e) => setMaxPlayers(Number(e.target.value))}>
              <option value={4}>4 mobiler (standard)</option>
              <option value={3}>3 mobiler</option>
              <option value={2}>2 mobiler</option>
              <option value={1}>1 mobil</option>
            </select>
          </label>
          <label className="span-2">
            Anteckning (valfritt)
            <input
              type="text"
              maxLength={160}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="t.ex. Julklapp till syrran eller recensionskod"
            />
          </label>
          {count === 1 ? (
            <>
              <label>
                Skicka direkt med e-post (valfritt)
                <input
                  type="email"
                  value={sendToEmail}
                  onChange={(e) => setSendToEmail(e.target.value)}
                  placeholder="mottagare@exempel.se"
                />
              </label>
              <label>
                Avsändarnamn i mejl (valfritt)
                <input
                  type="text"
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  placeholder="Sven"
                />
              </label>
              {source === "gift" && sendToEmail ? (
                <label className="span-2">
                  Presenthälsning (valfritt)
                  <input
                    type="text"
                    maxLength={300}
                    value={giftMessage}
                    onChange={(e) => setGiftMessage(e.target.value)}
                    placeholder="God jul och lycka till med utredningen!"
                  />
                </label>
              ) : null}
            </>
          ) : null}
          <div className="span-2">
            <button className="primary" type="submit">
              Skapa {count === 1 ? "kod" : `${count} koder`}
            </button>
          </div>
        </form>

        {createdCodes.length > 0 ? (
          <div className="created-codes-box">
            <strong>Nyskapade koder:</strong>
            <ul className="created-codes-list">
              {createdCodes.map((c) => (
                <li key={c.code}>
                  <code>{c.code}</code>
                  <button type="button" onClick={() => void copyText(c.code)}>
                    {copiedCode === c.code ? "Kopierad" : "Kopiera"}
                  </button>
                  <GiftCardLink code={c.code} caseId={c.caseId} />
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>

      <section className="card">
        <div className="admin-section-head">
          <div>
            <p className="kicker">Spelkoder ({filteredCodes.length})</p>
            <h2>Hantera koder</h2>
          </div>
          <div className="admin-filters">
            <input
              type="search"
              value={codeFilter}
              onChange={(e) => setCodeFilter(e.target.value)}
              placeholder="Sök kod eller anteckning…"
            />
            <select value={sourceFilter} onChange={(e) => setSourceFilter(e.target.value)}>
              <option value="all">Alla källor</option>
              <option value="stripe">Stripe</option>
              <option value="gift">Presentkort</option>
              <option value="admin">Admin</option>
              <option value="test">Test</option>
            </select>
          </div>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Kod</th>
                <th>Källa</th>
                <th>Status</th>
                <th>Mobiler</th>
                <th>Anteckning</th>
                <th>Åtgärder</th>
              </tr>
            </thead>
            <tbody>
              {filteredCodes.map((item) => (
                <tr key={item.code} className={item.revokedAt ? "row-revoked" : ""}>
                  <td><code>{item.code}</code></td>
                  <td>{SOURCE_LABELS[item.source ?? "test"] ?? item.source}</td>
                  <td>
                    {item.revokedAt ? (
                      <span className="badge revoked">Återkallad</span>
                    ) : (
                      <span className={`badge status-${item.status}`}>
                        {STATUS_LABELS[item.status] ?? item.status}
                      </span>
                    )}
                  </td>
                  <td>{item.maxPlayers ?? 4}</td>
                  <td>{item.note || "—"}</td>
                  <td className="admin-actions-cell">
                    <button type="button" onClick={() => void copyText(item.code)}>
                      {copiedCode === item.code ? "Kopierad" : "Kopiera"}
                    </button>
                    <GiftCardLink code={item.code} caseId={item.caseId} />
                    <button
                      type="button"
                      className={item.revokedAt ? "" : "btn-warn"}
                      onClick={() => void handleToggleRevoke(item)}
                    >
                      {item.revokedAt ? "Återaktivera" : "Återkalla"}
                    </button>
                  </td>
                </tr>
              ))}
              {filteredCodes.length === 0 ? (
                <tr>
                  <td colSpan={6}>Inga koder matchar filtret.</td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card">
        <div className="admin-section-head">
          <div>
            <p className="kicker">Ordrar ({filteredOrders.length})</p>
            <h2>Senaste beställningar</h2>
          </div>
          <div className="admin-filters">
            <input
              type="search"
              value={orderFilter}
              onChange={(e) => setOrderFilter(e.target.value)}
              placeholder="Sök e-post, kod eller order-id…"
            />
          </div>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Kund / Mottagare</th>
                <th>Belopp</th>
                <th>Status</th>
                <th>Kod</th>
                <th>Mejl</th>
                <th>Åtgärd</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id}>
                  <td><code>{order.id}</code></td>
                  <td>
                    {order.email}
                    {order.isGift && order.giftRecipientEmail ? (
                      <div className="fine">Gåva till: {order.giftRecipientEmail}</div>
                    ) : null}
                  </td>
                  <td>{formatSek(order.amountOre)}</td>
                  <td><span className={`badge status-${order.status}`}>{order.status}</span></td>
                  <td>{order.code ? <code>{order.code}</code> : "—"}</td>
                  <td>
                    <span className={`badge email-${order.emailStatus}`}>{order.emailStatus}</span>
                    {order.emailError ? <div className="fine">{order.emailError}</div> : null}
                  </td>
                  <td>
                    {order.status === "paid" && order.code ? (
                      <button type="button" onClick={() => void handleResendOrder(order)}>
                        Skicka om mejl
                      </button>
                    ) : null}
                    {order.status === "paid" && order.code ? (
                      <>
                        {" "}
                        <GiftCardLink code={order.code} caseId={order.caseId} />
                      </>
                    ) : null}
                    {!(order.status === "paid" && order.code) ? "—" : null}
                  </td>
                </tr>
              ))}
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7}>Inga ordrar ännu.</td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
