import { opensLabel } from "../game/calendar";
import type { Game } from "../game/useGame";
import { WEEKDAY_IDS, type Slot } from "../game/types";
import { ShareCard } from "./ShareCard";
import type { View } from "./Masthead";

function firstUnsolved(game: Game): Slot | null {
  for (const id of WEEKDAY_IDS) {
    if (!game.progress.days[id].solved) return id;
  }
  if (!game.progress.weekend.solved) return "weekend";
  return null;
}

export function HomeView({
  game,
  onNavigate,
  onToast,
}: {
  game: Game;
  onNavigate: (view: View) => void;
  onToast: (message: string) => void;
}) {
  const next = firstUnsolved(game);
  const showShare = game.clues > 0 || game.progress.weekend.solved;

  let hero: { eyebrow: string; title: string; text: string; cta?: string; go?: () => void };
  if (!next) {
    hero = {
      eyebrow: game.week.season,
      title: "Veckan är löst",
      text: "Fem ledtrådar och helgens deckarmysterium. Dela resultatet, eller välj en annan vecka i arkivet.",
    };
  } else if (game.isLocked(next)) {
    const label = next === "weekend" ? "Helgen" : game.week.days.find((day) => day.id === next)?.weekday;
    hero = {
      eyebrow: "Kalenderläge",
      title: `${label} är låst`,
      text: `${opensLabel(next)}. Missade dagar går att ta igen. Det som redan är löst ligger kvar.`,
    };
  } else if (next === "weekend") {
    hero = {
      eyebrow: "Veckans deckarmysterium",
      title: game.week.weekend.title,
      text:
        game.clues === 5
          ? "Alla fem ledtrådarna är upplåsta. Bevistavlan räcker för ett enda svar."
          : `Du har ${game.clues} av 5 ledtrådar. Fallet går att pröva ändå.`,
      cta: "Öppna fallet",
      go: () => onNavigate({ name: "weekend" }),
    };
  } else {
    const puzzle = game.week.days.find((day) => day.id === next)!;
    const catchUp = !game.save.testMode && game.weekdayId !== puzzle.id;
    hero = {
      eyebrow: `Dagens kluring · ${puzzle.kind}`,
      title: puzzle.title,
      text: catchUp
        ? `${puzzle.weekday} kan tas igen. En ledtråd till helgmysteriet väntar när svaret stämmer.`
        : `${puzzle.weekday}. En ledtråd till helgmysteriet väntar när svaret stämmer.`,
      cta: `Spela ${puzzle.weekday.toLocaleLowerCase("sv-SE")}`,
      go: () => onNavigate({ name: "day", id: puzzle.id }),
    };
  }

  return (
    <div className="stack">
      {!game.save.introDismissed ? (
        <aside className="intro" data-testid="intro-banner">
          <p>
            Lös en kluring mån–fre för att samla 5 ledtrådar – lös helgens deckarmysterium på lördag!
          </p>
          <button
            type="button"
            className="intro-close"
            data-testid="dismiss-intro"
            aria-label="Stäng introduktionen"
            onClick={() => game.dismissIntro()}
          >
            Stäng
          </button>
        </aside>
      ) : null}

      <section className="hero">
        <p className="eyebrow">{hero.eyebrow}</p>
        <h2>{hero.title}</h2>
        <p>{hero.text}</p>
        {hero.cta && hero.go ? (
          <button type="button" className="primary" onClick={hero.go}>
            {hero.cta}
          </button>
        ) : null}
      </section>

      <ul className="day-list">
        {game.week.days.map((puzzle) => {
          const progress = game.progress.days[puzzle.id];
          const locked = game.isLocked(puzzle.id);
          const detail = progress.solved
            ? progress.onTime
              ? `Löst på rätt dag · ${progress.attempts} försök`
              : `Löst i efterhand · ${progress.attempts} försök`
            : locked
              ? opensLabel(puzzle.id)
              : progress.attempts > 0
                ? `${progress.attempts} försök`
                : "Öppen";
          return (
            <li key={puzzle.id}>
              <button
                type="button"
                className={`day-card${progress.solved ? " is-solved" : ""}`}
                data-testid={`day-${puzzle.id}`}
                disabled={locked}
                onClick={() => onNavigate({ name: "day", id: puzzle.id })}
              >
                <span className="day-kicker">
                  <span>{puzzle.weekday}</span>
                  <span>{puzzle.kind}</span>
                </span>
                <span className="day-title">{puzzle.title}</span>
                <span className="day-detail">{detail}</span>
              </button>
            </li>
          );
        })}
        <li>
          <button
            type="button"
            className={`day-card weekend${game.progress.weekend.solved ? " is-solved" : ""}`}
            data-testid="day-weekend"
            disabled={game.isLocked("weekend")}
            onClick={() => onNavigate({ name: "weekend" })}
          >
            <span className="day-kicker">
              <span>Lördag–söndag</span>
              <span>Mysterium</span>
            </span>
            <span className="day-title">{game.week.weekend.title}</span>
            <span className="day-detail">
              {game.progress.weekend.solved
                ? `Löst · ${game.progress.weekend.attempts} försök`
                : game.isLocked("weekend")
                  ? opensLabel("weekend")
                  : `${game.clues} av 5 ledtrådar`}
            </span>
          </button>
        </li>
      </ul>

      {showShare ? <ShareCard text={game.share} onToast={onToast} /> : null}
    </div>
  );
}
