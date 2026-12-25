import { SITE_NAME, SITE_TAGLINE } from "../config/site";
import { isDayFailed, isWeekendFailed } from "../game/attempts";
import { opensLabel } from "../game/calendar";
import type { Game } from "../game/useGame";
import type { Slot } from "../game/types";
import { WEEKDAY_IDS } from "../game/types";
import { SiteNav } from "./SiteNav";

export type View =
  | { name: "home" }
  | { name: "day"; id: (typeof WEEKDAY_IDS)[number] }
  | { name: "weekend" }
  | { name: "privacy" }
  | { name: "about" }
  | { name: "contact" }
  | { name: "scoreboard" };

export function Masthead({
  game,
  view,
  onNavigate,
}: {
  game: Game;
  view: View;
  onNavigate: (view: View) => void;
}) {
  const slots: { id: Slot; short: string; label: string }[] = [
    ...game.week.days.map((day) => ({ id: day.id, short: day.short, label: day.weekday })),
    { id: "weekend", short: "Helg", label: "Helgen" },
  ];

  return (
    <header className="mast">
      <div className="mast-top">
        <div>
          <p className="issue">
            {game.week.season} · {game.week.title}
          </p>
          <h1 className="wordmark">{SITE_NAME}</h1>
        </div>
      </div>
      <p className="tagline">{SITE_TAGLINE}</p>
      <SiteNav view={view} onNavigate={onNavigate} />
      <div className="ruleset" aria-hidden="true">
        <span />
        <span />
      </div>
      <p className="meta">
        <span className="streak" data-testid="streak">
          Svit {game.streak}
          <span className="sr">. Räknas för vardagskluringar lösta på rätt dag i rad.</span>
        </span>
        <span aria-hidden="true">·</span>
        <span>
          {game.clues} av 5 ledtrådar
        </span>
      </p>
      <p className="status" data-testid="mode-status" data-day={game.weekdayId} data-week={game.week.id}>
        {game.status}
      </p>
      <ol className="rail" aria-label="Veckans gång">
        {slots.map((slot) => {
          const solved = slot.id === "weekend" ? game.progress.weekend.solved : game.progress.days[slot.id].solved;
          const failed =
            slot.id === "weekend" ? isWeekendFailed(game.progress.weekend) : isDayFailed(game.progress.days[slot.id]);
          const locked = game.isLocked(slot.id);
          const current =
            (view.name === "day" && view.id === slot.id) || (view.name === "weekend" && slot.id === "weekend");
          const state = solved ? "löst" : failed ? "låst efter misslyckade försök" : locked ? opensLabel(slot.id) : "öppen";
          return (
            <li key={slot.id}>
              <button
                type="button"
                className={solved ? "is-solved" : failed ? "is-failed" : locked ? "is-locked" : "is-open"}
                disabled={locked}
                aria-current={current ? "page" : undefined}
                aria-label={`${slot.label}, ${state}`}
                onClick={() => onNavigate(slot.id === "weekend" ? { name: "weekend" } : { name: "day", id: slot.id })}
              >
                <span className="dot" aria-hidden="true">
                  {solved ? "✓" : failed ? "×" : locked ? "•" : ""}
                </span>
                <span className="rail-label">{slot.short}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </header>
  );
}
