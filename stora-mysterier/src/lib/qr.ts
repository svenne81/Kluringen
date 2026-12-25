// Ren, lokal QR-generator för utskrivbara presentkort.
// Bygger QR-matrisen med "qrcode" (QRCode.create, felkorrigering M) helt offline
// och ritar den som ren SVG – inga canvas- eller nätverksanrop.

import QRCode from "qrcode";

export const QR_QUIET_ZONE = 4;
export const QR_DARK = "#161311";
export const QR_LIGHT = "#fffdf7";

/** Standardadress för spelarlänkar. Lokala adresser behåller sin egen origin. */
export const PUBLIC_PLAY_ORIGIN = "https://spela.veckansfall.se";
export const PUBLIC_PLAY_HOST_LABEL = "spela.veckansfall.se";

export const GIFT_CODE_MAX = 32;
export const GIFT_NAME_MAX = 60;
export const GIFT_GREETING_MAX = 220;
export const GIFT_CASE_ID_MAX = 64;

export interface QrMatrix {
  /** Sidlängd i moduler inklusive quiet zone på båda sidor. */
  size: number;
  /** Antal datamoduler per sida (utan quiet zone). */
  moduleCount: number;
  quietZone: number;
  /** Radvis, true = mörk modul. Längd = size * size. */
  cells: boolean[];
}

/** Bygger en kvadratisk QR-matris (med quiet zone) för valfri text. */
export function qrSvgMarkup(text: string, quietZone: number = QR_QUIET_ZONE): QrMatrix {
  const value = typeof text === "string" && text.length > 0 ? text : " ";
  const qr = QRCode.create(value, { errorCorrectionLevel: "M" });
  const moduleCount = qr.modules.size;
  const qz = Math.max(0, Math.floor(quietZone));
  const size = moduleCount + qz * 2;
  const cells: boolean[] = new Array<boolean>(size * size).fill(false);
  for (let y = 0; y < moduleCount; y++) {
    for (let x = 0; x < moduleCount; x++) {
      if (qr.modules.get(x, y)) {
        cells[(y + qz) * size + (x + qz)] = true;
      }
    }
  }
  return { size, moduleCount, quietZone: qz, cells };
}

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Serialiserar matrisen till en fristående <svg>-sträng (t.ex. för tester). */
export function qrSvgString(text: string, pixelSize = 148, label = "QR-kod"): string {
  const { size, cells } = qrSvgMarkup(text);
  let path = "";
  for (let i = 0; i < cells.length; i++) {
    if (!cells[i]) continue;
    const x = i % size;
    const y = Math.floor(i / size);
    path += `M${x} ${y}h1v1h-1z`;
  }
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${pixelSize}" height="${pixelSize}" ` +
    `shape-rendering="crispEdges" role="img" aria-label="${escapeAttr(label)}">` +
    `<rect width="${size}" height="${size}" fill="${QR_LIGHT}"/>` +
    `<path d="${path}" fill="${QR_DARK}"/></svg>`
  );
}

function stripControlChars(value: string): string {
  let out = "";
  for (const ch of value) {
    const code = ch.codePointAt(0) ?? 0;
    out += code < 32 || code === 127 ? " " : ch;
  }
  return out;
}

/** Sanerar fritext (namn, hälsning): tar bort styrtecken, normaliserar blanksteg och kapar längden. */
export function sanitizeGiftText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return stripControlChars(value.normalize("NFC")).replace(/\s+/g, " ").trim().slice(0, maxLength).trim();
}

/** Sanerar en spelkod: versaler, endast A–Z, 0–9 och bindestreck. */
export function sanitizeGiftCode(value: unknown): string {
  if (typeof value !== "string") return "";
  return stripControlChars(value)
    .toUpperCase()
    .replace(/\s+/g, "")
    .replace(/[^A-Z0-9-]/g, "")
    .slice(0, GIFT_CODE_MAX);
}

/** Sanerar ett fall-id: gemener, endast a–z, 0–9 och bindestreck. */
export function sanitizeCaseId(value: unknown): string {
  if (typeof value !== "string") return "";
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "")
    .slice(0, GIFT_CASE_ID_MAX);
}

function isLocalHost(hostname: string): boolean {
  return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "[::1]" || hostname === "::1";
}

/**
 * Väljer origin för länkar: aktuell lokal origin vid localhost-test,
 * annars alltid https://spela.veckansfall.se.
 */
export function resolvePlayOrigin(origin?: string | null): string {
  const candidate = origin ?? (typeof window !== "undefined" ? window.location.origin : null);
  if (candidate) {
    try {
      const u = new URL(candidate);
      if ((u.protocol === "http:" || u.protocol === "https:") && isLocalHost(u.hostname)) {
        return u.origin;
      }
    } catch {
      // Ogiltig origin -> standardadressen.
    }
  }
  return PUBLIC_PLAY_ORIGIN;
}

/** Länk som öppnar spelet med koden ifylld: https://spela.veckansfall.se/?kod=<KOD> */
export function buildPlayUrl(code: string, origin?: string | null): string {
  const url = new URL("/", resolvePlayOrigin(origin));
  const clean = sanitizeGiftCode(code);
  if (clean) url.searchParams.set("kod", clean);
  return url.toString();
}

export type GiftCardFormat = "a4" | "a5";

export interface GiftCardParams {
  kod?: string | null;
  fall?: string | null;
  till?: string | null;
  fran?: string | null;
  halsning?: string | null;
  format?: GiftCardFormat | string | null;
  origin?: string | null;
  /** Sista startdatum YYYY-MM-DD (90 dagar från köp). Utelämnas för koder utan startgräns. */
  giltig?: string | null;
}

/** Länk till det utskrivbara presentkortet med sanerade, URL-kodade parametrar. */
export function buildGiftCardUrl(params: GiftCardParams): string {
  const url = new URL("/presentkort", resolvePlayOrigin(params.origin));
  const kod = sanitizeGiftCode(params.kod);
  const fall = sanitizeCaseId(params.fall);
  const till = sanitizeGiftText(params.till, GIFT_NAME_MAX);
  const fran = sanitizeGiftText(params.fran, GIFT_NAME_MAX);
  const halsning = sanitizeGiftText(params.halsning, GIFT_GREETING_MAX);
  if (kod) url.searchParams.set("kod", kod);
  if (fall) url.searchParams.set("fall", fall);
  if (till) url.searchParams.set("till", till);
  if (fran) url.searchParams.set("fran", fran);
  if (halsning) url.searchParams.set("halsning", halsning);
  if (params.format === "a5") url.searchParams.set("format", "a5");
  const giltig = sanitizeExpiryDate(params.giltig);
  if (giltig) url.searchParams.set("giltig", giltig);
  return url.toString();
}

/** Relativ länk (samma origin) – används för knappar inne i appen. */
export function buildGiftCardPath(params: Omit<GiftCardParams, "origin">): string {
  const absolute = buildGiftCardUrl({ ...params, origin: PUBLIC_PLAY_ORIGIN });
  const u = new URL(absolute);
  return u.pathname + u.search;
}

/** Endast datum på formen YYYY-MM-DD släpps igenom. */
export function sanitizeExpiryDate(raw: string | null | undefined): string {
  const value = (raw ?? "").trim();
  return /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : "";
}

/** Läser och sanerar presentkortsparametrar från en query-sträng. */
export function parseGiftCardSearch(search: string) {
  const p = new URLSearchParams(search);
  return {
    kod: sanitizeGiftCode(p.get("kod") ?? ""),
    fall: sanitizeCaseId(p.get("fall") ?? ""),
    till: sanitizeGiftText(p.get("till") ?? "", GIFT_NAME_MAX),
    fran: sanitizeGiftText(p.get("fran") ?? "", GIFT_NAME_MAX),
    halsning: sanitizeGiftText(p.get("halsning") ?? "", GIFT_GREETING_MAX),
    format: (p.get("format") === "a5" ? "a5" : "a4") as GiftCardFormat,
    giltig: sanitizeExpiryDate(p.get("giltig")),
  };
}
