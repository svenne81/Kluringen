function randomBytes(length: number): Uint8Array {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  return bytes;
}

function hex(bytes: Uint8Array): string {
  return [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function randomCodePart(length: number): string {
  let out = "";
  const bytes = randomBytes(length);
  for (const byte of bytes) out += CODE_ALPHABET[byte % CODE_ALPHABET.length];
  return out;
}

export function newId(prefix: string): string {
  return `${prefix}_${hex(randomBytes(8))}`;
}

export function newToken(): string {
  return hex(randomBytes(24));
}

export function newTestCode(): string {
  return `TEST-${randomCodePart(4)}`;
}

export function newDemoCode(): string {
  return `DEMO-${randomCodePart(4)}`;
}

export function newGameCode(prefix = "FALL"): string {
  return `${prefix}-${randomCodePart(4)}-${randomCodePart(4)}`;
}

export function newPairingCode(): string {
  const bytes = randomBytes(2);
  const n = 1000 + (((bytes[0] << 8) | bytes[1]) % 9000);
  return `TV-${n}`;
}
