import { weekRangeLabel } from "../game/calendar";
import type { Game } from "../game/useGame";

export function Archive({
  game,
  onPick,
}: {
  game: Game;
  onPick: () => void;
}) {
  return (
    <section className="archive" aria-labelledby="archive-title" data-testid="archive">
      <h2 id="archive-title">Arkiv</h2>
      <p>
        {game.save.testMode
          ? "Testläge: alla veckor 1–4 går att öppna."
          : "Spela den aktuella veckan eller ta igen en tidigare. Kommande veckor öppnas på måndagen."}
      </p>
      <ul className="archive-list">
        {game.weeks.map((week) => {
          const unlocked = game.weekUnlocked(week.id);
          const current = game.week.id === week.id;
          const progress = game.save.weeks[week.id];
          const solvedDays = week.days.filter((day) => progress?.days[day.id].solved).length;
          return (
            <li key={week.id}>
              <button
                type="button"
                className={`archive-card${current ? " is-current" : ""}`}
                data-testid={`archive-${week.id}`}
                disabled={!unlocked}
                onClick={() => {
                  game.selectWeek(week.id);
                  onPick();
                }}
              >
                <span className="day-kicker">
                  <span>{week.season}</span>
                  <span>{current ? "Vald" : unlocked ? "Öppen" : "Låst"}</span>
                </span>
                <span className="day-title">{week.title}</span>
                <span className="day-detail">
                  {weekRangeLabel(week)}
                  {unlocked ? ` · ${solvedDays}/5 kluringar` : ""}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
