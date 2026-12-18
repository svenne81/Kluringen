import { currentWeek } from "./weeks";
import { PEOPLE, ROOMS, COATS, type Assignment, type Person, type Room } from "./types";

function permutations<T>(items: readonly T[]): T[][] {
  if (items.length <= 1) return [Array.from(items)];
  return items.flatMap((item, index) =>
    permutations([...items.slice(0, index), ...items.slice(index + 1)]).map((rest) => [item, ...rest]),
  );
}

const ROOM_PERMS = permutations(ROOMS);
const COAT_PERMS = permutations(COATS);

export function allAssignments(): Assignment[] {
  const out: Assignment[] = [];
  for (const rooms of ROOM_PERMS) {
    for (const coats of COAT_PERMS) {
      const assignment = { room: {}, coat: {} } as Assignment;
      PEOPLE.forEach((person, index) => {
        assignment.room[person] = rooms[index];
        assignment.coat[person] = coats[index];
      });
      out.push(assignment);
    }
  }
  return out;
}

export function personIn(assignment: Assignment, room: Room): Person {
  const person = PEOPLE.find((candidate) => assignment.room[candidate] === room);
  if (!person) throw new Error(`Inget rum: ${room}`);
  return person;
}

/** Every clue whose weekday is included. Omit the argument to use all five. */
export function solutions(skip: string[] = []): Assignment[] {
  const active = currentWeek.days.filter((day) => !skip.includes(day.id));
  return allAssignments().filter((assignment) => active.every((day) => day.holds(assignment)));
}

export function expectedAlibi(assignment: Assignment): string {
  const thief = personIn(assignment, "bibliotek");
  const claim = currentWeek.weekend.suspects.find((suspect) => suspect.id === thief)?.claimRoom;
  if (!claim || claim === "bibliotek") return "ingen-brytning";
  return `fel-${claim}`;
}

export function gradeWeekend(culprit: string, alibi: string): boolean {
  return culprit === currentWeek.weekend.culprit && alibi === currentWeek.weekend.alibi;
}
