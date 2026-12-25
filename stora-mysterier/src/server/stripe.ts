const encoder = new TextEncoder();

export const DEFAULT_STRIPE_TOLERANCE_SECONDS = 300; // 5 minuter

function bytesToHex(bytes: Uint8Array): string {
  let out = "";
  for (const byte of bytes) out += byte.toString(16).padStart(2, "0");
  return out;
}

export function timingSafeEqualText(a: string, b: string): boolean {
  const aBytes = encoder.encode(a);
  const bBytes = encoder.encode(b);
  const maxLen = Math.max(aBytes.length, bBytes.length);
  let diff = aBytes.length ^ bBytes.length;
  for (let i = 0; i < maxLen; i += 1) {
    diff |= (aBytes[i] ?? 0) ^ (bBytes[i] ?? 0);
  }
  return diff === 0;
}

export async function hmacSha256Hex(secret: string, message: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(message));
  return bytesToHex(new Uint8Array(sig));
}

export async function signStripePayload(
  payload: string,
  secret: string,
  timestampSeconds = Math.floor(Date.now() / 1000),
): Promise<string> {
  const signature = await hmacSha256Hex(secret, `${timestampSeconds}.${payload}`);
  return `t=${timestampSeconds},v1=${signature}`;
}

export interface StripeVerifyResult {
  ok: boolean;
  error?: string;
  timestamp?: number;
}

export async function verifyStripeSignature(
  payload: string,
  signatureHeader: string | null,
  secret: string,
  nowMs = Date.now(),
  toleranceSeconds = DEFAULT_STRIPE_TOLERANCE_SECONDS,
): Promise<StripeVerifyResult> {
  if (!secret || !secret.trim()) {
    return { ok: false, error: "Webhook-hemlighet saknas." };
  }
  if (!signatureHeader || !signatureHeader.trim()) {
    return { ok: false, error: "Stripe-Signature-huvud saknas." };
  }

  let timestamp: number | null = null;
  const signatures: string[] = [];

  for (const part of signatureHeader.split(",")) {
    const trimmed = part.trim();
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim();
    const value = trimmed.slice(eq + 1).trim();
    if (key === "t") {
      const parsed = Number(value);
      if (Number.isFinite(parsed) && Number.isInteger(parsed) && parsed > 0) {
        timestamp = parsed;
      }
    } else if (key === "v1" && value) {
      signatures.push(value.toLowerCase());
    }
  }

  if (timestamp === null || signatures.length === 0) {
    return { ok: false, error: "Ogiltigt format på Stripe-Signature." };
  }

  const nowSeconds = Math.floor(nowMs / 1000);
  if (Math.abs(nowSeconds - timestamp) > toleranceSeconds) {
    return { ok: false, error: "Webhook-tidsstämpeln ligger utanför toleransen på 5 minuter." };
  }

  const expected = await hmacSha256Hex(secret, `${timestamp}.${payload}`);
  const matched = signatures.some((candidate) => timingSafeEqualText(candidate, expected));
  if (!matched) {
    return { ok: false, error: "Stripe-signaturen stämmer inte." };
  }

  return { ok: true, timestamp };
}

export interface CreateStripeSessionInput {
  secretKey: string;
  orderId: string;
  caseId: string;
  caseTitle: string;
  amountOre: number;
  currency: string;
  email: string;
  buyerName?: string | null;
  isGift: boolean;
  giftRecipientEmail?: string | null;
  giftMessage?: string | null;
  origin: string;
  locale?: "sv" | "en";
  /** Spelpaket: alla falltitlar i paketet (2 eller 3). Utelämnas för enstaka köp. */
  bundleTitles?: string[] | null;
  bundleCaseIds?: string[] | null;
  fetchImpl?: typeof fetch;
}

export interface StripeSessionResponse {
  id: string;
  url: string;
}

export async function createStripeCheckoutSession(
  input: CreateStripeSessionInput,
): Promise<StripeSessionResponse> {
  const fetchFn = input.fetchImpl ?? fetch;
  const params = new URLSearchParams();
  params.set("mode", "payment");
  // Rabattkoder: visar rutan "Lägg till kampanjkod" i Stripe Checkout. Koderna skapas och styrs i Stripe Dashboard.
  params.set("allow_promotion_codes", "true");
  params.set("customer_email", input.email);
  params.set("client_reference_id", input.orderId);
  params.set("success_url", `${input.origin}/tack?session_id={CHECKOUT_SESSION_ID}`);
  params.set("cancel_url", `${input.origin}/?kop=avbrutet`);
  const stripeLocale = input.locale === "en" ? "en" : "sv";
  params.set("locale", stripeLocale);
  params.set("line_items[0][quantity]", "1");
  params.set("line_items[0][price_data][currency]", input.currency.toLowerCase());
  params.set("line_items[0][price_data][unit_amount]", String(input.amountOre));
  const bundleTitles = input.bundleTitles && input.bundleTitles.length > 1 ? input.bundleTitles : null;
  const bundleName = bundleTitles
    ? stripeLocale === "en"
      ? `Case bundle (${bundleTitles.length} cases): ${bundleTitles.join(" + ")}`
      : `Spelpaket ${bundleTitles.length} fall: ${bundleTitles.join(" + ")}`
    : null;
  params.set(
    "line_items[0][price_data][product_data][name]",
    bundleName
      ? input.isGift
        ? (stripeLocale === "en" ? "Gift Card: " : "Presentkort: ") + bundleName
        : bundleName
      : input.isGift
      ? stripeLocale === "en"
        ? `Gift Card: ${input.caseTitle}`
        : `Presentkort: ${input.caseTitle}`
      : input.caseTitle,
  );
  params.set(
    "line_items[0][price_data][product_data][description]",
    stripeLocale === "en"
      ? "Game code for 1–4 phones + optional TV board. Valid for 90 days to start playing; once started, the game stays active for 7 days."
      : "Spelkod för 1–4 mobiler + valfri TV-tavla. Giltig i 90 dagar för spelstart; efter start är spelet aktivt i 7 dagar.",
  );
  if (bundleTitles) {
    params.set(
      "line_items[0][price_data][product_data][description]",
      stripeLocale === "en"
        ? `${bundleTitles.length} separate game codes, one per case, for 1–4 phones + optional TV board. Each code is valid for 90 days to start playing; once started, the game stays active for 7 days.`
        : `${bundleTitles.length} separata spelkoder, en per fall, för 1–4 mobiler + valfri TV-tavla. Varje kod är giltig i 90 dagar för spelstart; efter start är spelet aktivt i 7 dagar.`,
    );
  }
  params.set("metadata[order_id]", input.orderId);
  params.set("metadata[case_id]", input.caseId);
  if (input.bundleCaseIds && input.bundleCaseIds.length > 1) {
    params.set("metadata[case_ids]", input.bundleCaseIds.join(",").slice(0, 480));
  }
  params.set("metadata[is_gift]", input.isGift ? "1" : "0");
  if (input.buyerName) params.set("metadata[buyer_name]", input.buyerName.slice(0, 120));
  if (input.giftRecipientEmail) {
    params.set("metadata[gift_recipient_email]", input.giftRecipientEmail.slice(0, 160));
  }
  if (input.giftMessage) {
    params.set("metadata[gift_message]", input.giftMessage.slice(0, 300));
  }

  const response = await fetchFn("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${input.secretKey}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: params.toString(),
  });

  const payload = (await response.json().catch(() => null)) as
    | { id?: string; url?: string; error?: { message?: string } }
    | null;

  if (!response.ok || !payload?.id || !payload?.url) {
    const detail = payload?.error?.message || `HTTP ${response.status}`;
    throw new Error(`Kunde inte skapa betalsession hos Stripe (${detail}).`);
  }

  return { id: payload.id, url: payload.url };
}
