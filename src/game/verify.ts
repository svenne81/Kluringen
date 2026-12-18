import assert from "node:assert/strict";
import { checkAnswer, decodePositionShift, encodePositionShift, sameLetters } from "./answers";
import { isPlayable, stockholmWeekdayIndex } from "./calendar";
import { expectedAlibi, personIn, solutions } from "./mystery";
import { buildShare, computeStreak } from "./share";
import { emptySave, normalizeSave } from "./storage";
import type { Block, Person, Room } from "./types";
import { currentWeek } from "./weeks";

function day(id: string) {
  const found = currentWeek.days.find((item) => item.id === id);
  assert.ok(found, id);
  return found;
}

function checkTuesday() {
  const guests = ["freja", "gustaf", "hedvig"] as const;
  const cups = ["kaffe", "te", "choklad"] as const;
  const hits: string[] = [];
  for (const drinker of guests) {
    for (const cup of cups) {
      const frejaTrue = !(drinker === "freja" && cup === "kaffe");
      const statement = {
        freja: frejaTrue,
        gustaf: cup !== "choklad",
        hedvig: frejaTrue,
      };
      const ok = guests.every((guest) => statement[guest] === (guest !== drinker));
      if (ok) hits.push(`${drinker}:${cup}`);
    }
  }
  assert.deepEqual(hits, ["gustaf:choklad"]);
}

function checkThursday() {
  const names = ["agnes", "berit", "carl", "disa", "einar"] as const;
  type Name = (typeof names)[number];
  const perms: Name[][] = [];
  const walk = (rest: Name[], acc: Name[]) => {
    if (rest.length === 0) {
      perms.push(acc);
      return;
    }
    rest.forEach((name, index) => {
      walk([...rest.slice(0, index), ...rest.slice(index + 1)], [...acc, name]);
    });
  };
  walk([...names], []);

  const fits = (order: Name[], drop?: number) => {
    const at = (name: Name) => order.indexOf(name) + 1;
    const clues = [
      () => at("carl") === 3,
      () => at("berit") === at("carl") + 1,
      () => at("einar") === 5,
      () => at("agnes") === at("carl") - 1,
    ];
    return clues.every((clue, index) => (drop === index ? true : clue()));
  };

  const solved = perms.filter((order) => fits(order));
  assert.deepEqual(solved, [["disa", "agnes", "carl", "berit", "einar"]]);
  for (let drop = 0; drop < 4; drop += 1) {
    assert.ok(perms.filter((order) => fits(order, drop)).length > 1, `torsdag ledtråd ${drop + 1} behövs`);
  }
}

function checkMonday() {
  const block = day("mon").blocks.find((item) => item.type === "anagrams");
  assert.ok(block && block.type === "anagrams");
  const letters = block.rows.map((row) => {
    assert.equal(Array.from(row.answer).length, 5);
    assert.ok(sameLetters(row.scramble, row.answer), `${row.scramble} / ${row.answer}`);
    for (const near of row.near) assert.ok(sameLetters(row.scramble, near.word));
    return row.answer[2];
  });
  assert.equal(letters.join(""), "sagan");
}

function checkAnswers() {
  const mon = day("mon");
  const tue = day("tue");
  const wed = day("wed");
  const thu = day("thu");
  const fri = day("fri");

  assert.equal(checkAnswer(mon, "  Sagan. ").ok, true);
  assert.equal(checkAnswer(mon, "s-a-g-a-n").ok, true);
  assert.equal(checkAnswer(mon, "s a g a n").ok, true);
  const saga = checkAnswer(mon, "saga");
  assert.equal(saga.ok, false);
  if (!saga.ok) assert.match(saga.message, /fem/i);
  assert.equal(checkAnswer(mon, "rosor, skata, segel, glada och senap").ok, false);

  assert.equal(checkAnswer(tue, "Gustaf").ok, true);
  assert.equal(checkAnswer(tue, "Det var Gustaf.").ok, true);
  assert.equal(checkAnswer(tue, "Gustaf drack upp chokladen").ok, true);
  assert.equal(checkAnswer(tue, "Freja").ok, false);
  assert.equal(checkAnswer(tue, "Gustaf och Freja").ok, false);
  const gustav = checkAnswer(tue, "Gustav");
  assert.equal(gustav.ok, false);
  if (!gustav.ok) assert.match(gustav.message, /f/);

  assert.equal(checkAnswer(wed, "Skog").ok, true);
  assert.equal(checkAnswer(wed, "skogen").ok, true);
  assert.equal(checkAnswer(wed, "en skog").ok, true);
  assert.equal(checkAnswer(wed, "regnskog").ok, false);

  assert.equal(checkAnswer(thu, "Disa, Agnes, Carl, Berit och Einar.").ok, true);
  assert.equal(checkAnswer(thu, "disa   agnes carl berit einar").ok, true);
  const swapped = checkAnswer(thu, "Einar, Disa, Agnes, Carl, Berit");
  assert.equal(swapped.ok, false);
  if (!swapped.ok) assert.match(swapped.message, /ordningen/);

  assert.equal(checkAnswer(fri, "HEMLIG!").ok, true);
  assert.equal(checkAnswer(fri, "hemligt").ok, false);
  assert.equal(checkAnswer(fri, "sol").ok, false);

  assert.deepEqual(encodePositionShift("SOL"), [20, 17, 15]);
  assert.deepEqual(encodePositionShift("HEMLIG"), [9, 7, 16, 16, 14, 13]);
  assert.equal(decodePositionShift([9, 7, 16, 16, 14, 13]), "HEMLIG");

  const cipher = fri.blocks.find((item): item is Extract<Block, { type: "cipher" }> => item.type === "cipher");
  assert.ok(cipher);
  assert.equal(decodePositionShift(cipher.numbers), "HEMLIG");
}

function checkMystery() {
  const solved = solutions();
  assert.equal(solved.length, 1, "helgmysteriet ska ha exakt en lösning");
  const assignment = solved[0];
  assert.deepEqual(assignment.room, {
    elin: "musik",
    nils: "bibliotek",
    maja: "veranda",
    oskar: "matsal",
  });
  assert.deepEqual(assignment.coat, {
    elin: "graddvit",
    nils: "marinbla",
    maja: "svart",
    oskar: "rostbrun",
  });

  const thief = personIn(assignment, "bibliotek");
  assert.equal(thief, "nils");
  assert.equal(currentWeek.weekend.culprit, thief);
  assert.equal(currentWeek.weekend.alibi, expectedAlibi(assignment));
  assert.equal(expectedAlibi(assignment), "fel-matsal");

  const option = currentWeek.weekend.alibis.find((item) => item.id === currentWeek.weekend.alibi);
  assert.ok(option);
  assert.match(option.text, /matsalen/);
  assert.match(option.text, /biblioteket/);
  assert.match(currentWeek.weekend.solution.join("\n"), /Nils Berg/);

  const claims = Object.fromEntries(
    currentWeek.weekend.suspects.map((suspect) => [suspect.id, suspect.claimRoom]),
  ) as Record<Person, Room>;
  assert.equal(assignment.room.elin, claims.elin);
  assert.equal(assignment.room.maja, claims.maja);
  assert.notEqual(assignment.room.nils, claims.nils);
  assert.notEqual(assignment.room.oskar, claims.oskar);
  assert.equal(claims.oskar, "bibliotek");
  assert.equal(assignment.room.oskar, "matsal");

  for (const skipped of currentWeek.days) {
    const rest = solutions([skipped.id]);
    const thieves = new Set(rest.map((item) => personIn(item, "bibliotek")));
    assert.ok(rest.length > 1, `${skipped.weekday} behövs för en entydig lösning`);
    assert.ok(thieves.size > 1, `${skipped.weekday} behövs för att peka ut tjuven`);
  }

  const open = solutions(currentWeek.days.map((item) => item.id));
  assert.equal(open.length, 24 * 24);
}

function checkCalendarAndShare() {
  const fridayNoon = new Date("2026-12-18T12:00:00Z");
  const fridayLate = new Date("2026-12-18T22:30:00Z");
  const saturdayEarly = new Date("2026-12-18T23:30:00Z");
  const monday = new Date("2026-12-14T12:00:00Z");
  const wednesday = new Date("2026-12-16T12:00:00Z");
  const sunday = new Date("2026-12-20T12:00:00Z");

  assert.equal(stockholmWeekdayIndex(fridayNoon), 4);
  assert.equal(stockholmWeekdayIndex(fridayLate), 4);
  assert.equal(stockholmWeekdayIndex(saturdayEarly), 5);
  assert.equal(stockholmWeekdayIndex(monday), 0);
  assert.equal(stockholmWeekdayIndex(wednesday), 2);
  assert.equal(stockholmWeekdayIndex(sunday), 6);

  assert.equal(isPlayable("fri", false, fridayNoon), true);
  assert.equal(isPlayable("mon", false, fridayNoon), true);
  assert.equal(isPlayable("weekend", false, fridayNoon), false);
  assert.equal(isPlayable("weekend", true, fridayNoon), true);
  assert.equal(isPlayable("weekend", false, saturdayEarly), true);
  assert.equal(isPlayable("tue", false, monday), false);
  assert.equal(isPlayable("mon", false, monday), true);
  assert.equal(isPlayable("wed", false, wednesday), true);
  assert.equal(isPlayable("thu", false, wednesday), false);
  assert.equal(isPlayable("mon", false, sunday), true);

  const fresh = emptySave(true);
  assert.equal(computeStreak(fresh), 0);
  fresh.days.tue.solved = true;
  assert.equal(computeStreak(fresh), 0);
  fresh.days.mon.solved = true;
  assert.equal(computeStreak(fresh), 2);
  for (const id of ["wed", "thu", "fri"] as const) fresh.days[id].solved = true;
  fresh.weekend.solved = true;
  fresh.weekend.attempts = 1;
  assert.equal(computeStreak(fresh), 6);
  assert.equal(
    buildShare(fresh, "v.1"),
    "Kluringen v.1 🔎\nVardagar: 🟩🟩🟩🟩🟩 (5/5 ledtrådar)\nHelgmysteriet: ✅ Löst på 1 försök",
  );

  const partial = emptySave(false);
  partial.days.mon.solved = true;
  partial.days.mon.attempts = 2;
  partial.weekend.attempts = 3;
  assert.equal(
    buildShare(partial, "v.1"),
    "Kluringen v.1 🔎\nVardagar: 🟩⬜⬜⬜⬜ (1/5 ledtråd)\nHelgmysteriet: ❌ Inte löst (3 försök)",
  );

  const restored = normalizeSave({
    testMode: false,
    days: { mon: { solved: true, attempts: 0, hintUsed: true } },
    weekend: { solved: true, attempts: 0 },
  });
  assert.equal(restored.testMode, false);
  assert.equal(restored.days.mon.attempts, 1);
  assert.equal(restored.days.mon.hintUsed, true);
  assert.equal(restored.days.fri.solved, false);
  assert.equal(restored.weekend.attempts, 1);
  assert.equal(normalizeSave("trasigt").testMode, true);
}

checkTuesday();
checkThursday();
checkMonday();
checkAnswers();
checkMystery();
checkCalendarAndShare();

const solved = solutions()[0];
console.log("Unik lösning:", JSON.stringify(solved));
console.log("Alla pusselkontroller gick igenom.");
