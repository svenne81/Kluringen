import { useEffect, useMemo, useRef, useState } from "react";
import type { CaseMapLocation, CaseMapLocationKind, CaseMapRouteMode } from "@/cases/types";
import type { RoomView } from "@/game/view";
import { t, useLocale, type Locale } from "@/i18n";

export interface ClockTimelinePoint {
  id: string;
  time: string;
  title: string;
  detail: string;
  unverified: boolean;
  sourceLabel: string | null;
  minutes: number;
  pct: number;
  hasConflict: boolean;
  lane: 0 | 1;
}

export interface ClockTimelineAnalysis {
  clockPoints: ClockTimelinePoint[];
  priorEvents: RoomView["timeline"];
  startMinutes: number;
  endMinutes: number;
  startLabel: string;
  endLabel: string;
  ticks: { minutes: number; label: string; pct: number }[];
  conflictClusterCount: number;
}

/** Parses first HH:MM (or HH.MM) timestamp from a string into minutes since 00:00. */
export function parseClockMinutes(raw: string): number | null {
  const match = raw.match(/\b([01]?\d|2[0-3])[:.]([0-5]\d)\b/);
  if (!match) return null;
  const hh = Number(match[1]);
  const mm = Number(match[2]);
  return hh * 60 + mm;
}

export function formatMinutesClock(totalMinutes: number): string {
  const normalized = ((totalMinutes % 1440) + 1440) % 1440;
  const hh = Math.floor(normalized / 60);
  const mm = normalized % 60;
  return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
}

/**
 * Analyzes room timeline events into a proportional horizontal clock axis,
 * handling past-midnight timestamps (e.g. 22:30 -> 01:15) and flagging
 * overlapping/conflicting timestamps (<= 5 min apart) so broken alibis stand out.
 */
export function analyzeClockTimeline(events: RoomView["timeline"]): ClockTimelineAnalysis {
  const rawClock: { event: RoomView["timeline"][number]; minutes: number }[] = [];
  const priorEvents: RoomView["timeline"] = [];

  for (const event of events) {
    const mins = parseClockMinutes(event.time);
    if (mins === null) {
      priorEvents.push(event);
    } else {
      rawClock.push({ event, minutes: mins });
    }
  }

  if (rawClock.length === 0) {
    return {
      clockPoints: [],
      priorEvents,
      startMinutes: 19 * 60,
      endMinutes: 23 * 60,
      startLabel: "19:00",
      endLabel: "23:00",
      ticks: [],
      conflictClusterCount: 0,
    };
  }

  // Handle evening cases with post-midnight timestamps (e.g., 22:30..01:15)
  const hasEvening = rawClock.some((item) => item.minutes >= 18 * 60);
  const adjusted = rawClock
    .map((item) => ({
      event: item.event,
      minutes: hasEvening && item.minutes < 5 * 60 ? item.minutes + 1440 : item.minutes,
    }))
    .sort((a, b) => a.minutes - b.minutes);

  const minM = adjusted[0]!.minutes;
  const maxM = adjusted[adjusted.length - 1]!.minutes;

  // Pad axis bounds cleanly to 15-minute boundaries
  let startMinutes = Math.floor((minM - 10) / 15) * 15;
  let endMinutes = Math.ceil((maxM + 10) / 15) * 15;
  if (endMinutes - startMinutes < 30) {
    startMinutes = Math.floor((minM - 15) / 15) * 15;
    endMinutes = startMinutes + 45;
  }
  const span = Math.max(15, endMinutes - startMinutes);

  // Detect conflict clusters: events within <= 5 minutes of an adjacent event
  const conflictFlags = new Array<boolean>(adjusted.length).fill(false);
  let conflictClusterCount = 0;
  let inCluster = false;
  for (let i = 0; i < adjusted.length; i++) {
    const prevDiff = i > 0 ? adjusted[i]!.minutes - adjusted[i - 1]!.minutes : Infinity;
    const nextDiff = i < adjusted.length - 1 ? adjusted[i + 1]!.minutes - adjusted[i]!.minutes : Infinity;
    const overlaps = prevDiff <= 5 || nextDiff <= 5;
    conflictFlags[i] = overlaps;
    if (overlaps && !inCluster) {
      conflictClusterCount += 1;
      inCluster = true;
    } else if (!overlaps) {
      inCluster = false;
    }
  }

  // Generate clean axis ticks (15, 30, or 60 min intervals depending on span)
  const step = span <= 90 ? 15 : span <= 210 ? 30 : 60;
  const ticks: { minutes: number; label: string; pct: number }[] = [];
  const firstTick = Math.ceil(startMinutes / step) * step;
  for (let m = firstTick; m <= endMinutes; m += step) {
    const pct = ((m - startMinutes) / span) * 100;
    ticks.push({ minutes: m, label: formatMinutesClock(m), pct });
  }

  const clockPoints: ClockTimelinePoint[] = adjusted.map((item, idx) => ({
    id: item.event.id,
    time: item.event.time,
    title: item.event.title,
    detail: item.event.detail,
    unverified: item.event.unverified,
    sourceLabel: item.event.sourceLabel,
    minutes: item.minutes,
    pct: Math.max(2, Math.min(98, ((item.minutes - startMinutes) / span) * 100)),
    hasConflict: conflictFlags[idx]!,
    lane: (idx % 2) as 0 | 1,
  }));

  return {
    clockPoints,
    priorEvents,
    startMinutes,
    endMinutes,
    startLabel: formatMinutesClock(startMinutes),
    endLabel: formatMinutesClock(endMinutes),
    ticks,
    conflictClusterCount,
  };
}

const KIND_STYLE: Record<CaseMapLocationKind, { color: string; bg: string; glyph: string }> = {
  crime: { color: "#e86854", bg: "#3b1714", glyph: "✕" },
  camera: { color: "#e2b857", bg: "#2e2412", glyph: "◉" },
  mast: { color: "#76b9de", bg: "#122634", glyph: "⌖" },
  ferry: { color: "#6ec4b2", bg: "#112b27", glyph: "⚓" },
  landmark: { color: "#efe2c4", bg: "#232a30", glyph: "◆" },
  hideout: { color: "#f08c5b", bg: "#361e12", glyph: "⚑" },
};

const ROUTE_DASH: Record<CaseMapRouteMode, string> = {
  walk: "4 5",
  car: "10 6",
  ferry: "7 5",
  train: "12 4 3 4",
  cablecar: "6 4",
};

const ROUTE_STROKE: Record<CaseMapRouteMode, string> = {
  walk: "rgba(239, 226, 196, 0.72)",
  car: "rgba(212, 174, 98, 0.85)",
  ferry: "rgba(110, 196, 178, 0.88)",
  train: "rgba(186, 208, 228, 0.85)",
  cablecar: "rgba(240, 165, 92, 0.88)",
};

function kindLegendLabel(kind: CaseMapLocationKind, locale: Locale): string {
  return t(`map.legend.${kind}`, undefined, locale);
}

function routeModeLabel(mode: CaseMapRouteMode, locale: Locale): string {
  return t(`map.mode.${mode}`, undefined, locale);
}

export function CaseMapTimeline({
  view,
  mode = "tv",
  onClearRemoteHighlight,
}: {
  view: RoomView;
  mode?: "tv" | "compact";
  onClearRemoteHighlight?: () => void;
}) {
  const [locale] = useLocale();
  const [localLocId, setSelectedLocId] = useState<string | null>(null);
  const [localPointId, setSelectedPointId] = useState<string | null>(null);
  const historyPushed = useRef(false);
  const scrollBeforeDetail = useRef<{ x: number; y: number } | null>(null);
  const remote = mode === "tv" ? view.tv.remote : undefined;
  const selectedLocId = remote?.highlightLocationId ?? localLocId;
  const selectedPointId = remote?.highlightPointId ?? localPointId;
  const remoteMap = remote?.map ?? { scale: 1, x: 0, y: 0 };
  const remoteClock = remote?.clock ?? { scale: 1, x: 0, y: 0 };
  const detailOpen = Boolean(selectedLocId || selectedPointId);

  function rememberScroll() {
    if (!scrollBeforeDetail.current) scrollBeforeDetail.current = { x: window.scrollX, y: window.scrollY };
  }
  function restoreScroll() {
    const pos = scrollBeforeDetail.current;
    scrollBeforeDetail.current = null;
    if (pos) window.requestAnimationFrame(() => window.scrollTo(pos.x, pos.y));
  }
  function backToMap() {
    setSelectedLocId(null);
    setSelectedPointId(null);
    if (mode === "tv" && remote && onClearRemoteHighlight) onClearRemoteHighlight();
    if (historyPushed.current) {
      historyPushed.current = false;
      window.history.back();
    }
    restoreScroll();
  }

  // Telefonens bakåtknapp / webbläsarens historik stänger detaljen och visar kartan igen.
  useEffect(() => {
    if (mode !== "compact") return;
    if (detailOpen && !historyPushed.current) {
      rememberScroll();
      window.history.pushState({ ...(window.history.state ?? {}), smMapDetail: true }, "");
      historyPushed.current = true;
    }
  }, [detailOpen, mode]);
  useEffect(() => {
    if (mode !== "compact") return;
    const onPop = () => {
      if (!historyPushed.current) return;
      historyPushed.current = false;
      setSelectedLocId(null);
      setSelectedPointId(null);
      restoreScroll();
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  const map = view.map;
  const timeline = useMemo(() => analyzeClockTimeline(view.timeline), [view.timeline]);

  const locById = useMemo(() => {
    const m = new Map<string, CaseMapLocation>();
    if (map) {
      for (const loc of map.locations) m.set(loc.id, loc);
    }
    return m;
  }, [map]);

  const selectedLoc = selectedLocId ? locById.get(selectedLocId) ?? null : null;
  const selectedPoint = selectedPointId
    ? timeline.clockPoints.find((p) => p.id === selectedPointId) ?? null
    : null;

  if (!map) {
    return (
      <section className={`case-map-shell mode-${mode}`}>
        <p className="case-map-empty">{t("map.empty", undefined, locale)}</p>
      </section>
    );
  }

  const visibleKinds = Array.from(new Set(map.locations.map((l) => l.kind)));

  return (
    <section
      className={`case-map-shell mode-${mode}`}
      data-testid={mode === "tv" ? "tv-case-map-timeline" : "phone-case-map-timeline"}
      aria-label={t("map.kicker", undefined, locale)}
    >
      {/* TOP 70%: Editorial Noir SVG Area Map */}
      <div className="case-map-stage">
        <div className="case-map-topbar">
          <div className="case-map-heading">
            <span className="kicker">{t("map.kicker", undefined, locale)}</span>
            <h2>{map.regionLabel}</h2>
          </div>
          <div className="case-map-badges">
            <span className="case-map-badge">
              {t("map.discoveredCount", { shown: map.locations.length, total: map.totalLocations }, locale)}
            </span>
            {map.routes.length > 0 ? (
              <span className="case-map-badge muted">
                {t("map.routesCount", { count: map.routes.length }, locale)}
              </span>
            ) : null}
          </div>
        </div>

        <div className="case-map-canvas-wrap">
          <div
            className="case-map-remote-viewport"
            data-testid={mode === "tv" ? "tv-map-viewport" : undefined}
            data-scale={remoteMap.scale}
            style={{
              transform: `translate(${-remoteMap.x * 50}%, ${-remoteMap.y * 50}%) scale(${remoteMap.scale})`,
              transformOrigin: "center center",
            }}
          >
          <svg
            className="case-map-svg"
            viewBox="0 0 1000 560"
            role="img"
            aria-label={map.regionLabel}
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <radialGradient id="noir-map-vignette" cx="50%" cy="50%" r="65%">
                <stop offset="0%" stopColor="#1b2934" />
                <stop offset="100%" stopColor="#0f1820" />
              </radialGradient>
              <pattern id="noir-map-grid" width="80" height="80" patternUnits="userSpaceOnUse">
                <path d="M 80 0 L 0 0 0 80" fill="none" stroke="rgba(212, 174, 98, 0.08)" strokeWidth="1" />
              </pattern>
            </defs>

            {/* Base cartographic parchment-slate surface */}
            <rect x="0" y="0" width="1000" height="560" fill="url(#noir-map-vignette)" />
            <rect x="0" y="0" width="1000" height="560" fill="url(#noir-map-grid)" />

            {/* Stylized water bodies */}
            {map.waterPaths.map((d, idx) => (
              <path
                key={`water-${idx}`}
                d={d}
                fill="#0b1f2e"
                stroke="rgba(118, 175, 206, 0.32)"
                strokeWidth="2"
              />
            ))}

            {/* Islands (closed Z contours) & stylized roads/bridges/walls (open contours) */}
            {map.contourPaths.map((d, idx) => {
              const isClosed = d.trim().toUpperCase().endsWith("Z");
              return isClosed ? (
                <path
                  key={`contour-${idx}`}
                  d={d}
                  fill="#1a2933"
                  stroke="rgba(212, 174, 98, 0.35)"
                  strokeWidth="2"
                />
              ) : (
                <path
                  key={`contour-${idx}`}
                  d={d}
                  fill="none"
                  stroke="rgba(212, 174, 98, 0.24)"
                  strokeWidth="3"
                  strokeDasharray="8 6"
                  strokeLinecap="round"
                />
              );
            })}

            {/* Water / sea / lake cartographic labels */}
            {map.waterLabels.map((wl, idx) => (
              <text
                key={`wl-${idx}`}
                x={wl.x}
                y={wl.y}
                transform={wl.rotate ? `rotate(${wl.rotate} ${wl.x} ${wl.y})` : undefined}
                textAnchor="middle"
                className="map-water-label"
              >
                {wl.text}
              </text>
            ))}

            {/* Compass rose (top-right) */}
            <g className="map-compass" transform="translate(942 58)" aria-hidden="true">
              <circle cx="0" cy="0" r="24" fill="rgba(12, 18, 24, 0.7)" stroke="rgba(212, 174, 98, 0.45)" strokeWidth="1.2" />
              <path d="M 0 -18 L 5 0 L 0 16 L -5 0 Z" fill="rgba(212, 174, 98, 0.35)" />
              <path d="M 0 -18 L 5 0 L -5 0 Z" fill="#d4ae62" />
              <path d="M -16 0 L 16 0" stroke="rgba(212, 174, 98, 0.4)" strokeWidth="1" />
              <text x="0" y="-28" textAnchor="middle" className="map-compass-n">
                {t("map.compassNorth", undefined, locale)}
              </text>
            </g>

            {/* Travel-time routes between visible locations */}
            {map.routes.map((route) => {
              const from = locById.get(route.from);
              const to = locById.get(route.to);
              if (!from || !to) return null;
              const mx = (from.x + to.x) / 2;
              const my = (from.y + to.y) / 2;
              const isHighlighted = selectedLocId === route.from || selectedLocId === route.to;
              const pillText = `${route.distanceLabel} · ${route.timeLabel}`;
              const pillWidth = Math.min(230, Math.max(84, pillText.length * 6.4 + 16));
              return (
                <g key={route.id} className={`map-route ${isHighlighted ? "highlighted" : ""}`}>
                  <line
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    stroke={ROUTE_STROKE[route.mode]}
                    strokeWidth={isHighlighted ? 3.2 : 2.2}
                    strokeDasharray={ROUTE_DASH[route.mode]}
                    strokeLinecap="round"
                  />
                  <g transform={`translate(${mx} ${my})`}>
                    <rect
                      x={-pillWidth / 2}
                      y={-11}
                      width={pillWidth}
                      height={22}
                      rx={11}
                      fill="rgba(12, 18, 24, 0.88)"
                      stroke={isHighlighted ? "#d4ae62" : "rgba(212, 174, 98, 0.42)"}
                      strokeWidth="1.1"
                    />
                    <text x="0" y="4" textAnchor="middle" className="map-route-label">
                      {pillText}
                    </text>
                  </g>
                </g>
              );
            })}

            {/* Location pins */}
            {map.locations.map((loc) => {
              const style = KIND_STYLE[loc.kind];
              const isSelected = selectedLocId === loc.id;
              const alignLeft = loc.x > 730;
              const labelX = alignLeft ? -22 : 22;
              const labelAnchor = alignLeft ? "end" : "start";
              const labelY = loc.y < 85 ? 26 : -6;
              return (
                <g
                  key={loc.id}
                  transform={`translate(${loc.x} ${loc.y})`}
                  className={`map-pin kind-${loc.kind} ${isSelected ? "selected" : ""}`}
                  onClick={() => setSelectedLocId((prev) => (prev === loc.id ? null : loc.id))}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedLocId((prev) => (prev === loc.id ? null : loc.id));
                    }
                  }}
                  aria-label={`${loc.label}${loc.sublabel ? ` — ${loc.sublabel}` : ""}`}
                >
                  {loc.kind === "crime" ? (
                    <circle cx="0" cy="0" r="24" className="map-crime-pulse" />
                  ) : null}
                  {isSelected ? (
                    <circle cx="0" cy="0" r="22" fill="none" stroke="#f6efe2" strokeWidth="2" strokeDasharray="4 3" />
                  ) : null}
                  <circle
                    cx="0"
                    cy="0"
                    r={loc.kind === "crime" ? 15 : 13}
                    fill={style.bg}
                    stroke={style.color}
                    strokeWidth={loc.kind === "crime" ? 3 : 2.2}
                    strokeDasharray={loc.kind === "hideout" ? "4 2" : undefined}
                  />
                  <text x="0" y="4.5" textAnchor="middle" fill={style.color} className="map-pin-glyph">
                    {style.glyph}
                  </text>
                  <text
                    x={labelX}
                    y={labelY}
                    textAnchor={labelAnchor}
                    className="map-pin-title"
                  >
                    {loc.label}
                  </text>
                  {loc.sublabel ? (
                    <text
                      x={labelX}
                      y={labelY + 15}
                      textAnchor={labelAnchor}
                      className="map-pin-sub"
                    >
                      {loc.sublabel}
                    </text>
                  ) : null}
                </g>
              );
            })}

            {/* Inner decorative map frame */}
            <rect
              x="8"
              y="8"
              width="984"
              height="544"
              rx="6"
              fill="none"
              stroke="rgba(212, 174, 98, 0.25)"
              strokeWidth="1.2"
              pointerEvents="none"
            />
          </svg>
          </div>

          {/* Interactive selected-pin floating card */}
          {selectedLoc ? (
            <aside className="map-pin-popover" role="status">
              <div className="map-pin-popover-head">
                <span className="map-kind-pill" style={{ borderColor: KIND_STYLE[selectedLoc.kind].color, color: KIND_STYLE[selectedLoc.kind].color }}>
                  {KIND_STYLE[selectedLoc.kind].glyph} {kindLegendLabel(selectedLoc.kind, locale)}
                </span>
                <button type="button" className="map-popover-close map-back-btn" data-testid="map-back-btn" onClick={backToMap}>
                  ← {t("map.backToMap", undefined, locale)}
                </button>
              </div>
              <strong>{selectedLoc.label}</strong>
              {selectedLoc.sublabel ? <p>{selectedLoc.sublabel}</p> : null}
              {(() => {
                const connected = map.routes.filter((r) => r.from === selectedLoc.id || r.to === selectedLoc.id);
                if (connected.length === 0) return null;
                return (
                  <ul className="map-popover-routes">
                    {connected.map((r) => {
                      const otherId = r.from === selectedLoc.id ? r.to : r.from;
                      const other = locById.get(otherId);
                      return (
                        <li key={r.id}>
                          <span>↔ {other?.label ?? otherId}</span>
                          <em>{r.distanceLabel} · {r.timeLabel} ({routeModeLabel(r.mode, locale)})</em>
                        </li>
                      );
                    })}
                  </ul>
                );
              })()}
            </aside>
          ) : null}
        </div>

        {/* Legend & hidden-pin hint bar */}
        <div className="case-map-legend">
          <div className="case-map-legend-items">
            {visibleKinds.map((kind) => (
              <span key={kind} className="case-map-legend-item">
                <i style={{ background: KIND_STYLE[kind].color }} aria-hidden="true" />
                {kindLegendLabel(kind, locale)}
              </span>
            ))}
          </div>
          <span className="case-map-hint">
            {map.hiddenLocationsCount > 0
              ? t("map.hiddenHint", undefined, locale)
              : t("map.allDiscovered", undefined, locale)}
          </span>
        </div>
      </div>

      {/* BOTTOM 30%: Horizontal Clock-Time Timeline */}
      <div className="case-clock-timeline">
        <div className="case-clock-head">
          <div className="case-clock-title-group">
            <span className="kicker">{t("map.timelineKicker", undefined, locale)}</span>
            {timeline.clockPoints.length > 0 ? (
              <strong className="case-clock-span">
                {t("map.timelineSpan", { start: timeline.startLabel, end: timeline.endLabel }, locale)}
              </strong>
            ) : null}
          </div>
          <div className="case-clock-meta">
            {timeline.conflictClusterCount > 0 ? (
              <span className="clock-conflict-pill">
                ⚠ {t("map.timelineConflictCount", { count: timeline.conflictClusterCount }, locale)}
              </span>
            ) : null}
            {timeline.priorEvents.length > 0 ? (
              <span className="clock-prior-pill">
                {t("map.timelinePrior", undefined, locale)}: {timeline.priorEvents.map((e) => `${e.time} ${e.title}`).join(" · ")}
              </span>
            ) : null}
          </div>
        </div>

        {timeline.clockPoints.length === 0 ? (
          <p className="case-clock-empty">{t("map.timelineEmpty", undefined, locale)}</p>
        ) : (
          <>
            {/* Horizontal clock axis bar */}
            <div
              className="clock-axis-wrap"
              role="list"
              aria-label={t("map.timelineKicker", undefined, locale)}
              data-testid={mode === "tv" ? "tv-clock-viewport" : undefined}
              data-scale={remoteClock.scale}
              style={{
                transform: `translate(${-remoteClock.x * 40}%, ${-remoteClock.y * 20}%) scale(${remoteClock.scale})`,
                transformOrigin: "center center",
              }}
            >
              <div className="clock-axis-line" />

              {/* Tick marks */}
              {timeline.ticks.map((tick) => (
                <div
                  key={`tick-${tick.minutes}`}
                  className="clock-axis-tick"
                  style={{ left: `${tick.pct}%` }}
                >
                  <span className="clock-tick-mark" />
                  <span className="clock-tick-label">{tick.label}</span>
                </div>
              ))}

              {/* Event markers along the axis */}
              {timeline.clockPoints.map((pt) => (
                <button
                  key={pt.id}
                  type="button"
                  role="listitem"
                  style={{ left: `${pt.pct}%` }}
                  className={`clock-node lane-${pt.lane} ${pt.hasConflict ? "conflict" : ""} ${pt.unverified ? "unverified" : ""} ${selectedPointId === pt.id ? "selected" : ""}`}
                  onClick={() => setSelectedPointId((prev) => (prev === pt.id ? null : pt.id))}
                  title={`${pt.time} — ${pt.title}`}
                >
                  <span className="clock-node-dot" />
                  <span className="clock-node-card">
                    <strong>{pt.time}</strong>
                    <span className="clock-node-title">{pt.title}</span>
                    {pt.hasConflict ? (
                      <em className="clock-node-tag conflict">{t("map.timelineConflict", undefined, locale)}</em>
                    ) : pt.unverified ? (
                      <em className="clock-node-tag unverified">{t("map.timelineUnverified", undefined, locale)}</em>
                    ) : null}
                  </span>
                </button>
              ))}
            </div>

            {selectedPoint ? (
              <div className="clock-selected-detail" role="status">
                <button type="button" className="map-popover-close map-back-btn" data-testid="clock-back-btn" onClick={backToMap}>
                  ← {t("map.backToMap", undefined, locale)}
                </button>
                <strong>{selectedPoint.time} — {selectedPoint.title}</strong>
                <span>{selectedPoint.unverified && selectedPoint.sourceLabel ? selectedPoint.sourceLabel : selectedPoint.detail}</span>
              </div>
            ) : null}
          </>
        )}
      </div>
    </section>
  );
}
