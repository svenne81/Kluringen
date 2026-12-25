import { useMemo } from "react";
import { buildStatsShare, computeStats } from "../game/stats";
import type { Game } from "../game/useGame";

export function StatsPanel({
  game,
  onToast,
  onOpenScoreboard,
}: {
  game: Game;
  onToast: (message: string) => void;
  onOpenScoreboard?: () => void;
}) {
  const stats = useMemo(
    () => computeStats(game.save, new Date(), game.preview, game.weeks),
    [game.save, game.preview, game.weeks],
  );

  const progressPct =
    stats.totalUnlocked > 0 ? Math.min(100, Math.round((stats.totalSolved / stats.totalUnlocked) * 100)) : 0;

  async function copyStats() {
    const text = buildStatsShare(stats);
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        onToast("Statistiken är kopierad");
        return;
      }
    } catch {
      // Fall through to execCommand fallback below.
    }
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "true");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
      onToast("Statistiken är kopierad");
    } catch {
      onToast("Kunde inte kopiera statistiken");
    }
  }

  return (
    <section className="stats-panel" aria-labelledby="stats-title" data-testid="stats-panel">
      <div className="stats-head">
        <div>
          <p className="eyebrow">Din deckarlogg · sparas lokalt</p>
          <h2 id="stats-title">Deckarstatistik</h2>
        </div>
        <span className="rank-badge" data-testid="stats-rank">
          {stats.rank.title}
        </span>
      </div>

      <div className="stats-grid">
        <div className="stat-tile">
          <span className="stat-label">Nuvarande svit</span>
          <strong className="stat-value" data-testid="stats-current-streak">
            {stats.currentStreak}
          </strong>
          <span className="stat-sub" data-testid="stats-longest-streak">
            Längsta: {stats.longestStreak}
          </span>
        </div>

        <div className="stat-tile">
          <span className="stat-label">Vardagspussel</span>
          <strong className="stat-value" data-testid="stats-weekdays">
            {stats.solvedWeekdays}/{stats.totalUnlockedWeekdays}
          </strong>
          <span className="stat-sub">
            {stats.firstTryWeekdays} på 1:a försöket
          </span>
        </div>

        <div className="stat-tile">
          <span className="stat-label">Helgmysterier</span>
          <strong className="stat-value" data-testid="stats-weekends">
            {stats.solvedWeekends}/{stats.totalUnlockedWeekends}
          </strong>
          <span className="stat-sub">
            {stats.perfectWeeks} {stats.perfectWeeks === 1 ? "komplett vecka" : "kompletta veckor"}
          </span>
        </div>

        <div className="stat-tile">
          <span className="stat-label">Träffsäkerhet</span>
          <strong className="stat-value" data-testid="stats-accuracy">
            {stats.accuracyPercent === null ? "–" : `${stats.accuracyPercent} %`}
          </strong>
          <span className="stat-sub">
            {stats.totalSolved} av {stats.totalUnlocked} lösta
          </span>
        </div>
      </div>

      <div className="stats-progress" aria-label={`${stats.totalSolved} av ${stats.totalUnlocked} tillgängliga fall lösta`}>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
        <p className="stats-rank-note">
          {stats.rank.nextTitle
            ? `${stats.rank.remainingForNext} lösta fall kvar till ${stats.rank.nextTitle}.`
            : "Högsta deckargraden uppnådd!"}
        </p>
      </div>

      <div className="stats-actions">
        <button type="button" className="ghost" data-testid="copy-stats" onClick={copyStats}>
          Kopiera statistik
        </button>
        {onOpenScoreboard ? (
          <button type="button" className="text-button" data-testid="stats-scoreboard-link" onClick={onOpenScoreboard}>
            Se topplistan →
          </button>
        ) : null}
      </div>
    </section>
  );
}
