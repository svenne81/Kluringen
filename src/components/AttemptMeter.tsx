import { remainingAttemptsLabel } from "../game/attempts";

export function AttemptMeter({
  used,
  max,
}: {
  used: number;
  max: number;
}) {
  const remaining = Math.max(0, max - used);
  return (
    <div className="attempt-meter" data-testid="attempt-meter">
      <p className="attempts">{remainingAttemptsLabel(remaining, max)}</p>
      <ol className="attempt-pips" aria-hidden="true">
        {Array.from({ length: max }, (_, index) => (
          <li key={index} className={index < used ? "is-used" : "is-left"} />
        ))}
      </ol>
    </div>
  );
}
