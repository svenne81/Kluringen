import assert from "node:assert/strict";
import { checkAnswer, decodePositionShift, sameLetters } from "../src/game/answers";
import { addDays, isWeekUnlocked, weekSunday } from "../src/game/calendar";
import { expectedAlibi, personIn, solutions } from "../src/game/mystery";
import { WEEKDAY_IDS } from "../src/game/types";
import { WEEKS } from "../src/game/weeks";

// Förbjudna verkliga företag, fartyg och offentliga namn
const FORBIDDEN_PATTERNS = [
  /\bSJ\b/u,
  /\bICA\b/u,
  /\bIKEA\b/i,
  /\bVolvo\b/i,
  /\bSwedbank\b/i,
  /\bNordea\b/i,
  /\bViking Line\b/i,
  /\bTallink\b/i,
  /\bSilja\b/i,
  /\bDestination Gotland\b/i,
  /\bWaxholmsbolaget\b/i,
  /\bKosta Boda\b/i,
  /\bOrrefors\b/i,
  /\bDramaten\b/i,
  /\bSTF\b/u,
  /\bSkansen\b/i,
  /\bGröna Lund\b/i,
];

const seenIds = new Set();
const seenLabels = new Set();
const seenTitles = new Set();
const seenMondays = new Set();

let totalWeekdays = 0;
let totalWeekends = 0;
let totalAnagramsChecked = 0;
let totalAcrosticsChecked = 0;
let totalPosCiphersChecked = 0;

for (let i = 0; i < WEEKS.length; i += 1) {
  const week = WEEKS[i];

  // Unika identifierare & titlar
  assert.ok(!seenIds.has(week.id), `Dubblett-ID: ${week.id}`);
  assert.ok(!seenLabels.has(week.label), `Dubblett-label: ${week.label}`);
  assert.ok(!seenTitles.has(week.title), `Dubblett-titel: ${week.title}`);
  assert.ok(!seenMondays.has(week.monday), `Dubblett-måndag: ${week.monday}`);
  seenIds.add(week.id);
  seenLabels.add(week.label);
  seenTitles.add(week.title);
  seenMondays.add(week.monday);

  // Giltigt måndagsdatum & exakt 7 dagars mellanrum utan glapp
  assert.match(week.monday, /^\d{4}-\d{2}-\d{2}$/, `Ogiltigt datumformat: ${week.monday}`);
  const d = new Date(`${week.monday}T12:00:00Z`);
  assert.equal(d.getUTCDay(), 1, `${week.id} (${week.monday}) måste vara en måndag`);
  if (i > 0) {
    const expectedMonday = addDays(WEEKS[i - 1].monday, 7);
    assert.equal(week.monday, expectedMonday, `Glapp i schemat mellan ${WEEKS[i - 1].id} och ${week.id}`);
  }

  // Kontrollera förbjudna verkliga namn i all text
  const fullText = JSON.stringify(week);
  for (const rx of FORBIDDEN_PATTERNS) {
    assert.ok(!rx.test(fullText), `Förbjudet verkligt namn (${rx}) hittades i ${week.id}`);
  }

  // Vardagspussel
  assert.equal(week.days.length, 5, `${week.id} måste ha exakt 5 vardagspussel`);
  assert.deepEqual(week.days.map((day) => day.id), [...WEEKDAY_IDS]);

  for (const day of week.days) {
    totalWeekdays += 1;
    assert.ok(day.title.trim().length > 0, `${week.id} ${day.id}: titel saknas`);
    assert.ok(day.hint.trim().length > 0, `${week.id} ${day.id}: ledtråd saknas`);
    assert.ok(day.reveal.trim().length > 0, `${week.id} ${day.id}: förklaring saknas`);
    assert.ok(day.clueTitle.trim().length > 0, `${week.id} ${day.id}: clueTitle saknas`);
    assert.ok(day.clueText.trim().length > 0, `${week.id} ${day.id}: clueText saknas`);
    assert.ok(day.blocks.length > 0, `${week.id} ${day.id}: blocks saknas`);

    // Kontrollera att det accepterade svaret faktiskt godkänns av checkAnswer
    if (day.accept.kind === "one-of") {
      assert.ok(day.accept.values.length > 0);
      assert.equal(checkAnswer(day, day.accept.values[0]).ok, true, `${week.id} ${day.id}: svaret godkänns inte`);
    } else if (day.accept.kind === "sole-name") {
      assert.equal(checkAnswer(day, day.accept.name).ok, true, `${week.id} ${day.id}: sole-name godkänns inte`);
    } else if (day.accept.kind === "ordered-names") {
      assert.equal(
        checkAnswer(day, day.accept.names.join(", ")).ok,
        true,
        `${week.id} ${day.id}: ordered-names godkänns inte`,
      );
    }

    // Validera anagram-block
    const anagramBlock = day.blocks.find((b) => b.type === "anagrams");
    if (anagramBlock && anagramBlock.type === "anagrams") {
      const idx = anagramBlock.letterIndex ?? 2;
      const word = anagramBlock.rows
        .map((row) => {
          assert.equal(Array.from(row.answer).length, 5, `${week.id} ${day.id}: anagram ej 5 bokstäver`);
          assert.ok(sameLetters(row.scramble, row.answer), `${week.id} ${day.id}: ${row.scramble} != ${row.answer}`);
          for (const near of row.near) {
            assert.ok(sameLetters(row.scramble, near.word), `${week.id} ${day.id}: near ${near.word}`);
          }
          return Array.from(row.answer)[idx];
        })
        .join("");
      assert.equal(checkAnswer(day, word).ok, true, `${week.id} ${day.id}: anagram-ordet ${word} matchar inte svaret`);
      totalAnagramsChecked += 1;
    }

    // Validera akrostikon (ol-block med begynnelsebokstäver)
    const olBlock = day.blocks.find((b) => b.type === "ol");
    if (olBlock && olBlock.type === "ol" && day.kind === "Ord") {
      const word = olBlock.items.map((line) => Array.from(line.trim())[0]).join("");
      assert.equal(checkAnswer(day, word).ok, true, `${week.id} ${day.id}: akrostikon ${word} matchar inte svaret`);
      totalAcrosticsChecked += 1;
    }

    // Validera stigande sifferskifte (cipher + alphabet + example)
    const cipherBlock = day.blocks.find((b) => b.type === "cipher");
    const hasAlphabet = day.blocks.some((b) => b.type === "alphabet");
    if (cipherBlock && cipherBlock.type === "cipher" && hasAlphabet) {
      const decoded = decodePositionShift(cipherBlock.numbers);
      assert.equal(checkAnswer(day, decoded).ok, true, `${week.id} ${day.id}: chiffer ${decoded} matchar inte svaret`);
      totalPosCiphersChecked += 1;
    }
  }

  // Helgmysterium: unik lösning, varje vardagsledtråd krävs för tjuven, bonus stämmer, alibi spricker
  totalWeekends += 1;
  const solved = solutions(week);
  assert.equal(solved.length, 1, `${week.id}: förväntade exakt 1 lösning, fick ${solved.length}`);
  const assignment = solved[0];
  const thief = personIn(week, assignment, week.crimeRoom);
  assert.equal(week.weekend.culprit, thief, `${week.id}: fel gärningsperson`);
  assert.equal(week.weekend.alibi, expectedAlibi(week, assignment), `${week.id}: fel alibi`);
  assert.ok(week.bonus.holds(assignment), `${week.id}: bonusledtråden stämmer inte`);

  for (const skipped of week.days) {
    const rest = solutions(week, [skipped.id]);
    const thieves = new Set(rest.map((item) => personIn(week, item, week.crimeRoom)));
    assert.ok(rest.length > 1, `${week.id} ${skipped.id} behövs för entydig lösning`);
    assert.ok(thieves.size > 1, `${week.id} ${skipped.id} behövs för att peka ut tjuven`);
  }
}

// Kontrollera framtidsspärren på dagens datum (torsdag 24 dec 2026)
const dec24 = new Date("2026-12-24T12:00:00+01:00");
const unlockedDec24 = WEEKS.filter((w) => isWeekUnlocked(w, false, dec24)).map((w) => w.id);
assert.deepEqual(unlockedDec24, ["v1", "v2"], `Framtidsspärr fel 2026-12-24: fick ${unlockedDec24.join(",")}`);

// Kontrollera att 16 veckor är öppna 2027-04-04 och 34 veckor 2027-08-08 (senare veckor är fortfarande låsta)
const apr4 = new Date("2027-04-04T12:00:00+02:00");
assert.equal(WEEKS.filter((w) => isWeekUnlocked(w, false, apr4)).length, 16);
const aug8 = new Date("2027-08-08T12:00:00+02:00");
assert.equal(WEEKS.filter((w) => isWeekUnlocked(w, false, aug8)).length, 34);

console.log(`✅ Innehållsvalidering OK!`);
console.log(`- Veckor: ${WEEKS.length} (${WEEKS[0].monday} – ${weekSunday(WEEKS[WEEKS.length - 1])})`);
console.log(`- Vardagspussel: ${totalWeekdays} | Helgmysterier: ${totalWeekends}`);
console.log(`- Kontrollerade anagram: ${totalAnagramsChecked} | akrostikon: ${totalAcrosticsChecked} | positionschiffer: ${totalPosCiphersChecked}`);
console.log(`- Framtidsspärr (2026-12-24): endast ${unlockedDec24.join(", ")} upplåsta (${WEEKS.length - unlockedDec24.length} framtida veckor dolda)`);
