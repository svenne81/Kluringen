/** Forgiving Swedish normalization for typed deduction answers. */
export function normalizeAnswer(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/å/g, "a")
    .replace(/ä/g, "a")
    .replace(/ö/g, "o")
    .replace(/é/g, "e")
    .replace(/kr(onor)?/g, "")
    .replace(/sek/g, "")
    .replace(/klockan/g, "")
    .replace(/kl\.?/g, "")
    .replace(/[^a-z0-9]/g, "");
}

export function answersMatch(raw: string, accepted: string[]): boolean {
  const got = normalizeAnswer(raw);
  if (!got) return false;
  return accepted.some((answer) => normalizeAnswer(answer) === got);
}

export function sameEvidenceSet(selected: string[], required: string[]): boolean {
  if (selected.length !== required.length) return false;
  const want = new Set(required);
  return selected.every((id) => want.has(id));
}

export function normalizeNote(raw: string): string {
  return raw.replace(/\s+/g, " ").trim().slice(0, 90);
}
