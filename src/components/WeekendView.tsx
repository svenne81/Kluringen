import { useState, type FormEvent } from "react";
import { opensLabel } from "../game/calendar";
import type { Game } from "../game/useGame";
import { ShareCard } from "./ShareCard";

export function WeekendView({
  game,
  onBack,
  onToast,
}: {
  game: Game;
  onBack: () => void;
  onToast: (message: string) => void;
}) {
  const mystery = game.week.weekend;
  const [culprit, setCulprit] = useState("");
  const [alibi, setAlibi] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [shake, setShake] = useState(false);
  const solved = game.save.weekend.solved;

  function submit(event: FormEvent) {
    event.preventDefault();
    const result = game.submitWeekend(culprit, alibi);
    setFeedback(result.message);
    setShake(!result.ok);
  }

  const note =
    game.clues === 5
      ? "Alla fem ledtrådarna är upplåsta. De räcker för att peka ut en enda person."
      : game.clues === 0
        ? "Inga ledtrådar ännu. Vardagarnas kluringar låser upp dem, en i taget. Du kan ändå försöka."
        : `Du har ${game.clues} av 5 ledtrådar. Du kan lämna en slutsats ändå.`;

  return (
    <article className="puzzle">
      <button type="button" className="back" onClick={onBack}>
        Översikt
      </button>
      <p className="eyebrow">{mystery.kicker}</p>
      <h2>{mystery.title}</h2>
      {mystery.intro.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}

      <h3>Gästerna</h3>
      <ul className="suspects">
        {mystery.suspects.map((suspect) => (
          <li key={suspect.id}>
            <span className="initial" aria-hidden="true">
              {suspect.name.slice(0, 1)}
            </span>
            <span>
              <strong>{suspect.name}</strong>
              <small>{suspect.role}</small>
              <q>{suspect.claim}</q>
            </span>
          </li>
        ))}
      </ul>

      <section className="board" aria-labelledby="board-title">
        <div className="board-head">
          <h3 id="board-title">Bevistavla</h3>
          <p>{note}</p>
        </div>
        <ol className="clues">
          {game.week.days.map((puzzle, index) => {
            const open = game.save.days[puzzle.id].solved;
            return (
              <li key={puzzle.id} className={open ? "clue is-open" : "clue is-locked"} data-testid={`clue-${puzzle.id}`}>
                <p className="eyebrow">{open ? puzzle.weekday : `Ledtråd ${index + 1}`}</p>
                <h4>{open ? puzzle.clueTitle : puzzle.weekday}</h4>
                <p>
                  {open
                    ? puzzle.clueText
                    : game.isLocked(puzzle.id)
                      ? `${opensLabel(puzzle.id)}. Ledtråden följer med ${puzzle.weekday.toLocaleLowerCase("sv-SE")}ens kluring.`
                      : `Låses upp när ${puzzle.weekday.toLocaleLowerCase("sv-SE")}ens kluring är löst.`}
                </p>
              </li>
            );
          })}
        </ol>
      </section>

      {game.isLocked("weekend") ? (
        <p className="hint">Helgmysteriet är låst i kalenderläget. Det öppnas på lördag.</p>
      ) : solved ? (
        <>
          <p className="feedback is-good" role="status" data-testid="weekend-solved">
            Fallet är löst. Löst på {game.save.weekend.attempts} försök.
          </p>
          <section className="solution">
            <h3>Beviskedjan</h3>
            {mystery.solution.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
          <ShareCard text={game.share} onToast={onToast} />
        </>
      ) : (
        <form className={shake ? "verdict shake" : "verdict"} onSubmit={submit}>
          <fieldset>
            <legend>Vem tog broschen?</legend>
            {mystery.suspects.map((suspect) => (
              <label key={suspect.id} className={culprit === suspect.id ? "choice is-on" : "choice"}>
                <input
                  type="radio"
                  name="culprit"
                  value={suspect.id}
                  checked={culprit === suspect.id}
                  onChange={() => {
                    setCulprit(suspect.id);
                    setShake(false);
                  }}
                />
                <span>
                  <strong>{suspect.name}</strong>
                  <small>{suspect.role}</small>
                </span>
              </label>
            ))}
          </fieldset>
          <fieldset>
            <legend>Hur spricker tjuvens alibi?</legend>
            {mystery.alibis.map((option) => (
              <label key={option.id} className={alibi === option.id ? "choice is-on" : "choice"}>
                <input
                  type="radio"
                  name="alibi"
                  value={option.id}
                  checked={alibi === option.id}
                  onChange={() => {
                    setAlibi(option.id);
                    setShake(false);
                  }}
                />
                <span>{option.text}</span>
              </label>
            ))}
          </fieldset>
          <p className="attempts">
            {game.save.weekend.attempts === 0 ? "Inga försök ännu" : `${game.save.weekend.attempts} försök`}
          </p>
          <button type="submit" className="primary" data-testid="weekend-submit" disabled={!culprit || !alibi}>
            Lämna slutsats
          </button>
          {feedback ? (
            <p className="feedback" role="status" data-testid="weekend-feedback">
              {feedback}
            </p>
          ) : null}
        </form>
      )}
    </article>
  );
}
