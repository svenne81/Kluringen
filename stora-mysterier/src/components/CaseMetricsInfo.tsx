import type { CaseMetrics } from "@/cases/case-metrics";
import { formatDifficulty, formatPlayTime } from "@/cases/case-metrics";
import type { Locale } from "@/i18n";

export function CaseMetricsInfo({
  metrics,
  locale,
  testId,
  detailed = false,
}: {
  metrics?: CaseMetrics;
  locale: Locale;
  testId: string;
  detailed?: boolean;
}) {
  if (!metrics) return null;
  const en = locale === "en";
  const difficulty = formatDifficulty(metrics.difficulty, locale);
  const time = formatPlayTime(metrics, locale);
  if (detailed) {
    return (
      <div className="case-metrics-detail" data-testid={testId}>
        <p className="case-metrics">
          <span>
            {en ? "Difficulty" : "Svårighetsgrad"}: <strong>{difficulty}</strong>
          </span>
          <span aria-hidden="true"> · </span>
          <span>
            {en ? "Estimated play time" : "Beräknad speltid"}: <strong>{time}</strong>
          </span>
        </p>
        <p className="case-metrics-note">
          {en
            ? "Play time is an estimate and varies with how much your group reads, listens, and discusses."
            : "Speltiden är en uppskattning och varierar beroende på hur länge ni läser, lyssnar och diskuterar."}
        </p>
      </div>
    );
  }
  return (
    <span className="case-metrics" data-testid={testId}>
      {en ? "Difficulty" : "Svårighet"}: {difficulty} · {time}
    </span>
  );
}
