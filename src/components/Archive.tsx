import { useMemo, useState } from "react";
import { isWeekendFailed } from "../game/attempts";
import { isPlayable, weekRangeLabel } from "../game/calendar";
import { isoWeek, isoWeekLabel } from "../game/isoWeek";
import { computeStats } from "../game/stats";
import { weekSave } from "../game/storage";
import type { Game } from "../game/useGame";
import { WEEKDAY_IDS, type WeekPack } from "../game/types";

type StatusFilter = "all" | "unsolved" | "solved";
type TypeFilter = "all" | "weekday" | "weekend";

function matchesQuery(week: WeekPack, query: string): boolean {
  if (!query) return true;
  const iso = isoWeek(week.monday);
  const full = query.match(/^(\d{4})[\s-]*(?:v|w)\.?\s*(\d{1,2})$/);
  if (full) return Number(full[1]) === iso.year && Number(full[2]) === iso.week;
  const short = query.match(/^(?:v\.?|vecka\s+)\s*(\d{1,2})$/);
  if (short) {
    const n = Number(short[1]);
    const legacyNumber = Number(week.id.replace(/^v/, ""));
    // Matcha både den nya kalenderveckan och den tidigare numreringen.
    return n === iso.week || n === legacyNumber;
  }
  const hay = [
    week.id,
    "v." + week.id.replace(/^v/, ""),
    isoWeekLabel(week.monday, "en"),
    week.title,
    week.season,
    week.label,
    week.weekend.title,
    ...week.days.map((day) => day.title),
  ]
    .join(" ")
    .toLocaleLowerCase("sv-SE");
  return hay.includes(query);
}

export function Archive({
  game,
  onPick,
}: {
  game: Game;
  onPick: () => void;
}) {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");
  const [query, setQuery] = useState("");

  const now = new Date();
  const stats = useMemo(
    () => computeStats(game.save, now, game.preview, game.weeks),
    [game.save, game.preview, game.weeks],
  );

  // Framtidsspärr: visa endast redan publicerade veckor i normalt läge.
  const visibleWeeks = useMemo(
    () => game.weeks.filter((week) => game.weekUnlocked(week.id)),
    [game.weeks, game.preview],
  );

  const normalizedQuery = query.trim().toLocaleLowerCase("sv-SE");

  const filteredWeeks = useMemo(() => {
    return visibleWeeks.filter((week) => {
      if (!matchesQuery(week, normalizedQuery)) return false;

      const progress = weekSave(game.save, week.id);
      const solvedDays = WEEKDAY_IDS.filter((id) => progress.days[id].solved).length;
      const weekendOpen = isPlayable(week, "weekend", game.preview, now);
      const weekendSolved = progress.weekend.solved;

      if (typeFilter === "weekend" && !weekendOpen) return false;

      if (statusFilter === "solved") {
        if (typeFilter === "weekday") return solvedDays === WEEKDAY_IDS.length;
        if (typeFilter === "weekend") return weekendSolved;
        return solvedDays === WEEKDAY_IDS.length && weekendSolved;
      }

      if (statusFilter === "unsolved") {
        if (typeFilter === "weekday") return solvedDays < WEEKDAY_IDS.length;
        if (typeFilter === "weekend") return !weekendSolved;
        return solvedDays < WEEKDAY_IDS.length || (weekendOpen && !weekendSolved);
      }

      return true;
    });
  }, [visibleWeeks, normalizedQuery, game.save, game.preview, statusFilter, typeFilter]);

  const progressPct =
    stats.totalUnlocked > 0 ? Math.min(100, Math.round((stats.totalSolved / stats.totalUnlocked) * 100)) : 0;

  return (
    <section className="archive" aria-labelledby="archive-title" data-testid="archive">
      <div className="archive-head">
        <div>
          <h2 id="archive-title">Arkiv</h2>
          <p>
            {game.preview
              ? `Förhandsvisning: alla ${visibleWeeks.length} veckor går att öppna.`
              : "Spela den aktuella veckan eller ta igen tidigare publicerade fall. Kommande veckor öppnas på måndagen."}
          </p>
        </div>
      </div>

      <div className="archive-progress" data-testid="archive-progress">
        <div className="archive-progress-row">
          <span>
            <strong>{stats.totalSolved}</strong> av <strong>{stats.totalUnlocked}</strong> tillgängliga fall lösta
          </span>
          <span>{progressPct} %</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
      </div>

      <div className="archive-controls">
        <label className="archive-search-wrap">
          <span className="sr">Sök i arkivet på titel eller miljö</span>
          <input
            type="search"
            className="archive-search"
            data-testid="archive-search"
            value={query}
            placeholder="Sök på titel, miljö eller vecka…"
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>

        <div className="filter-row" role="group" aria-label="Filtrera på status">
          {(
            [
              ["all", "Alla"],
              ["unsolved", "Olösta"],
              ["solved", "Lösta"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              className={`filter-pill${statusFilter === value ? " is-active" : ""}`}
              data-testid={`archive-filter-${value}`}
              aria-pressed={statusFilter === value}
              onClick={() => setStatusFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="filter-row" role="group" aria-label="Filtrera på typ">
          {(
            [
              ["all", "Alla typer"],
              ["weekday", "Vardagspussel"],
              ["weekend", "Helgmysterier"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              className={`filter-pill${typeFilter === value ? " is-active" : ""}`}
              data-testid={`archive-type-${value}`}
              aria-pressed={typeFilter === value}
              onClick={() => setTypeFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {filteredWeeks.length === 0 ? (
        <p className="archive-empty" data-testid="archive-empty">
          Inga publicerade veckor matchar ditt filter.
        </p>
      ) : (
        <ul className="archive-list">
          {filteredWeeks.map((week) => {
            const current = game.week.id === week.id;
            const progress = weekSave(game.save, week.id);
            const solvedDays = week.days.filter((day) => progress.days[day.id].solved).length;
            const weekendSolved = progress.weekend.solved;
            const weekendFailed = isWeekendFailed(progress.weekend);
            const weekendOpen = isPlayable(week, "weekend", game.preview, now);
            const fullySolved = solvedDays === WEEKDAY_IDS.length && weekendSolved;

            let badge = "Olöst";
            let badgeClass = "archive-badge";
            if (fullySolved) {
              badge = "Komplett";
              badgeClass = "archive-badge is-solved";
            } else if (solvedDays > 0 || weekendSolved) {
              badge = "Pågår";
              badgeClass = "archive-badge is-progress";
            }

            const weekendLabel = weekendSolved
              ? `Mysterium löst (${progress.weekend.attempts} försök)`
              : weekendFailed
                ? "Mysterium misslyckat"
                : weekendOpen
                  ? "Mysterium öppet"
                  : "Mysterium öppnas på lördag";

            return (
              <li key={week.id}>
                <button
                  type="button"
                  className={`archive-card${current ? " is-current" : ""}${fullySolved ? " is-solved" : ""}`}
                  data-testid={`archive-${week.id}`}
                  onClick={() => {
                    game.selectWeek(week.id);
                    onPick();
                  }}
                >
                  <span className="day-kicker">
                    <span>
                      {week.season} · {weekRangeLabel(week)}
                    </span>
                    <span className={badgeClass}>{current ? `Vald · ${badge}` : badge}</span>
                  </span>
                  <span className="day-title">{week.title}</span>
                  <span className="day-detail">
                    {typeFilter === "weekend"
                      ? `${week.weekend.title} · ${weekendLabel}`
                      : typeFilter === "weekday"
                        ? `${solvedDays}/5 vardagspussel lösta`
                        : `${solvedDays}/5 vardagspussel · ${weekendLabel}`}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
