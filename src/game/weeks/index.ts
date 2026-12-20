import type { WeekPack } from "../types";
import { week01 } from "./week01";
import { week02 } from "./week02";
import { week03 } from "./week03";
import { week04 } from "./week04";

export const WEEKS: WeekPack[] = [week01, week02, week03, week04];

export function weekById(id: string): WeekPack | undefined {
  return WEEKS.find((week) => week.id === id);
}

export { week01, week02, week03, week04 };
