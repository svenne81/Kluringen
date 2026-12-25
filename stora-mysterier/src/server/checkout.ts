import { resolvePublicAppOrigin } from "./public-url";
import { getLocalizedCase } from "../cases/localize";
import { getCatalogCase, listPublishedCatalog } from "../cases/registry";
import type { CaseCodeRecord, CodeSource, EmailStatus, OrderRecord } from "../game/types";
import { isStartExpired, START_EXPIRED_MESSAGES } from "../lib/code-validity";
import { newId } from "../lib/ids";
import {
  renderGiftEmail,
  renderGiftReceiptEmail,
  renderPurchaseEmail,
  renderBundleEmail,
  sendEmailViaResend,
  type ResendResult,
} from "./email";
import { createStripeCheckoutSession, verifyStripeSignature } from "./stripe";
import { CHECKOUT_AMOUNTS, isCheckoutCurrency, type CheckoutCurrency } from "../lib/currency";
import { bundleAmount, isBundleSize, listBundleOffers } from "../lib/bundles";
import type { OrderCodeEntry } from "../game/types";

export interface CheckoutStore {
  createOrder(order: OrderRecord): Promise<void>;
  getOrderById(id: string): Promise<OrderRecord | null>;
  getOrderByStripeSessionId(sessionId: string): Promise<OrderRecord | null>;
  updateOrderStripeSession(orderId: string, stripeSessionId: string): Promise<void>;
  markOrderPaidWithCode(input: {
    orderId: string;
    caseId: string;
    source: CodeSource;
    maxPlayers: number;
    note: string | null;
    paidAt: string;
  }): Promise<{ order: OrderRecord; alreadyPaid: boolean }>;
  updateOrderEmailStatus(
    orderId: string,
    status: EmailStatus,
    error: string | null,
    sentAt: string | null,
  ): Promise<void>;
  createManagedCode(input: {
    caseId: string;
    source: CodeSource;
    maxPlayers: number;
    note: string | null;
    orderId: string | null;
    now: Date;
    prefix?: string;
  }): Promise<CaseCodeRecord>;
  getCodeRecord(code: string): Promise<CaseCodeRecord | null>;
  setCodeRevoked(code: string, revokedAt: string | null): Promise<CaseCodeRecord | null>;
  listCodes(limit?: number): Promise<CaseCodeRecord[]>;
  listOrders(limit?: number): Promise<OrderRecord[]>;
}

export interface CheckoutEnvConfig {
  stripeSecretKey?: string;
  stripeWebhookSecret?: string;
  resendApiKey?: string;
  emailFrom?: string;
  allowDemoCheckout?: boolean;
  publicAppUrl?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value: unknown): value is string {
  return typeof value === "string" && value.trim().length <= 180 && EMAIL_RE.test(value.trim());
}

export function getCatalogResponse(config: CheckoutEnvConfig) {
  return {
    cases: listPublishedCatalog(),
    checkoutEnabled: Boolean(config.stripeSecretKey?.trim()),
    demoCheckoutEnabled: Boolean(config.allowDemoCheckout),
    bundles: listBundleOffers(listPublishedCatalog().length),
  };
}

export function validateCodeAccess(
  record: CaseCodeRecord | null,
  options: { now?: Date; locale?: "sv" | "en" } = {},
): { ok: true; record: CaseCodeRecord } | { ok: false; status: number; error: string } {
  if (!record) {
    return { ok: false, status: 400, error: "Okänd spelkod. Kontrollera koden på ditt mejl eller presentkort." };
  }
  if (record.revokedAt) {
    return { ok: false, status: 403, error: "Den här fallkoden är återkallad och kan inte längre användas." };
  }
  // 90 dagars startgiltighet gäller bara koder som ännu inte har startats. Har rummet
  // redan skapats (lobby, pågående, löst eller upplöst) påverkas spelarna inte.
  if (isStartExpired(record, options.now ?? new Date())) {
    return { ok: false, status: 410, error: START_EXPIRED_MESSAGES[options.locale === "en" ? "en" : "sv"] };
  }
  if (record.status !== "unused" && !record.roomId) {
    return { ok: false, status: 400, error: "Koden kan inte startas." };
  }
  return { ok: true, record };
}

export async function dispatchOrderEmails(
  store: CheckoutStore,
  order: OrderRecord,
  config: { resendApiKey?: string; emailFrom?: string; publicAppUrl?: string },
  origin: string,
  now = new Date(),
  fetchImpl: typeof fetch = fetch,
): Promise<ResendResult> {
  if (!order.code) {
    return { status: "error", error: "Ordern saknar spelkod." };
  }
  // Spelarlänkar i mejlen pekar på standardadressen (spela.veckansfall.se),
  // eller PUBLIC_APP_URL om den är satt. Lokala adresser lämnas orörda.
  origin = resolvePublicAppOrigin(origin, config.publicAppUrl);
  const caseItem = getCatalogCase(order.caseId);
  const caseTitle = caseItem?.title ?? order.caseId;
  const codeRecord = await store.getCodeRecord(order.code);
  const expiresAt = codeRecord?.startExpiresAt ?? null;
  // Köpspråket sparas inte på ordern; valutan följer språket i kassan (sv → SEK, en → EUR/USD).
  const emailLocale: "sv" | "en" = order.currency.toLowerCase() === "sek" ? "sv" : "en";

  const bundleEntries = orderCodeEntries(order);
  if (bundleEntries.length > 1) {
    const items = await describeOrderCodes(store, order, emailLocale);
    const bundle = renderBundleEmail({
      items,
      origin,
      amountOre: order.amountOre,
      currency: order.currency,
      buyerName: order.buyerName,
      isGift: order.isGift,
      giftMessage: order.giftMessage,
      locale: emailLocale,
    });
    const recipient = order.isGift ? order.giftRecipientEmail?.trim() || order.email : order.email;
    const bundleResult = await sendEmailViaResend(
      { apiKey: config.resendApiKey, from: config.emailFrom },
      { to: recipient, ...bundle },
      fetchImpl,
    );
    if (
      order.isGift &&
      bundleResult.status === "sent" &&
      order.email &&
      order.email.toLowerCase() !== recipient.toLowerCase()
    ) {
      const receipt = renderBundleEmail({
        items,
        origin,
        amountOre: order.amountOre,
        currency: order.currency,
        buyerName: order.buyerName,
        isGift: true,
        receiptFor: recipient,
        locale: emailLocale,
      });
      await sendEmailViaResend(
        { apiKey: config.resendApiKey, from: config.emailFrom },
        { to: order.email, ...receipt },
        fetchImpl,
      );
    }
    const bundleSentAt = bundleResult.status === "sent" ? now.toISOString() : null;
    await store.updateOrderEmailStatus(order.id, bundleResult.status, bundleResult.error ?? null, bundleSentAt);
    return bundleResult;
  }

  let primaryResult: ResendResult;
  if (order.isGift) {
    const recipient = order.giftRecipientEmail?.trim() || order.email;
    const giftEmail = renderGiftEmail({
      code: order.code,
      caseTitle,
      origin,
      buyerName: order.buyerName,
      giftMessage: order.giftMessage,
      maxPlayers: 4,
      expiresAt,
      locale: emailLocale,
    });
    primaryResult = await sendEmailViaResend(
      { apiKey: config.resendApiKey, from: config.emailFrom },
      { to: recipient, ...giftEmail },
      fetchImpl,
    );

    if (
      primaryResult.status === "sent" &&
      order.email &&
      order.email.toLowerCase() !== recipient.toLowerCase()
    ) {
      const receipt = renderGiftReceiptEmail({
        code: order.code,
        caseTitle,
        recipientEmail: recipient,
        amountOre: order.amountOre,
        buyerName: order.buyerName,
        expiresAt,
        locale: emailLocale,
      });
      // Best-effort kvitto till köparen; misslyckas inte huvudleveransen.
      await sendEmailViaResend(
        { apiKey: config.resendApiKey, from: config.emailFrom },
        { to: order.email, ...receipt },
        fetchImpl,
      );
    }
  } else {
    const purchaseEmail = renderPurchaseEmail({
      code: order.code,
      caseTitle,
      origin,
      amountOre: order.amountOre,
      buyerName: order.buyerName,
      maxPlayers: 4,
      expiresAt,
      locale: emailLocale,
    });
    primaryResult = await sendEmailViaResend(
      { apiKey: config.resendApiKey, from: config.emailFrom },
      { to: order.email, ...purchaseEmail },
      fetchImpl,
    );
  }

  const sentAt = primaryResult.status === "sent" ? now.toISOString() : null;
  await store.updateOrderEmailStatus(
    order.id,
    primaryResult.status,
    primaryResult.error ?? null,
    sentAt,
  );
  return primaryResult;
}


export type BundleSelection =
  | { ok: true; caseIds: string[] }
  | { ok: false; error: string };

/** Strikt servervalidering av paketval: 2 eller 3 olika, publicerade fall. */
export function validateBundleSelection(value: unknown, locale: "sv" | "en" = "sv"): BundleSelection {
  const en = locale === "en";
  if (!Array.isArray(value)) {
    return { ok: false, error: en ? "caseIds must be a list of case IDs." : "caseIds måste vara en lista med fall-id." };
  }
  const ids: string[] = [];
  for (const item of value) {
    if (typeof item !== "string" || !item.trim()) {
      return { ok: false, error: en ? "Each case ID must be text." : "Varje fall-id måste vara text." };
    }
    ids.push(item.trim());
  }
  if (!isBundleSize(ids.length)) {
    return {
      ok: false,
      error: en ? "A bundle contains exactly 2 or 3 cases." : "Ett spelpaket innehåller exakt 2 eller 3 fall.",
    };
  }
  if (new Set(ids).size !== ids.length) {
    return {
      ok: false,
      error: en ? "Choose different cases for the bundle." : "Välj olika fall till spelpaketet.",
    };
  }
  for (const id of ids) {
    const item = getCatalogCase(id);
    if (!item || item.publicationStatus !== "published") {
      return {
        ok: false,
        error: en
          ? "One of the chosen cases is not available for purchase."
          : "Ett av de valda fallen går inte att köpa.",
      };
    }
  }
  return { ok: true, caseIds: ids };
}

/** Alla koder på en betald order (paket: en per fall, annars den enda koden). */
export function orderCodeEntries(order: OrderRecord): OrderCodeEntry[] {
  if (order.codes && order.codes.length > 0) return order.codes;
  return order.code ? [{ caseId: order.caseId, code: order.code }] : [];
}

export async function describeOrderCodes(store: CheckoutStore, order: OrderRecord, locale: "sv" | "en") {
  const out: Array<{ caseId: string; caseTitle: string; code: string; startExpiresAt: string | null }> = [];
  for (const entry of orderCodeEntries(order)) {
    const record = await store.getCodeRecord(entry.code);
    const base = getCatalogCase(entry.caseId);
    let title = base?.title ?? entry.caseId;
    if (locale === "en") {
      try {
        title = getLocalizedCase(entry.caseId, "en").title;
      } catch {
        // behåll svensk titel
      }
    }
    out.push({ caseId: entry.caseId, caseTitle: title, code: entry.code, startExpiresAt: record?.startExpiresAt ?? null });
  }
  return out;
}

export interface CreateCheckoutInput {
  caseId?: string;
  /** Spelpaket: 2 eller 3 olika publicerade fall. Utelämnas för enstaka köp. */
  caseIds?: unknown;
  email?: string;
  buyerName?: string;
  isGift?: boolean;
  recipientEmail?: string;
  giftMessage?: string;
  locale?: "sv" | "en";
  /** Optional explicit currency. Omit for locale default (sv → sek, en → eur). */
  currency?: string | null;
}

export async function handleCreateCheckoutSession(
  store: CheckoutStore,
  body: CreateCheckoutInput | null,
  config: CheckoutEnvConfig,
  origin: string,
  now = new Date(),
  fetchImpl: typeof fetch = fetch,
): Promise<{ status: number; body: Record<string, unknown> }> {
  const requestedLocale = body?.locale === "en" ? "en" : "sv";
  let bundleCaseIds: string[] | null = null;
  if (body?.caseIds !== undefined && body?.caseIds !== null) {
    const selection = validateBundleSelection(body.caseIds, requestedLocale);
    if (!selection.ok) return { status: 400, body: { error: selection.error } };
    bundleCaseIds = selection.caseIds;
  }
  const caseItem = getCatalogCase(bundleCaseIds ? bundleCaseIds[0] : (body?.caseId ?? ""));
  if (!caseItem) {
    return { status: 400, body: { error: "Okänt fall valt." } };
  }
  if (!isValidEmail(body?.email)) {
    return { status: 400, body: { error: "Skriv en giltig e-postadress för kvitto och kod." } };
  }
  const email = body.email.trim().toLowerCase();
  const isGift = Boolean(body?.isGift);
  const buyerName = body?.buyerName?.trim().slice(0, 80) || null;
  let giftRecipientEmail: string | null = null;
  let giftMessage: string | null = null;

  if (isGift) {
    if (!isValidEmail(body?.recipientEmail)) {
      return { status: 400, body: { error: "Skriv mottagarens e-postadress för presentkortet." } };
    }
    giftRecipientEmail = body.recipientEmail.trim().toLowerCase();
    giftMessage = body?.giftMessage?.trim().slice(0, 300) || null;
  }

  const stripeKey = config.stripeSecretKey?.trim();
  if (!stripeKey && !config.allowDemoCheckout) {
    return {
      status: 503,
      body: { error: "Direktköp är inte aktiverat ännu. Återkom snart eller använd en spelkod." },
    };
  }

  const checkoutLocale = body?.locale === "en" ? "en" : "sv";
  let checkoutCurrency: CheckoutCurrency = checkoutLocale === "en" ? "eur" : "sek";
  const requestedCurrency = body?.currency;
  if (requestedCurrency !== undefined && requestedCurrency !== null && requestedCurrency !== "") {
    const normalizedCurrency =
      typeof requestedCurrency === "string" ? requestedCurrency.trim().toLowerCase() : requestedCurrency;
    if (!isCheckoutCurrency(normalizedCurrency)) {
      return {
        status: 400,
        body: {
          error:
            checkoutLocale === "en"
              ? "Unsupported currency. Choose SEK, EUR or USD."
              : "Valutan stöds inte. Välj SEK, EUR eller USD.",
        },
      };
    }
    checkoutCurrency = normalizedCurrency;
  } else if (checkoutLocale === "sv" && caseItem.currency !== "sek") {
    checkoutCurrency = "sek";
  }
  // Paketpriset räknas alltid fram på servern utifrån antal fall och valuta.
  const checkoutAmount = bundleCaseIds
    ? bundleAmount(bundleCaseIds.length as 2 | 3, checkoutCurrency)
    : checkoutCurrency === "sek"
      ? caseItem.priceOre
      : CHECKOUT_AMOUNTS[checkoutCurrency];
  const titleFor = (id: string) => (checkoutLocale === "en" ? getLocalizedCase(id, "en").title : (getCatalogCase(id)?.title ?? id));
  const localizedTitle = titleFor(caseItem.id);
  const bundleTitles = bundleCaseIds ? bundleCaseIds.map(titleFor) : null;

  const orderId = newId("ord");
  const createdAt = now.toISOString();
  const order: OrderRecord = {
    id: orderId,
    stripeSessionId: null,
    caseId: caseItem.id,
    caseIds: bundleCaseIds,
    codes: null,
    email,
    buyerName,
    amountOre: checkoutAmount,
    currency: checkoutCurrency,
    status: "pending",
    code: null,
    isGift,
    giftRecipientEmail,
    giftMessage,
    emailStatus: "pending",
    emailError: null,
    emailSentAt: null,
    createdAt,
    paidAt: null,
  };

  if (stripeKey) {
    await store.createOrder(order);
    try {
      const session = await createStripeCheckoutSession({
        secretKey: stripeKey,
        orderId,
        caseId: caseItem.id,
        caseTitle: localizedTitle,
        bundleTitles,
        bundleCaseIds,
        amountOre: checkoutAmount,
        currency: checkoutCurrency,
        locale: checkoutLocale,
        email,
        buyerName,
        isGift,
        giftRecipientEmail,
        giftMessage,
        origin,
        fetchImpl,
      });
      await store.updateOrderStripeSession(orderId, session.id);
      return {
        status: 200,
        body: { url: session.url, sessionId: session.id, orderId },
      };
    } catch (err) {
      return {
        status: 502,
        body: { error: err instanceof Error ? err.message : "Kunde inte starta Stripe Checkout." },
      };
    }
  }

  // Lokal simulering ENDAST när ALLOW_DEMO_CHECKOUT === "true"
  const demoSessionId = newId("cs_demo");
  order.stripeSessionId = demoSessionId;
  await store.createOrder(order);
  const completed = await store.markOrderPaidWithCode({
    orderId,
    caseId: caseItem.id,
    source: isGift ? "gift" : "stripe",
    maxPlayers: 4,
    note: isGift ? `Presentkort (demo) till ${giftRecipientEmail}` : `Demoköp (${email})`,
    paidAt: createdAt,
  });
  await dispatchOrderEmails(store, completed.order, config, origin, now, fetchImpl);
  return {
    status: 200,
    body: {
      url: `${origin}/tack?session_id=${encodeURIComponent(demoSessionId)}`,
      sessionId: demoSessionId,
      orderId,
      demo: true,
    },
  };
}

interface StripeWebhookEvent {
  id?: string;
  type?: string;
  data?: {
    object?: {
      id?: string;
      client_reference_id?: string | null;
      customer_email?: string | null;
      customer_details?: { email?: string | null; name?: string | null } | null;
      amount_total?: number | null;
      currency?: string | null;
      payment_status?: string | null;
      metadata?: Record<string, string> | null;
    };
  };
}

export async function handleStripeWebhook(
  store: CheckoutStore,
  rawBody: string,
  signatureHeader: string | null,
  config: CheckoutEnvConfig,
  origin: string,
  now = new Date(),
  fetchImpl: typeof fetch = fetch,
): Promise<{ status: number; body: Record<string, unknown> }> {
  const webhookSecret = config.stripeWebhookSecret?.trim();
  if (!webhookSecret) {
    return { status: 503, body: { error: "STRIPE_WEBHOOK_SECRET saknas." } };
  }

  const verified = await verifyStripeSignature(rawBody, signatureHeader, webhookSecret, now.getTime());
  if (!verified.ok) {
    return { status: 400, body: { error: verified.error ?? "Ogiltig webhook-signatur." } };
  }

  let event: StripeWebhookEvent;
  try {
    event = JSON.parse(rawBody) as StripeWebhookEvent;
  } catch {
    return { status: 400, body: { error: "Ogiltig JSON i webhook." } };
  }

  if (event.type !== "checkout.session.completed") {
    return { status: 200, body: { received: true, ignored: true, type: event.type ?? null } };
  }

  const session = event.data?.object;
  const sessionId = session?.id?.trim();
  if (!sessionId) {
    return { status: 400, body: { error: "Stripe-session saknar id." } };
  }

  const meta = session?.metadata ?? {};
  let existing = await store.getOrderByStripeSessionId(sessionId);
  if (!existing && meta.order_id) {
    existing = await store.getOrderById(meta.order_id);
    if (existing && !existing.stripeSessionId) {
      await store.updateOrderStripeSession(existing.id, sessionId);
      existing = { ...existing, stripeSessionId: sessionId };
    }
  }

  if (!existing) {
    const published = listPublishedCatalog();
    const fallbackItem = published[0];
    const caseItem = getCatalogCase(meta.case_id ?? "") ?? fallbackItem;
    if (!caseItem) {
      return { status: 400, body: { error: "Inget publicerat fall finns i katalogen." } };
    }
    const email = (
      session?.customer_details?.email ||
      session?.customer_email ||
      "okand@veckansfall.se"
    )
      .trim()
      .toLowerCase();
    const isGift = meta.is_gift === "1" || meta.is_gift === "true";
    const metaBundle = typeof meta.case_ids === "string" ? validateBundleSelection(meta.case_ids.split(",")) : null;
    const created: OrderRecord = {
      id: meta.order_id || newId("ord"),
      stripeSessionId: sessionId,
      caseId: metaBundle?.ok ? metaBundle.caseIds[0] : caseItem.id,
      caseIds: metaBundle?.ok ? metaBundle.caseIds : null,
      email,
      buyerName: meta.buyer_name || session?.customer_details?.name || null,
      amountOre: typeof session?.amount_total === "number" ? session.amount_total : caseItem.priceOre,
      currency: (session?.currency || caseItem.currency).toLowerCase(),
      status: "pending",
      code: null,
      isGift,
      giftRecipientEmail: isGift ? meta.gift_recipient_email || email : null,
      giftMessage: isGift ? meta.gift_message || null : null,
      emailStatus: "pending",
      emailError: null,
      emailSentAt: null,
      createdAt: now.toISOString(),
      paidAt: null,
    };
    await store.createOrder(created);
    existing = created;
  }

  if (existing.status === "paid" && existing.code) {
    return {
      status: 200,
      body: { received: true, duplicate: true, orderId: existing.id, code: existing.code },
    };
  }

  const paidAt = now.toISOString();
  const note = existing.isGift
    ? `Presentkort till ${existing.giftRecipientEmail ?? existing.email}`
    : `Stripe-köp (${existing.email})`;

  const result = await store.markOrderPaidWithCode({
    orderId: existing.id,
    caseId: existing.caseId,
    source: existing.isGift ? "gift" : "stripe",
    maxPlayers: 4,
    note,
    paidAt,
  });

  if (result.alreadyPaid) {
    return {
      status: 200,
      body: { received: true, duplicate: true, orderId: result.order.id, code: result.order.code },
    };
  }

  const emailResult = await dispatchOrderEmails(
    store,
    result.order,
    config,
    origin,
    now,
    fetchImpl,
  );

  return {
    status: 200,
    body: {
      received: true,
      duplicate: false,
      orderId: result.order.id,
      code: result.order.code,
      emailStatus: emailResult.status,
    },
  };
}

export async function handleCheckoutStatus(
  store: CheckoutStore,
  sessionId: string | null,
): Promise<{ status: number; body: Record<string, unknown> }> {
  const clean = sessionId?.trim();
  if (!clean) {
    return { status: 400, body: { error: "session_id saknas." } };
  }
  const order = await store.getOrderByStripeSessionId(clean);
  if (!order) {
    return { status: 404, body: { error: "Hittade ingen beställning för den sessionen." } };
  }
  const caseItem = getCatalogCase(order.caseId);
  let expiresAt: string | null = null;
  if (order.status === "paid" && order.code) {
    const record = await store.getCodeRecord(order.code);
    expiresAt = record?.startExpiresAt ?? null;
  }
  const codes =
    order.status === "paid"
      ? await describeOrderCodes(store, order, order.currency.toLowerCase() === "sek" ? "sv" : "en")
      : [];
  const caseIds = order.caseIds && order.caseIds.length > 0 ? order.caseIds : [order.caseId];
  return {
    status: 200,
    body: {
      expiresAt,
      status: order.status,
      caseId: order.caseId,
      caseTitle: caseItem?.title ?? order.caseId,
      amountOre: order.amountOre,
      currency: order.currency,
      isGift: order.isGift,
      code: order.status === "paid" ? order.code : null,
      caseIds,
      codes,
      isBundle: caseIds.length > 1,
      emailStatus: order.emailStatus,
      paidAt: order.paidAt,
      buyerName: order.status === "paid" && order.isGift ? order.buyerName : null,
      giftMessage: order.status === "paid" && order.isGift ? order.giftMessage : null,
    },
  };
}
