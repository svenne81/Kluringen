import { useEffect, useRef, useState, type FormEvent } from "react";
import { hintWasUsed, isDayFailed, WEEKDAY_MAX_ATTEMPTS } from "../game/attempts";
import { normalize } from "../game/normalize";
import type { AnagramRow, Block, DailyPuzzle, DaySave } from "../game/types";
import type { SubmitResult } from "../game/types";
import { AttemptMeter } from "./AttemptMeter";
import { PaidResetOffer } from "./PaidResetOffer";
import type { ChallengePayload } from "../game/challenge";
import { formatDuration, formatShortDuration, usePuzzleTimer } from "../game/timer";
import { ChallengeBanner } from "./ChallengeBanner";
import { ShareCard } from "./ShareCard";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

function AnagramBoard({ rows, letterIndex = 2 }: { rows: AnagramRow[]; letterIndex?: number }) {
  const [drafts, setDrafts] = useState<string[]>(() => rows.map(() => ""));
  const letters = rows.map((row, index) => {
    const value = normalize(drafts[index] ?? "");
    return value === row.answer ? Array.from(row.answer)[letterIndex].toLocaleUpperCase("sv-SE") : "";
  });
  const slotLabel = letterIndex === 4 ? "Sista bokstäverna" : "Tredje bokstäverna";

  return (
    <div className="anagrams">
      <ol>
        {rows.map((row, index) => {
          const value = normalize(drafts[index] ?? "");
          const near = row.near.find((item) => item.word === value);
          const note =
            value === row.answer ? "Stämmer." : near ? near.message : value.length >= 5 ? "Inte det ordet." : "";
          return (
            <li key={row.scramble}>
              <p className="scramble">
                <span>{index + 1}</span>
                {row.scramble}
              </p>
              <p className="clue-line">{row.clue}</p>
              <label className="scratch">
                <span className="sr">Ord {index + 1}, anagram av {row.scramble}</span>
                <input
                  value={drafts[index]}
                  maxLength={24}
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  enterKeyHint="next"
                  placeholder="Fem bokstäver"
                  onChange={(event) => {
                    const next = drafts.slice();
                    next[index] = event.target.value;
                    setDrafts(next);
                  }}
                />
                <b aria-hidden="true">{letters[index] || "·"}</b>
              </label>
              {note ? <p className={`scratch-note${value === row.answer ? " is-good" : ""}`}>{note}</p> : null}
            </li>
          );
        })}
      </ol>
      <p className="slots" aria-label={slotLabel}>
        {letters.map((letter, index) => (
          <span key={index} className={letter ? "is-on" : ""}>
            {letter || "·"}
          </span>
        ))}
      </p>
    </div>
  );
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        if (block.type === "p") return <p key={index}>{block.text}</p>;
        if (block.type === "rules") {
          return (
            <ul key={index} className="rules">
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }
        if (block.type === "quotes") {
          return (
            <ul key={index} className="quotes">
              {block.lines.map((line) => (
                <li key={line.speaker}>
                  <span>{line.speaker}</span>
                  <q>{line.text}</q>
                </li>
              ))}
            </ul>
          );
        }
        if (block.type === "ol") {
          return (
            <ol key={index} className="steps">
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          );
        }
        if (block.type === "compounds") {
          return (
            <ul key={index} className="compounds">
              {block.words.map((word) => (
                <li key={word}>
                  <span>{word}</span>
                  <span aria-hidden="true">+</span>
                  <span className="blank">____</span>
                </li>
              ))}
            </ul>
          );
        }
        if (block.type === "example") {
          return (
            <p key={index} className="example">
              <span>{block.from}</span>
              <span aria-hidden="true">→</span>
              <strong>{block.to}</strong>
            </p>
          );
        }
        if (block.type === "cipher") {
          return (
            <p key={index} className="cipher" aria-label="Meddelandet">
              {block.numbers.map((number, numberIndex) => (
                <span key={`${number}-${numberIndex}`}>{number}</span>
              ))}
            </p>
          );
        }
        if (block.type === "alphabet") {
          return (
            <div key={index} className="alphabet" aria-label="Alfabetet, A är 1">
              {ALPHABET.map((letter, letterIndex) => (
                <span key={letter}>
                  <b>{letter}</b>
                  {letterIndex + 1}
                </span>
              ))}
            </div>
          );
        }
        return <AnagramBoard key={index} rows={block.rows} letterIndex={block.letterIndex} />;
      })}
    </>
  );
}

export function DailyView({
  puzzle,
  progress,
  clueNumber,
  share,
  weekId,
  bonusNote,
  onBack,
  onHint,
  onSubmit,
  onNext,
  nextLabel,
  onToast,
  locked = false,
  timerEnabled = false,
  onToggleTimer,
  activeChallenge = null,
  onDismissChallenge,
}: {
  puzzle: DailyPuzzle;
  progress: DaySave;
  clueNumber: number;
  share: string;
  weekId: string;
  bonusNote: string;
  onBack: () => void;
  onHint: () => void;
  onSubmit: (raw: string, solveSeconds?: number) => SubmitResult;
  onNext: (() => void) | null;
  nextLabel: string | null;
  onToast: (message: string) => void;
  locked?: boolean;
  timerEnabled?: boolean;
  onToggleTimer?: () => void;
  activeChallenge?: ChallengePayload | null;
  onDismissChallenge?: () => void;
}) {
  const [value, setValue] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [shake, setShake] = useState(false);
  const [hintOpen, setHintOpen] = useState(hintWasUsed(progress));
  const shareAnchor = useRef<HTMLDivElement>(null);
  const failed = isDayFailed(progress);
  const timerRunning = timerEnabled && !locked && !progress.solved && !failed;
  const { elapsed } = usePuzzleTimer(timerRunning, `${weekId}-${puzzle.id}`);
  const showChallenge =
    activeChallenge !== null &&
    activeChallenge.weekId === weekId &&
    activeChallenge.slot === puzzle.id;

  useEffect(() => {
    if (progress.solved || failed) shareAnchor.current?.scrollIntoView({ block: "start" });
  }, [progress.solved, failed]);

  function submit(event: FormEvent) {
    event.preventDefault();
    const solveSeconds = timerEnabled ? Math.max(1, elapsed) : undefined;
    const result = onSubmit(value, solveSeconds);
    setFeedback(result.message);
    setShake(!result.ok);
  }

  return (
    <article className="puzzle">
      <button type="button" className="back" onClick={onBack}>
        Översikt
      </button>
      <p className="eyebrow">
        {puzzle.weekday} · {puzzle.kind}
      </p>
      <h2>{puzzle.title}</h2>
      {onToggleTimer && !locked ? (
        <div className="timer-bar">
          <button
            type="button"
            className={timerEnabled ? "timer-toggle is-on" : "timer-toggle"}
            data-testid="timer-toggle"
            aria-pressed={timerEnabled}
            onClick={onToggleTimer}
          >
            Tidtagning: {timerEnabled ? "På" : "Av"}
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
          solved={progress.solved}
          ownAttempts={progress.attempts}
          ownSeconds={progress.solveSeconds}
          onDismiss={onDismissChallenge}
        />
      ) : null}

      {locked && !progress.solved && !failed ? (
        <p className="hint">{puzzle.weekday} är låst. Kom tillbaka när dagen har infallit.</p>
      ) : progress.solved ? (
        <>
          <p className="feedback is-good" role="status">
            Rätt. Löst på {progress.attempts} försök
            {progress.onTime ? " på rätt dag." : " i efterhand."}
            {progress.solveSeconds ? (
              <>
                {" "}
                <span data-testid="solve-time">Tid: {formatShortDuration(progress.solveSeconds)}.</span>
              </>
            ) : null}
          </p>
          <p className="hint" data-testid="solve-bonus-note">
            {progress.onTime && progress.attempts === 1 && !hintWasUsed(progress)
              ? "Första försöket på rätt dag utan hjälpledtråd. Det räknas mot veckans 6:e bonusledtråd."
              : bonusNote}
          </p>
          <p className="reveal">{puzzle.reveal}</p>
          <div ref={shareAnchor} className="share-anchor">
            <ShareCard
              text={share}
              onToast={onToast}
              prominent
              weekId={weekId}
              shareType="day"
              challenge={{
                weekId,
                slot: puzzle.id,
                attempts: progress.attempts,
                seconds: progress.solveSeconds,
              }}
            />
          </div>
          <section className="clue-card" data-testid={`unlocked-${puzzle.id}`}>
            <p className="eyebrow">
              <span className="seal">Upplåst</span>
              Ledtråd {clueNumber} av 5
            </p>
            <h3>{puzzle.clueTitle}</h3>
            <p>{puzzle.clueText}</p>
          </section>
          <div className="actions">
            {onNext && nextLabel ? (
              <button type="button" className="primary" onClick={onNext}>
                {nextLabel}
              </button>
            ) : null}
            <button type="button" className="ghost" onClick={onBack}>
              Till översikten
            </button>
          </div>
          <details className="review">
            <summary>Visa pusslet igen</summary>
            <Blocks blocks={puzzle.blocks} />
          </details>
        </>
      ) : failed ? (
        <>
          <p className="feedback" role="status" data-testid="day-failed">
            Alla 3 försöken är använda. Dagens kluring är låst och ingen ledtråd låses upp för den här dagen.
          </p>
          <AttemptMeter used={WEEKDAY_MAX_ATTEMPTS} max={WEEKDAY_MAX_ATTEMPTS} />
          <div ref={shareAnchor} className="share-anchor">
            <ShareCard text={share} onToast={onToast} prominent eyebrow="Olöst" weekId={weekId} shareType="day" />
          </div>
          <PaidResetOffer failed />
          <div className="actions">
            {onNext && nextLabel ? (
              <button type="button" className="primary" onClick={onNext}>
                {nextLabel}
              </button>
            ) : null}
            <button type="button" className="ghost" onClick={onBack}>
              Till översikten
            </button>
          </div>
          <details className="review">
            <summary>Visa pusslet igen</summary>
            <Blocks blocks={puzzle.blocks} />
          </details>
        </>
      ) : (
        <>
          <Blocks blocks={puzzle.blocks} />
          <div className="hint-row">
            <button
              type="button"
              className="ghost"
              data-testid="hint-button"
              aria-expanded={hintOpen}
              onClick={() => {
                setHintOpen((open) => !open);
                onHint();
              }}
            >
              {hintOpen ? "Dölj ledtråd" : "Ledtråd"}
            </button>
            <AttemptMeter used={progress.attempts} max={WEEKDAY_MAX_ATTEMPTS} />
          </div>
          <p className="hint-warning" data-testid="hint-bonus-warning">
            Att visa ledtråd tar bort chansen på veckans 6:e bonusledtråd. Dagens vanliga ledtråd går fortfarande att låsa upp.
          </p>
          {hintOpen ? <p className="hint">{puzzle.hint}</p> : null}
          <form className={shake ? "answer shake" : "answer"} onSubmit={submit}>
            <label htmlFor="answer">{puzzle.answerLabel}</label>
            <input
              id="answer"
              data-testid="answer-input"
              value={value}
              maxLength={80}
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="send"
              placeholder={puzzle.placeholder}
              onChange={(event) => {
                setValue(event.target.value);
                setShake(false);
              }}
            />
            <button type="submit" className="primary" data-testid="submit-answer" disabled={!value.trim()}>
              Svara
            </button>
          </form>
          {feedback ? (
            <p className="feedback" role="status" data-testid="feedback">
              {feedback}
            </p>
          ) : null}
        </>
      )}
    </article>
  );
}
