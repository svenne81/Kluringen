import {
  challengeSlotLabel,
  compareChallenge,
  formatChallengeScore,
  type ChallengePayload,
} from "../game/challenge";

export function ChallengeBanner({
  challenge,
  solved,
  ownAttempts,
  ownSeconds,
  onDismiss,
}: {
  challenge: ChallengePayload;
  solved: boolean;
  ownAttempts: number;
  ownSeconds?: number;
  onDismiss: () => void;
}) {
  const sender = challenge.name ?? "Din vän";
  const scoreText = formatChallengeScore(challenge.attempts, challenge.seconds);
  const slotLabel = challengeSlotLabel(challenge.slot);
  const comparison = solved ? compareChallenge(challenge, { attempts: ownAttempts, seconds: ownSeconds }) : null;

  return (
    <aside
      className={comparison ? `challenge-banner is-${comparison.outcome}` : "challenge-banner"}
      role="status"
      aria-label="Utmaning från en vän"
      data-testid="challenge-banner"
    >
      <div className="challenge-banner-head">
        <p className="eyebrow">Utmaning</p>
        <button
          type="button"
          className="text-button challenge-dismiss"
          onClick={onDismiss}
          aria-label="Stäng utmaning"
        >
          Stäng
        </button>
      </div>
      {comparison ? (
        <div data-testid="challenge-comparison">
          <p className="challenge-headline">{comparison.headline}</p>
          <p className="challenge-detail">{comparison.detail}</p>
        </div>
      ) : (
        <div>
          <p className="challenge-headline">Du är utmanad!</p>
          <p className="challenge-detail">
            {sender} klarade {slotLabel} på <strong>{scoreText}</strong>. Kan du slå det?
          </p>
        </div>
      )}
    </aside>
  );
}
