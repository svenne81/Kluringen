import { opensLabel } from "../game/calendar";
import type { Game } from "../game/useGame";
import type { Slot } from "../game/types";
import { WEEKDAY_IDS } from "../game/types";

export type View =
  | { name: "home" }
  | { name: "day"; id: (typeof WEEKDAY_IDS)[number] }
  | { name: "weekend" };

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
          <h1 className="wordmark">Kluringen</h1>
        </div>
        <button
          type="button"
          className="mode"
          role="switch"
          aria-checked={game.save.testMode}
          data-testid="testmode-switch"
          onClick={() => game.setTestMode(!game.save.testMode)}
        >
          <span>{game.save.testMode ? "Testläge" : "Kalenderläge"}</span>
          <span className="knob" aria-hidden="true">
            <i />
          </span>
        </button>
      </div>
      <p className="tagline">Dagens kluring måndag–fredag. Veckans kluring på helgen.</p>
      <div className="ruleset" aria-hidden="true">
        <span />
        <span />
      </div>
      <p className="meta">
        <span className="streak">
          Svit {game.streak}
          <span className="sr">. Räknas från måndag utan att hoppa över en dag.</span>
        </span>
        <span aria-hidden="true">·</span>
        <span>
          {game.clues} av 5 ledtrådar
        </span>
      </p>
      <p className="status" data-testid="mode-status" data-day={game.weekdayId}>
        {game.status}
      </p>
      <ol className="rail" aria-label="Veckans gång">
        {slots.map((slot) => {
          const solved = slot.id === "weekend" ? game.save.weekend.solved : game.save.days[slot.id].solved;
          const locked = game.isLocked(slot.id);
          const current =
            (view.name === "day" && view.id === slot.id) || (view.name === "weekend" && slot.id === "weekend");
          const state = solved ? "löst" : locked ? opensLabel(slot.id) : "öppen";
          return (
            <li key={slot.id}>
              <button
                type="button"
                className={solved ? "is-solved" : locked ? "is-locked" : "is-open"}
                disabled={locked}
                aria-current={current ? "page" : undefined}
                aria-label={`${slot.label}, ${state}`}
                onClick={() => onNavigate(slot.id === "weekend" ? { name: "weekend" } : { name: "day", id: slot.id })}
              >
                <span className="dot" aria-hidden="true">
                  {solved ? "✓" : locked ? "•" : ""}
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
