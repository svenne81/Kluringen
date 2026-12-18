export const WEEKDAY_IDS = ["mon", "tue", "wed", "thu", "fri"] as const;
export type WeekdayId = (typeof WEEKDAY_IDS)[number];
export type Slot = WeekdayId | "weekend";

export const PEOPLE = ["elin", "nils", "maja", "oskar"] as const;
export type Person = (typeof PEOPLE)[number];

export const ROOMS = ["musik", "matsal", "veranda", "bibliotek"] as const;
export type Room = (typeof ROOMS)[number];

export const COATS = ["graddvit", "marinbla", "svart", "rostbrun"] as const;
export type Coat = (typeof COATS)[number];

/** One guest per room and one guest per coat. */
export type Assignment = {
  room: Record<Person, Room>;
  coat: Record<Person, Coat>;
};

export type DaySave = {
  solved: boolean;
  attempts: number;
  hintUsed: boolean;
};

export type Save = {
  testMode: boolean;
  days: Record<WeekdayId, DaySave>;
  weekend: { solved: boolean; attempts: number };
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
  | { type: "anagrams"; rows: AnagramRow[] };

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
  id: Person;
  name: string;
  role: string;
  claim: string;
  claimRoom: Room;
};

export type AlibiOption = {
  id: string;
  text: string;
};

export type WeekendCase = {
  title: string;
  kicker: string;
  intro: string[];
  suspects: Suspect[];
  alibis: AlibiOption[];
  culprit: Person;
  alibi: string;
  solution: string[];
};

export type WeekPack = {
  id: string;
  label: string;
  title: string;
  season: string;
  days: DailyPuzzle[];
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
