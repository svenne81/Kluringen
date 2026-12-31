import { useEffect, useRef, useState } from "react";
import type { RoomView } from "@/game/view";
import { LocaleSwitcher } from "@/components/LocaleSwitcher";
import { CaseMetricsInfo } from "@/components/CaseMetricsInfo";
import { DEMO_CASE_ID, getCaseMetrics } from "@/cases/registry";
import { t, useLocale } from "@/i18n";
import { getPublishedPlayTimeRange } from "@/cases/registry";
import { formatPlayTime } from "@/cases/case-metrics";
import { api, saveSession, type Session } from "@/lib/client";
import { AUDIO_SAMPLES, audioSampleSrc, type AudioSampleSpec } from "@/lib/how-it-works";

type TvPreviewTab = "board" | "map";

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function HowItWorksPage() {
  const [locale] = useLocale();
  const [activeAudioId, setActiveAudioId] = useState<string | null>(null);
  const [audioProgress, setAudioProgress] = useState<Record<string, { current: number; duration: number }>>({});
  const audioRefs = useRef<Record<string, HTMLAudioElement | null>>({});

  const [tvTab, setTvTab] = useState<TvPreviewTab>("board");
  const [highlightedCard, setHighlightedCard] = useState<number>(1);
  const [highlightedPin, setHighlightedPin] = useState<string>("cctv");

  const [demoStarting, setDemoStarting] = useState(false);
  const [demoError, setDemoError] = useState("");

  useEffect(() => {
    return () => {
      for (const el of Object.values(audioRefs.current)) {
        if (el) el.pause();
      }
    };
  }, []);

  function toggleSample(sample: AudioSampleSpec) {
    const target = audioRefs.current[sample.id];
    if (!target) return;

    if (activeAudioId === sample.id && !target.paused) {
      target.pause();
      setActiveAudioId(null);
      return;
    }

    for (const [id, el] of Object.entries(audioRefs.current)) {
      if (id !== sample.id && el && !el.paused) {
        el.pause();
      }
    }

    void target.play().then(() => {
      setActiveAudioId(sample.id);
    }).catch(() => {
      setActiveAudioId(null);
    });
  }

  function seekSample(sampleId: string, ratio: number) {
    const el = audioRefs.current[sampleId];
    if (!el || !Number.isFinite(el.duration) || el.duration <= 0) return;
    el.currentTime = Math.max(0, Math.min(1, ratio)) * el.duration;
  }

  async function startDemo() {
    if (demoStarting) return;
    setDemoError("");
    setDemoStarting(true);
    try {
      const created = await api<{ roomCode: string; caseId: string; isDemo: boolean }>("/api/demo/start", {
        method: "POST",
        body: JSON.stringify({}),
      });
      const playerName = t("demo.defaultPlayerName", undefined, locale);
      const data = await api<{ token: string; slot: number; view: RoomView }>("/api/join", {
        method: "POST",
        body: JSON.stringify({ code: created.roomCode, name: playerName }),
      });
      const next: Session = {
        code: data.view.code,
        token: data.token,
        slot: data.slot,
        name: playerName,
      };
      saveSession(next);
      window.location.href = "/";
    } catch (err) {
      setDemoError(err instanceof Error ? err.message : t("demo.errorStart", undefined, locale));
      setDemoStarting(false);
    }
  }

  const steps = [
    {
      num: t("how.step1Num", undefined, locale),
      title: t("how.step1Title", undefined, locale),
      body: t("how.step1Body", undefined, locale),
      icon: "📺",
    },
    {
      num: t("how.step2Num", undefined, locale),
      title: t("how.step2Title", undefined, locale),
      body: t("how.step2Body", undefined, locale),
      icon: "📱",
    },
    {
      num: t("how.step3Num", undefined, locale),
      title: t("how.step3Title", undefined, locale),
      body: t("how.step3Body", undefined, locale),
      icon: "🎙️",
    },
  ];

  const boardCards = [
    {
      id: 0,
      kind: t("how.tvCard1Kind", undefined, locale),
      title: t("how.tvCard1Title", undefined, locale),
      note: t("how.tvCard1Note", undefined, locale),
      photo: "/photos/sodra-piren.jpg",
    },
    {
      id: 1,
      kind: t("how.tvCard2Kind", undefined, locale),
      title: t("how.tvCard2Title", undefined, locale),
      note: t("how.tvCard2Note", undefined, locale),
      photo: "/photos/hamnkontor.jpg",
    },
    {
      id: 2,
      kind: t("how.tvCard3Kind", undefined, locale),
      title: t("how.tvCard3Title", undefined, locale),
      note: t("how.tvCard3Note", undefined, locale),
      photo: "/photos/anteckningsbok.jpg",
    },
  ];

  const mapPins = [
    { id: "pier", x: 118, y: 158, color: "#c45b4a", label: t("how.tvMapPin1", undefined, locale), timeId: "mast" },
    { id: "cctv", x: 242, y: 110, color: "#d4ae62", label: t("how.tvMapPin2", undefined, locale), timeId: "cctv" },
    { id: "mast", x: 356, y: 66, color: "#7db3d1", label: t("how.tvMapPin3", undefined, locale), timeId: "mast" },
    { id: "ferry", x: 185, y: 196, color: "#8fbf9a", label: t("how.tvMapPin4", undefined, locale), timeId: "ferry" },
  ];

  const mapTimeline = [
    { id: "pier", text: t("how.tvTime1", undefined, locale), conflict: false },
    { id: "cctv", text: t("how.tvTime2", undefined, locale), conflict: true },
    { id: "mast", text: t("how.tvTime3", undefined, locale), conflict: true },
    { id: "ferry", text: t("how.tvTime4", undefined, locale), conflict: false },
  ];

  return (
    <main className="how-page" data-testid="how-it-works-page">
      <nav className="how-topbar">
        <a className="how-back-link" href="/">
          ← {t("common.backToCatalog", undefined, locale)}
        </a>
        <LocaleSwitcher compact />
        <span className="how-brand-tag">
          {t("common.brand", undefined, locale)} · {t("common.appTitle", undefined, locale)}
        </span>
      </nav>

      <header className="how-hero">
        <p className="kicker">{t("how.kicker", undefined, locale)}</p>
        <h1>{t("how.title", undefined, locale)}</h1>
        <p className="lede how-subtitle">{t("how.subtitle", undefined, locale)}</p>
        <div className="how-facts" role="list">
          <span className="how-fact-pill" role="listitem">{t("how.factPlayers", undefined, locale)}</span>
          <span className="how-fact-pill" role="listitem">{t("how.factDuration", { duration: formatPlayTime(getPublishedPlayTimeRange()!, locale) }, locale)}</span>
          <span className="how-fact-pill accent" role="listitem">{t("how.factPrice", undefined, locale)}</span>
        </div>
      </header>

      <section className="how-section" aria-labelledby="how-steps-heading">
        <p className="kicker">{t("how.stepsKicker", undefined, locale)}</p>
        <h2 id="how-steps-heading">{t("how.stepsTitle", undefined, locale)}</h2>
        <div className="how-steps-grid">
          {steps.map((step) => (
            <article key={step.num} className="card how-step-card">
              <div className="how-step-head">
                <span className="how-step-num">{step.num}</span>
                <span className="how-step-icon" aria-hidden="true">{step.icon}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="how-section" aria-labelledby="how-audio-heading">
        <p className="kicker">{t("how.audioKicker", undefined, locale)}</p>
        <h2 id="how-audio-heading">{t("how.audioTitle", undefined, locale)}</h2>
        <p className="lede">{t("how.audioSubtitle", undefined, locale)}</p>

        <div className="how-audio-grid">
          {AUDIO_SAMPLES.map((sample) => {
            const isPlaying = activeAudioId === sample.id;
            const prog = audioProgress[sample.id] ?? { current: 0, duration: 0 };
            const pct = prog.duration > 0 ? Math.min(100, (prog.current / prog.duration) * 100) : 0;

            return (
              <article
                key={sample.id}
                className={`card how-audio-card ${isPlaying ? "playing" : ""}`}
                data-testid={`audio-sample-${sample.id}`}
              >
                <div className="how-audio-top">
                  <img className="how-audio-thumb" src={sample.photoSrc} alt="" loading="lazy" />
                  <div className="how-audio-meta">
                    <div className="how-audio-badges">
                      <span className="kicker">{t(sample.caseBadgeKey, undefined, locale)}</span>
                      <span className="how-spoiler-badge">{t("how.audioSpoilerFree", undefined, locale)}</span>
                    </div>
                    <h3>{t(sample.titleKey, undefined, locale)}</h3>
                    <p className="fine">{t(sample.captionKey, undefined, locale)}</p>
                  </div>
                </div>

                <div className="how-audio-controls">
                  <button
                    type="button"
                    className={isPlaying ? "primary how-play-btn" : "how-play-btn"}
                    aria-pressed={isPlaying}
                    onClick={() => toggleSample(sample)}
                  >
                    {isPlaying
                      ? `⏸ ${t("how.audioPause", undefined, locale)}`
                      : `▶ ${t("how.audioPlay", undefined, locale)}`}
                  </button>

                  <div
                    className="how-progress-wrap"
                    role="slider"
                    tabIndex={0}
                    aria-label={t("how.audioSeek", undefined, locale)}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={Math.round(pct)}
                    onClick={(event) => {
                      const rect = event.currentTarget.getBoundingClientRect();
                      seekSample(sample.id, (event.clientX - rect.left) / rect.width);
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "ArrowRight") seekSample(sample.id, Math.min(1, pct / 100 + 0.1));
                      if (event.key === "ArrowLeft") seekSample(sample.id, Math.max(0, pct / 100 - 0.1));
                    }}
                  >
                    <div className="how-progress-track">
                      <div className="how-progress-fill" style={{ width: `${pct}%` }} />
                    </div>
                  </div>

                  <span className="how-audio-time">
                    {formatTime(prog.current)} / {formatTime(prog.duration)}
                  </span>
                </div>

                <audio
                  ref={(el) => {
                    audioRefs.current[sample.id] = el;
                  }}
                  src={audioSampleSrc(sample, locale)}
                  preload="metadata"
                  onLoadedMetadata={(event) => {
                    const dur = event.currentTarget.duration;
                    setAudioProgress((prev) => ({
                      ...prev,
                      [sample.id]: { current: prev[sample.id]?.current ?? 0, duration: dur },
                    }));
                  }}
                  onTimeUpdate={(event) => {
                    const cur = event.currentTarget.currentTime;
                    const dur = event.currentTarget.duration;
                    setAudioProgress((prev) => ({
                      ...prev,
                      [sample.id]: { current: cur, duration: Number.isFinite(dur) ? dur : 0 },
                    }));
                  }}
                  onEnded={() => {
                    setActiveAudioId((prev) => (prev === sample.id ? null : prev));
                  }}
                />
              </article>
            );
          })}
        </div>
      </section>

      <section className="how-section" aria-labelledby="how-tv-heading">
        <p className="kicker">{t("how.tvKicker", undefined, locale)}</p>
        <h2 id="how-tv-heading">{t("how.tvTitle", undefined, locale)}</h2>
        <p className="lede">{t("how.tvSubtitle", undefined, locale)}</p>

        <div className="how-tv-tabs" role="tablist" aria-label={t("how.tvTitle", undefined, locale)}>
          <button
            type="button"
            role="tab"
            aria-selected={tvTab === "board"}
            className={tvTab === "board" ? "primary" : ""}
            data-testid="tv-preview-tab-board"
            onClick={() => setTvTab("board")}
          >
            {t("how.tvTabBoard", undefined, locale)}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tvTab === "map"}
            className={tvTab === "map" ? "primary" : ""}
            data-testid="tv-preview-tab-map"
            onClick={() => setTvTab("map")}
          >
            {t("how.tvTabMap", undefined, locale)}
          </button>
        </div>

        <div className="how-tv-frame">
          <div className="how-tv-bar">
            <span className="how-tv-dot" aria-hidden="true" />
            <span>{t("how.tvStatusBar", undefined, locale)}</span>
          </div>

          {tvTab === "board" ? (
            <div className="how-corkboard" data-testid="tv-preview-board">
              <svg className="how-yarn-svg" viewBox="0 0 900 300" preserveAspectRatio="none" aria-hidden="true">
                <line
                  x1="170"
                  y1="115"
                  x2="450"
                  y2="135"
                  className={highlightedCard === 0 || highlightedCard === 1 ? "yarn active" : "yarn"}
                />
                <line
                  x1="450"
                  y1="135"
                  x2="730"
                  y2="115"
                  className={highlightedCard === 1 || highlightedCard === 2 ? "yarn active" : "yarn"}
                />
                <line
                  x1="170"
                  y1="115"
                  x2="730"
                  y2="115"
                  className={highlightedCard === 0 || highlightedCard === 2 ? "yarn active" : "yarn"}
                />
              </svg>

              <div className="how-board-cards">
                {boardCards.map((card) => {
                  const active = highlightedCard === card.id;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      className={`how-pin-card ${active ? "active" : ""}`}
                      aria-pressed={active}
                      onClick={() => setHighlightedCard(card.id)}
                    >
                      <span className="how-pin-dot" aria-hidden="true" />
                      <img src={card.photo} alt="" loading="lazy" />
                      <span className="how-pin-kind">{card.kind}</span>
                      <strong>{card.title}</strong>
                      <span className="how-pin-hand">{card.note}</span>
                    </button>
                  );
                })}
              </div>

              <div className="how-postits">
                <div className="how-postit">{t("how.tvPostIt1", undefined, locale)}</div>
                <div className="how-postit warn">{t("how.tvPostIt2", undefined, locale)}</div>
              </div>
              <p className="how-tv-hint">{t("how.tvBoardHint", undefined, locale)}</p>
            </div>
          ) : (
            <div className="how-map-preview" data-testid="tv-preview-map">
              <div className="how-map-grid">
                <div className="how-map-canvas">
                  <svg viewBox="0 0 440 240" className="how-map-svg" role="img" aria-label={t("how.tvTabMap", undefined, locale)}>
                    <rect x="0" y="0" width="440" height="240" fill="#0d1720" rx="10" />
                    <path d="M 0 175 Q 110 155, 200 185 T 440 160 L 440 240 L 0 240 Z" fill="#132636" />
                    <path d="M 0 175 Q 110 155, 200 185 T 440 160" fill="none" stroke="rgba(212,174,98,0.38)" strokeWidth="1.5" />
                    <line x1="118" y1="158" x2="242" y2="110" stroke="rgba(212,174,98,0.55)" strokeWidth="2" strokeDasharray="5 5" />
                    <line x1="242" y1="110" x2="356" y2="66" stroke="rgba(125,179,209,0.55)" strokeWidth="2" strokeDasharray="5 5" />
                    <line x1="118" y1="158" x2="185" y2="196" stroke="rgba(143,191,154,0.65)" strokeWidth="2" strokeDasharray="4 4" />

                    <text x="165" y="124" fill="#cbbfa8" fontSize="10">{t("how.tvMapRoute1", undefined, locale)}</text>
                    <text x="290" y="78" fill="#cbbfa8" fontSize="10">{t("how.tvMapRoute2", undefined, locale)}</text>
                    <text x="135" y="216" fill="#8fbf9a" fontSize="10">{t("how.tvMapRoute3", undefined, locale)}</text>

                    {mapPins.map((pin) => {
                      const active = highlightedPin === pin.id;
                      return (
                        <g
                          key={pin.id}
                          className="how-map-pin"
                          onClick={() => setHighlightedPin(pin.id)}
                          style={{ cursor: "pointer" }}
                        >
                          {active ? (
                            <circle cx={pin.x} cy={pin.y} r="16" fill="none" stroke={pin.color} strokeWidth="2" opacity="0.65" />
                          ) : null}
                          <circle cx={pin.x} cy={pin.y} r={active ? 9 : 7} fill={pin.color} stroke="#0c1218" strokeWidth="2" />
                          <text
                            x={pin.x}
                            y={pin.y - 14}
                            textAnchor="middle"
                            fill={active ? "#f6efe2" : "#cbbfa8"}
                            fontSize="11"
                            fontWeight={active ? "700" : "500"}
                          >
                            {pin.label}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                <div className="how-map-timeline">
                  <div className="how-timeline-head">
                    <span className="kicker">{t("map.timelineKicker", undefined, locale)}</span>
                    <span className="how-conflict-pill">{t("how.tvConflictBadge", undefined, locale)}</span>
                  </div>
                  <ul className="how-timeline-list">
                    {mapTimeline.map((entry) => {
                      const active = highlightedPin === entry.id;
                      return (
                        <li key={entry.id}>
                          <button
                            type="button"
                            className={`how-time-row ${entry.conflict ? "conflict" : ""} ${active ? "active" : ""}`}
                            onClick={() => setHighlightedPin(entry.id)}
                          >
                            {entry.text}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
              <p className="how-tv-hint">{t("how.tvMapHint", undefined, locale)}</p>
            </div>
          )}
        </div>
      </section>

      <section className="card how-cta-card" aria-labelledby="how-cta-heading">
        <p className="kicker">{t("how.ctaKicker", undefined, locale)}</p>
        <h2 id="how-cta-heading">{t("how.ctaTitle", undefined, locale)}</h2>
        <CaseMetricsInfo metrics={getCaseMetrics(DEMO_CASE_ID)} locale={locale} testId="how-demo-case-metrics" />
        <p>{t("how.ctaBody", undefined, locale)}</p>
        {demoError ? <p className="error">{demoError}</p> : null}
        <div className="row how-cta-actions">
          <button
            type="button"
            className="primary"
            data-testid="how-start-demo-btn"
            disabled={demoStarting}
            onClick={() => void startDemo()}
          >
            {demoStarting ? t("demo.starting", undefined, locale) : t("how.ctaDemo", undefined, locale)}
          </button>
          <a className="how-cta-secondary" href="/#kop" data-testid="how-choose-case-link">
            {t("how.ctaCases", undefined, locale)}
          </a>
        </div>
      </section>
    </main>
  );
}
