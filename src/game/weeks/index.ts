import type { WeekPack } from "../types";
import { isoWeekLabel } from "../isoWeek";
import { week01 } from "./week01";
import { week02 } from "./week02";
import { week03 } from "./week03";
import { week04 } from "./week04";
import { week05 } from "./week05";
import { week06 } from "./week06";
import { week07 } from "./week07";
import { week08 } from "./week08";
import { week09 } from "./week09";
import { week10 } from "./week10";
import { week11 } from "./week11";
import { week12 } from "./week12";
import { week13 } from "./week13";
import { week14 } from "./week14";
import { week15 } from "./week15";
import { week16 } from "./week16";
import { week17 } from "./week17";
import { week18 } from "./week18";
import { week19 } from "./week19";
import { week20 } from "./week20";
import { week21 } from "./week21";
import { week22 } from "./week22";
import { week23 } from "./week23";
import { week24 } from "./week24";
import { week25 } from "./week25";
import { week26 } from "./week26";
import { week27 } from "./week27";
import { week28 } from "./week28";
import { week29 } from "./week29";
import { week30 } from "./week30";
import { week31 } from "./week31";
import { week32 } from "./week32";
import { week33 } from "./week33";
import { week34 } from "./week34";
import { week35 } from "./week35";
import { week36 } from "./week36";
import { week37 } from "./week37";
import { week38 } from "./week38";
import { week39 } from "./week39";
import { week40 } from "./week40";
import { week41 } from "./week41";
import { week42 } from "./week42";
import { week43 } from "./week43";
import { week44 } from "./week44";

export const WEEKS: WeekPack[] = [
  week01,
  week02,
  week03,
  week04,
  week05,
  week06,
  week07,
  week08,
  week09,
  week10,
  week11,
  week12,
  week13,
  week14,
  week15,
  week16,
  week17,
  week18,
  week19,
  week20,
  week21,
  week22,
  week23,
  week24,
  week25,
  week26,
  week27,
  week28,
  week29,
  week30,
  week31,
  week32,
  week33,
  week34,
  week35,
  week36,
  week37,
  week38,
  week39,
  week40,
  week41,
  week42,
  week43,
  week44,
];

// Visningsnamnen beräknas från datumen. Interna id:n ändras inte.
for (const week of WEEKS) {
  const suffix = week.season.includes(" · ") ? week.season.slice(week.season.indexOf(" · ")) : "";
  week.label = isoWeekLabel(week.monday);
  week.season = week.label + suffix;
}

export function weekById(id: string): WeekPack | undefined {
  return WEEKS.find((week) => week.id === id);
}

export {
  week01,
  week02,
  week03,
  week04,
  week05,
  week06,
  week07,
  week08,
  week09,
  week10,
  week11,
  week12,
  week13,
  week14,
  week15,
  week16,
  week17,
  week18,
  week19,
  week20,
  week21,
  week22,
  week23,
  week24,
  week25,
  week26,
  week27,
  week28,
  week29,
  week30,
  week31,
  week32,
  week33,
  week34,
  week35,
  week36,
  week37,
  week38,
  week39,
  week40,
  week41,
  week42,
  week43,
  week44,
};
