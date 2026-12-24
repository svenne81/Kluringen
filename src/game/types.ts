export const WEEKDAY_IDS = ["mon", "tue", "wed", "thu", "fri"] as const;
export type WeekdayId = (typeof WEEKDAY_IDS)[number];
export type Slot = WeekdayId | "weekend";

/** One guest per room and one guest per item. Keys are week-specific ids. */
export type Assignment = {
  room: Record<string, string>;
  item: Record<string, string>;
};

export type DaySave = {
  solved: boolean;
  attempts: number;
  hintUsed: boolean;
  /** Same flag as hintUsed; persisted so older and newer saves stay compatible. */
  usedHint: boolean;
  /** True when the weekday puzzle was solved on its Stockholm calendar day. */
  onTime: boolean;
  /** True when all weekday attempts were used without a solve. */
  failed: boolean;
  /** Optional solve time in seconds when timer mode was enabled. */
  solveSeconds?: number;
};

export type WeekendSave = {
  solved: boolean;
  attempts: number;
  /** True when all weekend attempts were used without a solve. */
  failed: boolean;
  /** Optional solve time in seconds when timer mode was enabled. */
  solveSeconds?: number;
};

export type WeekSave = {
  days: Record<WeekdayId, DaySave>;
  weekend: WeekendSave;
};

export type Save = {
  introDismissed: boolean;
  selectedWeekId: string;
  timerEnabled?: boolean;
  weeks: Record<string, WeekSave>;
};

export type AnagramRow = {
  scramble: string;
  clue: string;
  answer: string;
  near: { word: string; message: string }[];
};

export type Block =
  | { type: "p"; text: string }
  | { type: "rules"; items: string[] }
  | { type: "quotes"; lines: { speaker: string; text: string }[] }
  | { type: "ol"; items: string[] }
  | { type: "compounds"; words: string[] }
  | { type: "example"; from: string; to: string }
  | { type: "cipher"; numbers: number[] }
  | { type: "alphabet" }
  | { type: "anagrams"; rows: AnagramRow[]; letterIndex?: number };

export type AnswerSpec =
  | { kind: "one-of"; values: string[] }
  | { kind: "ordered-names"; names: string[] }
  | { kind: "sole-name"; name: string; filler: string[] };

export type DailyPuzzle = {
  id: WeekdayId;
  weekday: string;
  short: string;
  kind: string;
  title: string;
  hint: string;
  answerLabel: string;
  placeholder: string;
  blocks: Block[];
  accept: AnswerSpec;
  close: { value: string; message: string }[];
  reveal: string;
  clueTitle: string;
  clueText: string;
  /** Logical content of the detective clue. Must match clueText. */
  holds: (assignment: Assignment) => boolean;
};

export type Suspect = {
  id: string;
  name: string;
  role: string;
  claim: string;
  claimRoom: string;
};

export type AlibiOption = {
  id: string;
  text: string;
};

export type WeekendCase = {
  title: string;
  kicker: string;
  question: string;
  intro: string[];
  suspects: Suspect[];
  alibis: AlibiOption[];
  culprit: string;
  alibi: string;
  solution: string[];
};

export type BonusClue = {
  title: string;
  text: string;
  holds: (assignment: Assignment) => boolean;
};

export type WeekPack = {
  id: string;
  label: string;
  title: string;
  season: string;
  /** Monday of the week, YYYY-MM-DD in Europe/Stockholm. */
  monday: string;
  people: string[];
  rooms: string[];
  items: string[];
  crimeRoom: string;
  days: DailyPuzzle[];
  bonus: BonusClue;
  weekend: WeekendCase;
};

export type CheckResult =
  | { ok: true }
  | { ok: false; message: string };

export type SubmitResult = {
  ok: boolean;
  message: string;
  attempts: number;
  newlySolved: boolean;
};
