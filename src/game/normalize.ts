/** Trim, Swedish lowercase, and light punctuation cleanup. */
export function normalize(raw: string): string {
  return raw
    .trim()
    .toLocaleLowerCase("sv-SE")
    .replace(/[“”"«»„']/g, "")
    .replace(/[.…!?;:()[\]{}]/g, "")
    .replace(/[–—−_/|&+]+/g, " ")
    .replace(/,/g, " ")
    .replace(/-/g, " ")
    .replace(/\boch\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** "s a g a n" and "s-a-g-a-n" (after normalize) become "sagan". */
export function collapseSpacedLetters(value: string): string {
  const parts = value.split(" ").filter(Boolean);
  if (parts.length > 1 && parts.every((part) => Array.from(part).length === 1)) {
    return parts.join("");
  }
  return value;
}
