import { formatSek } from "../cases/catalog";
import { validityLine, type EmailLocale } from "../lib/validity-text";

export const DEFAULT_EMAIL_FROM = "Veckans Fall <info@veckansfall.se>";

export interface RenderedEmail {
  subject: string;
  html: string;
  text: string;
}

export interface PurchaseEmailInput {
  code: string;
  caseTitle: string;
  origin: string;
  amountOre?: number;
  buyerName?: string | null;
  maxPlayers?: number;
  expiresAt?: string | null;
  locale?: EmailLocale;
}

export interface GiftEmailInput {
  code: string;
  caseTitle: string;
  origin: string;
  buyerName?: string | null;
  giftMessage?: string | null;
  maxPlayers?: number;
  expiresAt?: string | null;
  locale?: EmailLocale;
}

export interface GiftReceiptEmailInput {
  code: string;
  caseTitle: string;
  recipientEmail: string;
  amountOre: number;
  buyerName?: string | null;
  expiresAt?: string | null;
  locale?: EmailLocale;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function playLink(origin: string, code: string): string {
  const base = origin.replace(/\/+$/, "");
  return `${base}/?kod=${encodeURIComponent(code)}`;
}

function wrapLayout(kicker: string, title: string, bodyHtml: string): string {
  return `<!doctype html>
<html lang="sv">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:24px 12px;background:#0e151c;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#1a1612;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;margin:0 auto;background:#f3e6c8;border:1px solid #b5924f;border-radius:14px;overflow:hidden;">
    <tr>
      <td style="background:#141c24;padding:20px 26px;border-bottom:3px solid #d4ae62;">
        <p style="margin:0 0 4px;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:#d4ae62;font-weight:700;">${escapeHtml(kicker)}</p>
        <h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:24px;line-height:1.2;color:#f6efe2;font-weight:600;">${escapeHtml(title)}</h1>
      </td>
    </tr>
    <tr>
      <td style="padding:24px 26px;font-size:16px;line-height:1.55;color:#1a1612;">
        ${bodyHtml}
      </td>
    </tr>
    <tr>
      <td style="padding:16px 26px 22px;border-top:1px solid rgba(90,68,32,0.2);font-size:13px;color:#5a4a33;">
        Veckans Fall – Stora Mysterier · Frågor? Svara på det här mejlet eller skriv till info@veckansfall.se.
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function renderPurchaseEmail(input: PurchaseEmailInput): RenderedEmail {
  const validity = validityLine(input.expiresAt, input.locale ?? "sv");
  const validityHtml = validity
    ? `<p style="margin:10px 0 0;font-size:13px;color:#5a4a33;font-weight:600;">${escapeHtml(validity)}</p>`
    : "";
  const link = playLink(input.origin, input.code);
  const maxPlayers = input.maxPlayers ?? 4;
  const greeting = input.buyerName ? `Hej ${input.buyerName}!` : "Hej!";
  const priceLine = input.amountOre ? ` (${formatSek(input.amountOre)}, engångsköp)` : "";

  const subject = `Din spelkod till ${input.caseTitle}: ${input.code}`;

  const bodyHtml = `
    <p style="margin:0 0 14px;">${escapeHtml(greeting)} Tack för ditt köp av <strong>${escapeHtml(input.caseTitle)}</strong>${escapeHtml(priceLine)}.</p>
    <div style="margin:18px 0;padding:18px;background:#fff8ea;border:2px dashed #a67c32;border-radius:12px;text-align:center;">
      <p style="margin:0 0 6px;font-size:12px;letter-spacing:0.1em;text-transform:uppercase;color:#8a6423;font-weight:700;">Din spelkod</p>
      <p style="margin:0;font-family:'Courier New',monospace;font-size:26px;letter-spacing:0.08em;font-weight:700;color:#1a1612;">${escapeHtml(input.code)}</p>
      <p style="margin:8px 0 0;font-size:13px;color:#5a4a33;">Gäller för 1–${maxPlayers} mobiler + valfri TV · aktiv i 7 dagar från start</p>
      ${validityHtml}
    </div>
    <p style="margin:0 0 18px;text-align:center;">
      <a href="${escapeHtml(link)}" style="display:inline-block;background:#d4ae62;color:#1a1612;text-decoration:none;font-weight:700;padding:12px 22px;border-radius:10px;">Öppna spelet med koden ifylld</a>
    </p>
    <h2 style="margin:20px 0 8px;font-family:Georgia,'Times New Roman',serif;font-size:18px;color:#1a1612;">Så kommer ni igång på 3 steg</h2>
    <ol style="margin:0 0 14px;padding-left:20px;">
      <li style="margin-bottom:6px;">Öppna <strong>${escapeHtml(input.origin.replace(/^https?:\/\//, ""))}</strong> på 1–${maxPlayers} mobiler och skriv in koden <strong>${escapeHtml(input.code)}</strong>.</li>
      <li style="margin-bottom:6px;">Vill ni ha stor utredningstavla? Öppna <strong>/tv</strong> på en TV eller dator och koppla ihop med TV-koden.</li>
      <li>När alla är inne i väntrummet trycker utredningsledaren på <em>Starta utredningen</em>.</li>
    </ol>
    <p style="margin:14px 0 0;font-size:14px;color:#5a4a33;">Direktlänk: <a href="${escapeHtml(link)}" style="color:#8a6423;">${escapeHtml(link)}</a></p>
  `;

  const text = [
    `${greeting} Tack för ditt köp av ${input.caseTitle}${priceLine}.`,
    "",
    `DIN SPELKOD: ${input.code}`,
    `Gäller för 1–${maxPlayers} mobiler + valfri TV, aktiv i 7 dagar från start.`,
    ...(validity ? [validity] : []),
    "",
    `Öppna spelet direkt med koden ifylld:`,
    link,
    "",
    "Så kommer ni igång:",
    `1. Öppna ${input.origin} på 1–${maxPlayers} mobiler och skriv in koden ${input.code}.`,
    `2. Vill ni ha en stor utredningstavla? Öppna ${input.origin}/tv på TV eller dator.`,
    "3. Starta utredningen när alla är inne i väntrummet.",
    "",
    "Lycka till med utredningen!",
    "Veckans Fall – Stora Mysterier",
  ].join("\n");

  return {
    subject,
    html: wrapLayout("Veckans Fall · Stora Mysterier", "Din aktmapp är klar", bodyHtml),
    text,
  };
}

export function renderGiftEmail(input: GiftEmailInput): RenderedEmail {
  const validity = validityLine(input.expiresAt, input.locale ?? "sv");
  const validityHtml = validity
    ? `<p style="margin:10px 0 0;font-size:13px;color:#5a4a33;font-weight:600;">${escapeHtml(validity)}</p>`
    : "";
  const link = playLink(input.origin, input.code);
  const maxPlayers = input.maxPlayers ?? 4;
  const senderLabel = input.buyerName?.trim() || "någon som gillar kluriga deckarmysterier";
  const subject = `Presentkort: ${input.caseTitle} (Stora Mysterier)`;

  const messageBlock = input.giftMessage?.trim()
    ? `<blockquote style="margin:16px 0;padding:14px 16px;background:#fff8ea;border-left:4px solid #a67c32;border-radius:8px;font-style:italic;color:#2b2319;">“${escapeHtml(input.giftMessage.trim())}”</blockquote>`
    : "";

  const bodyHtml = `
    <p style="margin:0 0 12px;">Du har fått ett presentkort på deckarmysteriet <strong>${escapeHtml(input.caseTitle)}</strong> från <strong>${escapeHtml(senderLabel)}</strong>!</p>
    ${messageBlock}
    <div style="margin:18px 0;padding:18px;background:#fff8ea;border:2px dashed #a67c32;border-radius:12px;text-align:center;">
      <p style="margin:0 0 6px;font-size:12px;letter-spacing:0.1em;text-transform:uppercase;color:#8a6423;font-weight:700;">Presentkort · Spelkod</p>
      <p style="margin:0;font-family:'Courier New',monospace;font-size:26px;letter-spacing:0.08em;font-weight:700;color:#1a1612;">${escapeHtml(input.code)}</p>
      <p style="margin:8px 0 0;font-size:13px;color:#5a4a33;">1–${maxPlayers} mobiler + valfri TV · aktiv i 7 dagar när ni startar</p>
      ${validityHtml}
    </div>
    <p style="margin:0 0 18px;text-align:center;">
      <a href="${escapeHtml(link)}" style="display:inline-block;background:#d4ae62;color:#1a1612;text-decoration:none;font-weight:700;padding:12px 22px;border-radius:10px;">Lös in presentkortet &amp; starta</a>
    </p>
    <p style="margin:0;font-size:14px;color:#3d3428;">Samla 1–${maxPlayers} mobiler (och gärna en TV på <strong>/tv</strong> som utredningstavla), skriv in koden ovan och sätt igång när det passar er.</p>
  `;

  const textLines = [
    `Du har fått ett presentkort på ${input.caseTitle} från ${senderLabel}!`,
  ];
  if (input.giftMessage?.trim()) {
    textLines.push("", `Hälsning: "${input.giftMessage.trim()}"`);
  }
  textLines.push(
    "",
    `PRESENTKORT · SPELKOD: ${input.code}`,
    `Gäller för 1–${maxPlayers} mobiler + valfri TV, aktiv i 7 dagar när ni startar.`,
    ...(validity ? [validity] : []),
    "",
    "Starta mysteriet direkt med koden ifylld:",
    link,
    "",
    "Veckans Fall – Stora Mysterier",
  );

  return {
    subject,
    html: wrapLayout("Presentkort · Veckans Fall", "Ett deckarmysterium till dig", bodyHtml),
    text: textLines.join("\n"),
  };
}

export function renderGiftReceiptEmail(input: GiftReceiptEmailInput): RenderedEmail {
  const validity = validityLine(input.expiresAt, input.locale ?? "sv");
  const greeting = input.buyerName ? `Hej ${input.buyerName}!` : "Hej!";
  const subject = `Kvitto på ditt presentkort: ${input.caseTitle}`;

  const bodyHtml = `
    <p style="margin:0 0 12px;">${escapeHtml(greeting)} Ditt presentkort på <strong>${escapeHtml(input.caseTitle)}</strong> (${escapeHtml(formatSek(input.amountOre))}) är nu skapat och skickat till <strong>${escapeHtml(input.recipientEmail)}</strong>.</p>
    <p style="margin:0 0 12px;">För säkerhets skull sparar vi även presentkortets spelkod här i ditt kvitto:</p>
    <div style="margin:14px 0;padding:14px;background:#fff8ea;border:1px dashed #a67c32;border-radius:10px;text-align:center;">
      <p style="margin:0;font-family:'Courier New',monospace;font-size:20px;font-weight:700;color:#1a1612;">${escapeHtml(input.code)}</p>
      ${validity ? `<p style="margin:8px 0 0;font-size:13px;color:#5a4a33;font-weight:600;">${escapeHtml(validity)}</p>` : ""}
    </div>
    <p style="margin:0;font-size:14px;color:#5a4a33;">Tack för att du ger bort ett mysterium!</p>
  `;

  const text = [
    `${greeting} Ditt presentkort på ${input.caseTitle} (${formatSek(input.amountOre)}) är skapat och skickat till ${input.recipientEmail}.`,
    "",
    `Spelkod (kopia till dig): ${input.code}`,
    ...(validity ? [validity] : []),
    "",
    "Tack för ditt köp!",
    "Veckans Fall – Stora Mysterier",
  ].join("\n");

  return {
    subject,
    html: wrapLayout("Kvitto · Veckans Fall", "Ditt presentkort är levererat", bodyHtml),
    text,
  };
}

export interface ResendResult {
  status: "sent" | "skipped" | "error";
  id?: string;
  error?: string;
}

export async function sendEmailViaResend(
  config: { apiKey?: string; from?: string },
  message: { to: string; subject: string; html: string; text: string },
  fetchImpl: typeof fetch = fetch,
): Promise<ResendResult> {
  const apiKey = config.apiKey?.trim();
  if (!apiKey) {
    return { status: "skipped" };
  }

  const from = config.from?.trim() || DEFAULT_EMAIL_FROM;
  try {
    const response = await fetchImpl("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [message.to],
        subject: message.subject,
        html: message.html,
        text: message.text,
      }),
    });

    const data = (await response.json().catch(() => null)) as
      | { id?: string; message?: string; error?: { message?: string } }
      | null;

    if (!response.ok) {
      const errMsg = data?.message || data?.error?.message || `HTTP ${response.status}`;
      return { status: "error", error: errMsg };
    }

    return { status: "sent", id: data?.id };
  } catch (err) {
    return {
      status: "error",
      error: err instanceof Error ? err.message : "Nätverksfel mot Resend.",
    };
  }
}

export interface BundleEmailItem {
  caseTitle: string;
  code: string;
  startExpiresAt?: string | null;
}

export interface BundleEmailInput {
  items: BundleEmailItem[];
  origin: string;
  amountOre?: number;
  currency?: string;
  buyerName?: string | null;
  isGift?: boolean;
  giftMessage?: string | null;
  /** Satt när mejlet är köparens kvitto på ett presentkortspaket som skickats till mottagaren. */
  receiptFor?: string | null;
  locale?: EmailLocale;
}

function formatBundleAmount(amountOre: number, currency?: string): string {
  const cur = (currency ?? "sek").toLowerCase();
  const whole = amountOre % 100 === 0;
  const value = (amountOre / 100).toFixed(whole ? 0 : 2);
  if (cur === "usd") return "$" + value;
  if (cur === "eur") return "€" + value;
  return formatSek(amountOre);
}

/** Ett mejl för ett spelpaket: varje fall med egen spelkod, eget utgångsdatum och egen spellänk. */
export function renderBundleEmail(input: BundleEmailInput): RenderedEmail {
  const en = input.locale === "en";
  const count = input.items.length;
  const greeting = input.buyerName ? (en ? `Hello ${input.buyerName}!` : `Hej ${input.buyerName}!`) : en ? "Hello!" : "Hej!";
  const price = input.amountOre ? ` (${formatBundleAmount(input.amountOre, input.currency)})` : "";
  const titles = input.items.map((i) => i.caseTitle).join(" + ");

  let intro: string;
  let subject: string;
  if (input.receiptFor) {
    intro = en
      ? `${greeting} Your gift card bundle with ${count} cases${price} has been created and sent to ${input.receiptFor}. Here is a copy of the game codes:`
      : `${greeting} Ditt presentkortspaket med ${count} fall${price} är skapat och skickat till ${input.receiptFor}. Här är en kopia av spelkoderna:`;
    subject = en ? `Receipt: gift card bundle with ${count} cases` : `Kvitto på ditt presentkortspaket med ${count} fall`;
  } else if (input.isGift) {
    const sender = input.buyerName?.trim() || (en ? "someone who loves clever mysteries" : "någon som gillar kluriga deckarmysterier");
    intro = en
      ? `You have received a gift card for ${count} mystery cases (${titles}) from ${sender}!`
      : `Du har fått ett presentkort på ${count} deckarmysterier (${titles}) från ${sender}!`;
    subject = en ? `Gift card: ${count} mystery cases (Stora Mysterier)` : `Presentkort: spelpaket med ${count} fall (Stora Mysterier)`;
  } else {
    intro = en
      ? `${greeting} Thank you for buying a bundle of ${count} cases${price}. You get one separate game code per case.`
      : `${greeting} Tack för ditt köp av ett spelpaket med ${count} fall${price}. Du får en egen spelkod per fall.`;
    subject = en ? `Your ${count} game codes – case bundle` : `Dina ${count} spelkoder till spelpaketet`;
  }

  const messageBlock =
    input.isGift && !input.receiptFor && input.giftMessage?.trim()
      ? `<blockquote style="margin:16px 0;padding:14px 16px;background:#fff8ea;border-left:4px solid #a67c32;border-radius:8px;font-style:italic;color:#2b2319;">“${escapeHtml(input.giftMessage.trim())}”</blockquote>`
      : "";

  const blocks = input.items
    .map((item) => {
      const validity = validityLine(item.startExpiresAt, input.locale ?? "sv");
      const link = playLink(input.origin, item.code);
      return `
    <div style="margin:16px 0;padding:16px;background:#fff8ea;border:2px dashed #a67c32;border-radius:12px;text-align:center;">
      <p style="margin:0 0 6px;font-size:14px;font-weight:700;color:#1a1612;">${escapeHtml(item.caseTitle)}</p>
      <p style="margin:0 0 4px;font-size:12px;letter-spacing:0.1em;text-transform:uppercase;color:#8a6423;font-weight:700;">${en ? "Game code" : "Spelkod"}</p>
      <p style="margin:0;font-family:'Courier New',monospace;font-size:24px;letter-spacing:0.08em;font-weight:700;color:#1a1612;">${escapeHtml(item.code)}</p>
      ${validity ? `<p style="margin:8px 0 0;font-size:13px;color:#5a4a33;font-weight:600;">${escapeHtml(validity)}</p>` : ""}
      <p style="margin:10px 0 0;"><a href="${escapeHtml(link)}" style="color:#8a6423;font-weight:700;">${en ? "Open the game with this code" : "Öppna spelet med koden ifylld"}</a></p>
    </div>`;
    })
    .join("");

  const note = en
    ? "Each code works for 1–4 phones + optional TV and stays active for 7 days from start. Each code unlocks its own case."
    : "Varje kod gäller för 1–4 mobiler + valfri TV och är aktiv i 7 dagar från start. Varje kod öppnar sitt eget fall.";

  const bodyHtml = `
    <p style="margin:0 0 12px;">${escapeHtml(intro)}</p>
    ${messageBlock}
    ${blocks}
    <p style="margin:14px 0 0;font-size:14px;color:#3d3428;">${escapeHtml(note)}</p>
  `;

  const textLines = [intro];
  if (input.isGift && !input.receiptFor && input.giftMessage?.trim()) {
    textLines.push("", (en ? "Greeting: " : "Hälsning: ") + `"${input.giftMessage.trim()}"`);
  }
  for (const item of input.items) {
    const validity = validityLine(item.startExpiresAt, input.locale ?? "sv");
    textLines.push("", `${item.caseTitle}`, `${en ? "GAME CODE" : "SPELKOD"}: ${item.code}`);
    if (validity) textLines.push(validity);
    textLines.push(`${en ? "Open the game" : "Öppna spelet"}: ${playLink(input.origin, item.code)}`);
  }
  textLines.push("", note, "", "Veckans Fall – Stora Mysterier");

  return {
    subject,
    html: wrapLayout(
      input.isGift ? "Presentkort · Veckans Fall" : "Veckans Fall · Stora Mysterier",
      input.receiptFor ? (en ? "Your gift card is delivered" : "Ditt presentkort är levererat") : en ? "Your case bundle is ready" : "Ditt spelpaket är klart",
      bodyHtml,
    ),
    text: textLines.join("\n"),
  };
}
