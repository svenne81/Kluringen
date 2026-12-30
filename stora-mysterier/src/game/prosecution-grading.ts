/**
 * Rättvisa men inte ledande bedömning av Åtalet: tidsfönster (intervall/överlapp med tolerans)
 * och motiv (bredare nyckelord och synonymer per fall, sv + en-US).
 */

export interface TimeWindowSpec {
  /** Godkänt intervall, minuter efter midnatt. */
  start: number;
  end: number;
  /** Tolerans i minuter utanför intervallet. */
  tolerance: number;
}

const hm = (h: number, m: number) => h * 60 + m;

/** Godkända tidsfönster per fall, hämtade ur fallens facit (obduktion/rättsläkare). */
export const CASE_TIME_WINDOWS: Record<string, TimeWindowSpec> = {
  "grisslehamn-pilot": { start: hm(21, 35), end: hm(21, 50), tolerance: 5 },
  "siljan-langbryggan": { start: hm(21, 35), end: hm(21, 45), tolerance: 5 },
  "visby-ringmur": { start: hm(21, 8), end: hm(21, 14), tolerance: 5 },
  "marstrand-fastning": { start: hm(21, 24), end: hm(21, 38), tolerance: 5 },
  "abisko-fjallstation": { start: hm(21, 13), end: hm(21, 20), tolerance: 5 },
  "kalmar-slottssund": { start: hm(21, 1), end: hm(21, 11), tolerance: 5 },
  "are-kabinbana": { start: hm(19, 9), end: hm(19, 18), tolerance: 5 },
  "ystad-sandskog": { start: hm(21, 41), end: hm(21, 51), tolerance: 5 },
  "hoga-kusten-bron": { start: hm(21, 33), end: hm(21, 49), tolerance: 5 },
  "orebro-slott": { start: hm(21, 15), end: hm(21, 40), tolerance: 5 },
  "karlskrona-orlogsstad": { start: hm(21, 5), end: hm(21, 35), tolerance: 5 },
  "sigtuna-malaren": { start: hm(22, 35), end: hm(23, 5), tolerance: 5 },
  "smakprov-vaxholm": { start: hm(19, 20), end: hm(19, 35), tolerance: 5 },
};

/** Extra motivord per fall (utöver facitlistorna), svenska och amerikansk engelska. */
export const CASE_MOTIVE_SYNONYMS: Record<string, string[]> = {
  "grisslehamn-pilot": ["mutor", "muta", "mutad", "bestickning", "avslojande", "avslöja", "granskning", "artikel", "publicera", "tysta", "hamnavgift", "bribery", "bribed", "expose", "exposure", "investigation", "article", "publish", "silence", "harbor fee", "harbour fee"],
  "siljan-langbryggan": ["forfalskad", "forfalskat", "falsk", "falsk malning", "utbytt", "utbyte", "bedrageri", "avslojande", "avslöja", "forged", "forgery", "swapped", "switch", "switched", "fraud", "expose"],
  "visby-ringmur": ["forskott", "förskottet", "skulder", "skuldsatt", "forfalskning", "falsk", "bedrageri", "aterbetalning", "debts", "indebted", "forgery", "forged", "fraud", "repay", "loan"],
  "marstrand-fastning": ["skulder", "konkursen", "ekonomisk", "auktion", "bedrageri", "debts", "bankrupt", "fraud", "insolvency"],
  "abisko-fjallstation": ["manipulerad", "manipulerat", "forfalskade", "forskningsfusk", "fusk", "arvordet", "manipulated", "falsified", "research fraud", "misconduct"],
  "kalmar-slottssund": ["skulder", "forfalskat", "forfalskning", "gavor", "bedrageri", "debts", "forged deed", "fraud", "inheritance"],
  "are-kabinbana": ["falska fakturor", "falsk faktura", "fakturorna", "förskingring", "forskingring", "bedrageri", "fake invoices", "false invoice", "embezzlement", "fraud"],
  "ystad-sandskog": ["förskingring", "forskingring", "förskingrat", "forfalskning", "forfalskad", "falsk", "bedrageri", "embezzled", "embezzling", "forged", "fake", "fraud"],
  "hoga-kusten-bron": ["bedrageriet", "forsakring", "försäkringen", "forfalskat", "forfalskning", "grans", "gränsen", "insurance", "fraudulent", "forged deed", "boundary"],
  "orebro-slott": ["utbytt", "utbyte", "forfalskning", "falsk", "bedrageriet", "skulder", "swapped", "switch", "forgery", "fake", "debts"],
  "karlskrona-orlogsstad": ["utbytt", "utbyte", "forfalskat", "forfalskning", "falsk", "skatteskuld", "skuld", "bedrageriet", "swapped", "forgery", "fake", "tax", "debts"],
  "sigtuna-malaren": ["förskingrat", "forskingrat", "förskingring", "forfalskning", "borgen", "skuld", "embezzled", "embezzling", "forgery", "guarantee", "debts"],
  "smakprov-vaxholm": ["skatteskulden", "skulder", "konkursen", "avtalet", "provisionen", "ekonomiska", "tax", "debts", "bankrupt", "agreement", "financial"],
};

function fold(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9:]+/g, " ")
    .trim();
}

/** Plockar ut klockslag ur fri text: 21:38, 21.38, 2138, kl 21, 9:38 pm, halv tio, kvart i tio, kvart över nio. */
export function extractClockTimes(raw: string): number[] {
  const text = raw.toLowerCase().replace(/\s+/g, " ");
  const out: number[] = [];
  const used: [number, number][] = [];
  const push = (h: number, m: number, pm: boolean, am: boolean) => {
    if (m > 59 || h > 23) return;
    let hour = h;
    if (pm && hour < 12) hour += 12;
    if (am && hour === 12) hour = 0;
    // Kvällsfall: "9:38" utan am/pm tolkas som 21:38 om 9-tiden inte passar men +12 gör det troligt.
    out.push(hour * 60 + m);
    if (!pm && !am && hour < 12) out.push((hour + 12) * 60 + m);
  };
  const re = /\b(\d{1,2})[:.](\d{2})\s*(pm|am|p\.m\.|a\.m\.)?/g;
  let match: RegExpExecArray | null;
  while ((match = re.exec(text))) {
    const suffix = match[3] ?? "";
    push(Number(match[1]), Number(match[2]), suffix.startsWith("p"), suffix.startsWith("a"));
    used.push([match.index, match.index + match[0].length]);
  }
  const compact = /\b(\d{2})(\d{2})\b/g;
  while ((match = compact.exec(text))) {
    if (used.some(([a, b]) => match!.index >= a && match!.index < b)) continue;
    push(Number(match[1]), Number(match[2]), false, false);
  }
  const words: Record<string, number> = { ett: 1, tva: 2, tre: 3, fyra: 4, fem: 5, sex: 6, sju: 7, atta: 8, nio: 9, tio: 10, elva: 11, tolv: 12 };
  const hourWord = (w: string): number | null => (/^\d{1,2}$/.test(w) ? Number(w) : (words[fold(w)] ?? null));
  const half = /\bhalv\s+([a-zåäö]+|\d{1,2})/g;
  while ((match = half.exec(text))) {
    const h = hourWord(match[1]);
    if (h !== null) push((h + 23) % 24, 30, false, false);
  }
  const quarterTo = /\bkvart\s+i\s+([a-zåäö]+|\d{1,2})/g;
  while ((match = quarterTo.exec(text))) {
    const h = hourWord(match[1]);
    if (h !== null) push((h + 23) % 24, 45, false, false);
  }
  const quarterPast = /\bkvart\s+(over|över)\s+([a-zåäö]+|\d{1,2})/g;
  while ((match = quarterPast.exec(text))) {
    const h = hourWord(match[2]);
    if (h !== null) push(h, 15, false, false);
  }
  return out;
}

export function timeWindowMatches(caseId: string, raw: string): boolean | null {
  const spec = CASE_TIME_WINDOWS[caseId];
  if (!spec) return null;
  const times = extractClockTimes(raw);
  if (times.length === 0) return null;
  const lo = spec.start - spec.tolerance;
  const hi = spec.end + spec.tolerance;
  // Två eller fler tider tolkas som ett intervall: godkänt om det överlappar fönstret.
  const unique = [...new Set(times)];
  if (unique.length >= 2) {
    // Para ihop kandidater: prova alla par och godkänn om något intervall överlappar.
    for (let i = 0; i < unique.length; i++) {
      for (let j = i + 1; j < unique.length; j++) {
        const a = Math.min(unique[i], unique[j]);
        const b = Math.max(unique[i], unique[j]);
        if (a <= hi && b >= lo && b - a <= 90) return true;
      }
    }
  }
  return unique.some((t) => t >= lo && t <= hi);
}

export function motiveMatches(caseId: string, raw: string, accepted: string[]): boolean {
  const got = fold(raw);
  if (!got) return false;
  const extra = CASE_MOTIVE_SYNONYMS[caseId] ?? [];
  const keys = [...accepted, ...extra].map(fold).filter((k) => k.length >= 3 && !k.startsWith("motive "));
  const words = got.split(" ");
  return keys.some((key) => {
    if (key.includes(" ")) return got.includes(key);
    if (/^\d+$/.test(key)) return got.replace(/\s/g, "").includes(key);
    // Ordprefix: "förskingr" matchar "förskingring", och hela ord matchas från ordstart.
    return words.some((w) => w === key || (key.length >= 4 && w.startsWith(key)) || (w.length >= 5 && key.startsWith(w)));
  });
}
