/** ISO-år och ISO-vecka för ett kalenderdatum YYYY-MM-DD. */
export function isoWeek(ymd: string): { year: number; week: number } {
  const [year, month, day] = ymd.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  const weekday = date.getUTCDay() || 7;
  // Torsdagen i samma vecka avgör ISO-året.
  date.setUTCDate(date.getUTCDate() + 4 - weekday);
  const isoYear = date.getUTCFullYear();
  const firstDay = Date.UTC(isoYear, 0, 1);
  const week = Math.ceil(((date.getTime() - firstDay) / 86400000 + 1) / 7);
  return { year: isoYear, week };
}

export function isoWeekLabel(ymd: string, language: "sv" | "en" = "sv"): string {
  const { year, week } = isoWeek(ymd);
  return language === "en" ? year + "-W" + week : year + "-V" + week;
}

export function swedishWeekText(ymd: string): string {
  const { year, week } = isoWeek(ymd);
  return "vecka " + week + ", " + year;
}
