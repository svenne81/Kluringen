import { collapseSpacedLetters, normalize } from "./normalize";
import type { CheckResult, DailyPuzzle } from "./types";

const DEFAULT_MISS = "Inte riktigt.";

export function checkAnswer(puzzle: DailyPuzzle, raw: string): CheckResult {
  const value = normalize(raw);
  if (!value) return { ok: false, message: "Skriv ett svar först." };

  const collapsed = collapseSpacedLetters(value);
  const spec = puzzle.accept;

  if (spec.kind === "one-of") {
    if (spec.values.includes(value) || spec.values.includes(collapsed)) return { ok: true };
  } else if (spec.kind === "sole-name") {
    const tokens = value.split(" ").filter((token) => token && !spec.filler.includes(token));
    if (tokens.length === 1 && tokens[0] === spec.name) return { ok: true };
  } else {
    const found = value.split(" ").filter((token) => spec.names.includes(token));
    if (found.join(" ") === spec.names.join(" ")) return { ok: true };
    const sameSet =
      found.length === spec.names.length &&
      [...found].sort().join(" ") === [...spec.names].sort().join(" ");
    if (sameSet) {
      return { ok: false, message: "Namnen stämmer, men inte ordningen från vänster." };
    }
  }

  const close = puzzle.close.find((item) => item.value === value || item.value === collapsed);
  if (close) return { ok: false, message: close.message };
  return { ok: false, message: DEFAULT_MISS };
}

export function sameLetters(a: string, b: string): boolean {
  const fold = (word: string) =>
    Array.from(word.toLocaleLowerCase("sv-SE")).sort().join("");
  return fold(a) === fold(b);
}

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

/** Letter index (A=1) plus 1-based position in the word. */
export function encodePositionShift(word: string): number[] {
  return Array.from(word).map((letter, index) => {
    const place = ALPHABET.indexOf(letter.toUpperCase()) + 1;
    if (place < 1) throw new Error(`Bokstaven ${letter} finns inte i A–Z.`);
    return place + index + 1;
  });
}

export function decodePositionShift(numbers: number[]): string {
  return numbers
    .map((number, index) => {
      const place = number - (index + 1);
      const letter = ALPHABET[place - 1];
      if (!letter) throw new Error(`Ogiltig kod ${number} på plats ${index + 1}.`);
      return letter;
    })
    .join("");
}
