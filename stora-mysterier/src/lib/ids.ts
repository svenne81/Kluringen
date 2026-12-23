import { randomBytes } from "node:crypto";

export function newId(prefix: string): string {
  return `${prefix}_${randomBytes(8).toString("hex")}`;
}

export function newToken(): string {
  return randomBytes(24).toString("hex");
}

export function newTestCode(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let body = "";
  const bytes = randomBytes(4);
  for (const byte of bytes) body += alphabet[byte % alphabet.length];
  return `TEST-${body}`;
}

export function newPairingCode(): string {
  const n = 1000 + (randomBytes(2).readUInt16BE(0) % 9000);
  return `TV-${n}`;
}
