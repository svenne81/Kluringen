function randomBytes(length: number): Uint8Array {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  return bytes;
}

function hex(bytes: Uint8Array): string {
  return [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

export function newId(prefix: string): string {
  return `${prefix}_${hex(randomBytes(8))}`;
}

export function newToken(): string {
  return hex(randomBytes(24));
}

export function newTestCode(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let body = "";
  const bytes = randomBytes(4);
  for (const byte of bytes) body += alphabet[byte % alphabet.length];
  return `TEST-${body}`;
}

export function newPairingCode(): string {
  const bytes = randomBytes(2);
  const n = 1000 + (((bytes[0] << 8) | bytes[1]) % 9000);
  return `TV-${n}`;
}
