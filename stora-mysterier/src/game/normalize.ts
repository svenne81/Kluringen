/** Forgiving Swedish & English normalization for typed deduction answers. */
export function normalizeAnswer(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/å/g, "a")
    .replace(/ä/g, "a")
    .replace(/ö/g, "o")
    .replace(/é/g, "e")
    .replace(/(?:(?<=\d)|\b)kr(?:onor)?\b/g, "")
    .replace(/(?:(?<=\d)|\b)(?:sek|eur|usd)\b/g, "")
    .replace(/(?<=\d)\s*(?:am|pm)\b/g, "")
    .replace(/\bo'?clock\b/g, "")
    .replace(/\bklockan\b/g, "")
    .replace(/\bkl\.?(?=\s|\d|$)/g, "")
    .replace(/\b(?:the|an|a)\b/g, "")
    .replace(/[^a-z0-9]/g, "")
    // Treat British and American spellings as equivalent (grey/gray, harbour/harbor, cancelled/canceled ...).
    .replace(/grey/g, "gray")
    .replace(/harbour/g, "harbor")
    .replace(/colour/g, "color")
    .replace(/favour/g, "favor")
    .replace(/neighbour/g, "neighbor")
    .replace(/centre/g, "center")
    .replace(/theatre/g, "theater")
    .replace(/(cancel|travel)l(ed|ing|er)/g, "$1$2")
    .replace(/jewell/g, "jewel")
    .replace(/licence/g, "license")
    .replace(/defence/g, "defense");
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
  return raw
    .replace(/\r\n/g, "\n")
    .replace(/[^\S\n]+/g, " ")
    .replace(/ *\n */g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, 280);
}
