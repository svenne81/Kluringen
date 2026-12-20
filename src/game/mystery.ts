import type { Assignment, WeekPack } from "./types";

function permutations<T>(items: readonly T[]): T[][] {
  if (items.length <= 1) return [Array.from(items)];
  return items.flatMap((item, index) =>
    permutations([...items.slice(0, index), ...items.slice(index + 1)]).map((rest) => [item, ...rest]),
  );
}

export function allAssignments(week: WeekPack): Assignment[] {
  const roomPerms = permutations(week.rooms);
  const itemPerms = permutations(week.items);
  const out: Assignment[] = [];
  for (const rooms of roomPerms) {
    for (const items of itemPerms) {
      const assignment: Assignment = { room: {}, item: {} };
      week.people.forEach((person, index) => {
        assignment.room[person] = rooms[index];
        assignment.item[person] = items[index];
      });
      out.push(assignment);
    }
  }
  return out;
}

export function personIn(week: WeekPack, assignment: Assignment, room: string): string {
  const person = week.people.find((candidate) => assignment.room[candidate] === room);
  if (!person) throw new Error(`Inget rum: ${room}`);
  return person;
}

/** Every clue whose weekday is included. Omit the argument to use all five. */
export function solutions(week: WeekPack, skip: string[] = []): Assignment[] {
  const active = week.days.filter((day) => !skip.includes(day.id));
  return allAssignments(week).filter((assignment) => active.every((day) => day.holds(assignment)));
}

export function expectedAlibi(week: WeekPack, assignment: Assignment): string {
  const thief = personIn(week, assignment, week.crimeRoom);
  const claim = week.weekend.suspects.find((suspect) => suspect.id === thief)?.claimRoom;
  if (!claim || claim === week.crimeRoom) return "ingen-brytning";
  return `fel-${claim}`;
}

export function gradeWeekend(week: WeekPack, culprit: string, alibi: string): boolean {
  return culprit === week.weekend.culprit && alibi === week.weekend.alibi;
}
