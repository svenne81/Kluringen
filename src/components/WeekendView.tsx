import { useEffect, useRef, useState, type FormEvent } from "react";
import { ENABLE_PAID_CLUES } from "../config/monetization";
import { bonusStatusCopy, isDayFailed, isWeekendFailed, WEEKEND_MAX_ATTEMPTS } from "../game/attempts";
import { opensLabel } from "../game/calendar";
import type { Game } from "../game/useGame";
import { AffiliateCard } from "./AffiliateCard";
import { AttemptMeter } from "./AttemptMeter";
import { PaidResetOffer } from "./PaidResetOffer";
import type { ChallengePayload } from "../game/challenge";
import { formatDuration, formatShortDuration, usePuzzleTimer } from "../game/timer";
import { ChallengeBanner } from "./ChallengeBanner";
import { ShareCard } from "./ShareCard";

export function WeekendView({
  game,
  onBack,
  onToast,
  activeChallenge = null,
  onDismissChallenge,
}: {
  game: Game;
  onBack: () => void;
  onToast: (message: string) => void;
  activeChallenge?: ChallengePayload | null;
  onDismissChallenge?: () => void;
}) {
  const mystery = game.week.weekend;
  const [culprit, setCulprit] = useState("");
  const [alibi, setAlibi] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [shake, setShake] = useState(false);
  const solved = game.progress.weekend.solved;
  const failed = isWeekendFailed(game.progress.weekend);
  const solvedAnchor = useRef<HTMLDivElement>(null);
  const locked = game.isLocked("weekend");
  const timerRunning = game.timerEnabled && !locked && !solved && !failed;
  const { elapsed } = usePuzzleTimer(timerRunning, `${game.week.id}-weekend`);
  const showChallenge =
    activeChallenge !== null &&
    activeChallenge.weekId === game.week.id &&
    activeChallenge.slot === "weekend";

  useEffect(() => {
    if (solved || failed) solvedAnchor.current?.scrollIntoView({ block: "start" });
  }, [solved, failed]);

  function submit(event: FormEvent) {
    event.preventDefault();
    const solveSeconds = game.timerEnabled ? Math.max(1, elapsed) : undefined;
    const result = game.submitWeekend(culprit, alibi, solveSeconds);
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
      {!locked ? (
        <div className="timer-bar">
          <button
            type="button"
            className={game.timerEnabled ? "timer-toggle is-on" : "timer-toggle"}
            data-testid="timer-toggle"
            aria-pressed={game.timerEnabled}
            onClick={game.toggleTimer}
          >
            Tidtagning: {game.timerEnabled ? "På" : "Av"}
          </button>
          {timerRunning ? (
            <span className="timer-readout" data-testid="timer-readout" aria-live="off">
              {formatDuration(elapsed)}
            </span>
          ) : null}
        </div>
      ) : null}
      {showChallenge && activeChallenge && onDismissChallenge ? (
        <ChallengeBanner
          challenge={activeChallenge}
          solved={solved}
          ownAttempts={game.progress.weekend.attempts}
          ownSeconds={game.progress.weekend.solveSeconds}
          onDismiss={onDismissChallenge}
        />
      ) : null}
      {solved ? (
        <div ref={solvedAnchor} className="solved-now">
          <p className="feedback is-good" role="status" data-testid="weekend-solved">
            Fallet är löst. Löst på {game.progress.weekend.attempts} försök.
            {game.progress.weekend.solveSeconds ? (
              <>
                {" "}
                <span data-testid="solve-time">Tid: {formatShortDuration(game.progress.weekend.solveSeconds)}.</span>
              </>
            ) : null}
          </p>
          <ShareCard
            text={game.share}
            onToast={onToast}
            prominent
            weekId={game.week.id}
            shareType="week"
            challenge={{
              weekId: game.week.id,
              slot: "weekend",
              attempts: game.progress.weekend.attempts,
              seconds: game.progress.weekend.solveSeconds,
            }}
          />
          <AffiliateCard />
          <section className="solution">
            <h3>Beviskedjan</h3>
            {mystery.solution.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        </div>
      ) : failed ? (
        <div ref={solvedAnchor} className="solved-now">
          <p className="feedback" role="status" data-testid="weekend-failed">
            Fallet förblev olöst. Alla 5 försöken är använda och helgmysteriet är låst.
          </p>
          <AttemptMeter used={WEEKEND_MAX_ATTEMPTS} max={WEEKEND_MAX_ATTEMPTS} />
          <ShareCard text={game.share} onToast={onToast} prominent eyebrow="Olöst" weekId={game.week.id} shareType="week" />
          <PaidResetOffer failed />
        </div>
      ) : null}
      {mystery.intro.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}

      <h3>De inblandade</h3>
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
            const open = game.progress.days[puzzle.id].solved;
            const dayFailed = isDayFailed(game.progress.days[puzzle.id]);
            return (
              <li key={puzzle.id} className={open ? "clue is-open" : "clue is-locked"} data-testid={`clue-${puzzle.id}`}>
                <p className="eyebrow">{open ? puzzle.weekday : `Ledtråd ${index + 1}`}</p>
                <h4>{open ? puzzle.clueTitle : puzzle.weekday}</h4>
                <p>
                  {open
                    ? puzzle.clueText
                    : dayFailed
                      ? `Ingen ledtråd. ${puzzle.weekday.toLocaleLowerCase("sv-SE")}ens kluring låstes efter tre försök.`
                      : game.isLocked(puzzle.id)
                        ? `${opensLabel(puzzle.id)}. Ledtråden följer med ${puzzle.weekday.toLocaleLowerCase("sv-SE")}ens kluring.`
                        : `Låses upp när ${puzzle.weekday.toLocaleLowerCase("sv-SE")}ens kluring är löst.`}
                </p>
              </li>
            );
          })}
          <li
            className={game.bonusUnlocked ? "clue is-open is-bonus" : "clue is-locked is-bonus"}
            data-testid="clue-bonus"
          >
            <p className="eyebrow">{game.bonusUnlocked ? "Bonus" : "6:e bonusledtråd"}</p>
            <h4>{game.bonusUnlocked ? game.week.bonus.title : "Låst bonusledtråd"}</h4>
            {game.bonusUnlocked ? (
              <>
                <p className="bonus-cheer">{bonusStatusCopy(game.progress)}</p>
                <p>{game.week.bonus.text}</p>
              </>
            ) : (
              <p data-testid="bonus-status">{bonusStatusCopy(game.progress)}</p>
            )}
            <span hidden data-paid-clues={ENABLE_PAID_CLUES ? "on" : "off"} />
          </li>
        </ol>
      </section>

      {game.isLocked("weekend") ? (
        <p className="hint">Helgmysteriet är låst. Det öppnas på lördag.</p>
      ) : !solved && !failed ? (
        <form className={shake ? "verdict shake" : "verdict"} onSubmit={submit}>
          <fieldset>
            <legend>{mystery.question}</legend>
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
          <AttemptMeter used={game.progress.weekend.attempts} max={WEEKEND_MAX_ATTEMPTS} />
          <button type="submit" className="primary" data-testid="weekend-submit" disabled={!culprit || !alibi}>
            Lämna slutsats
          </button>
          {feedback ? (
            <p className="feedback" role="status" data-testid="weekend-feedback">
              {feedback}
            </p>
          ) : null}
        </form>
      ) : null}
    </article>
  );
}
