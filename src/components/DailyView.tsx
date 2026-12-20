import { useEffect, useRef, useState, type FormEvent } from "react";
import { normalize } from "../game/normalize";
import type { AnagramRow, Block, DailyPuzzle, DaySave } from "../game/types";
import type { SubmitResult } from "../game/types";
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
  onBack,
  onHint,
  onSubmit,
  onNext,
  nextLabel,
  onToast,
  locked = false,
}: {
  puzzle: DailyPuzzle;
  progress: DaySave;
  clueNumber: number;
  share: string;
  onBack: () => void;
  onHint: () => void;
  onSubmit: (raw: string) => SubmitResult;
  onNext: (() => void) | null;
  nextLabel: string | null;
  onToast: (message: string) => void;
  locked?: boolean;
}) {
  const [value, setValue] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [shake, setShake] = useState(false);
  const [hintOpen, setHintOpen] = useState(progress.hintUsed);
  const shareAnchor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (progress.solved) shareAnchor.current?.scrollIntoView({ block: "start" });
  }, [progress.solved]);

  function submit(event: FormEvent) {
    event.preventDefault();
    const result = onSubmit(value);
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

      {locked && !progress.solved ? (
        <p className="hint">{puzzle.weekday} är låst i kalenderläget. Kom tillbaka när dagen har infallit, eller slå på testläge längst ned.</p>
      ) : progress.solved ? (
        <>
          <p className="feedback is-good" role="status">
            Rätt. Löst på {progress.attempts} försök
            {progress.onTime ? " på rätt dag." : " i efterhand."}
          </p>
          <p className="reveal">{puzzle.reveal}</p>
          <div ref={shareAnchor} className="share-anchor">
            <ShareCard text={share} onToast={onToast} prominent />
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
      ) : (
        <>
          <Blocks blocks={puzzle.blocks} />
          <div className="hint-row">
            <button
              type="button"
              className="ghost"
              aria-expanded={hintOpen}
              onClick={() => {
                setHintOpen((open) => !open);
                onHint();
              }}
            >
              {hintOpen ? "Dölj ledtråd" : "Ledtråd"}
            </button>
            <p className="attempts">{progress.attempts === 0 ? "Inga försök ännu" : `${progress.attempts} försök`}</p>
          </div>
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
