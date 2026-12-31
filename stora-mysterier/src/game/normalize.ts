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

const LEADING_ARTICLES = new Set(["en", "ett", "den", "det", "de", "the", "a", "an", "pa", "i", "vid", "av"]);

/** Fonetisk normalisering för svenska namn och sakord (å/ä->a, ö->o, c/k, ph/f, w/v, z/s, th/t, dubbelkonsonanter). */
export function phoneticFold(input: string): string {
  const base = input
    .toLowerCase()
    .replace(/å|ä/g, "a")
    .replace(/ö/g, "o")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
  const words = base
    .split(/\s+/)
    .filter(Boolean)
    .filter((w, idx, arr) => !(idx === 0 && arr.length > 1 && LEADING_ARTICLES.has(w)))
    .map((w) =>
      w
        .replace(/ph/g, "f")
        .replace(/th/g, "t")
        .replace(/c/g, "k")
        .replace(/w/g, "v")
        .replace(/z/g, "s")
        .replace(/([a-z])\1+/g, "$1"),
    );
  return words.join(" ").trim();
}

/** Damerau-Levenshtein-avstånd (tillåter omkastade grannbokstäver som ett steg). */
export function damerauLevenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i]![0] = i;
  for (let j = 0; j <= n; j++) dp[0]![j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let val = Math.min(dp[i - 1]![j]! + 1, dp[i]![j - 1]! + 1, dp[i - 1]![j - 1]! + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        val = Math.min(val, dp[i - 2]![j - 2]! + 1);
      }
      dp[i]![j] = val;
    }
  }
  return dp[m]![n]!;
}

function fuzzyWordMatch(word: string, target: string): boolean {
  if (!word || !target) return false;
  if (word === target) return true;
  if (target.length >= 4 && (word.includes(target) || target.includes(word))) {
    if (Math.min(word.length, target.length) >= 4) return true;
  }
  const maxLen = Math.max(word.length, target.length);
  if (maxLen < 4) return false;
  const limit = maxLen >= 7 ? 2 : 1;
  return damerauLevenshtein(word, target) <= limit;
}

/** Förlåtande fritextmatchning för åtalets fält (stavfel, å/ä/ö, fonetik, artiklar). */
export function fuzzyAnswerMatch(input: string, accepted: string[]): boolean {
  const clean = normalizeAnswer(input);
  if (!clean) return false;
  const pInput = phoneticFold(input);
  if (!pInput) return false;
  const inputWords = pInput.split(" ").filter(Boolean);

  return accepted.some((rawTarget) => {
    const targetClean = normalizeAnswer(rawTarget);
    if (!targetClean) return false;
    if (clean === targetClean || clean.includes(targetClean)) return true;

    const pTarget = phoneticFold(rawTarget);
    if (!pTarget) return false;
    if (pInput === pTarget || pInput.includes(pTarget)) return true;

    // Hela frasen med Damerau-Levenshtein
    if (Math.max(pInput.length, pTarget.length) >= 4) {
      const limit = Math.max(pInput.length, pTarget.length) >= 7 ? 2 : 1;
      if (damerauLevenshtein(pInput, pTarget) <= limit) return true;
    }

    // Alla betydelsebärande ord i målet matchar något ord i svaret
    const targetWords = pTarget.split(" ").filter((w) => w.length >= 3);
    if (targetWords.length > 0 && targetWords.every((tw) => inputWords.some((iw) => fuzzyWordMatch(iw, tw)))) {
      return true;
    }
    return false;
  });
}
