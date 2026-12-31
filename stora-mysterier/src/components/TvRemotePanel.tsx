import type { RoomAction } from "@/game/engine";
import type { RoomView } from "@/game/view";
import type { TvView } from "@/game/types";
import { t, type Locale } from "@/i18n";
import { parseStageIntroClipId } from "@/game/audio";

type Act = (action: RoomAction) => Promise<unknown> | unknown;

const VIEW_LABEL: Record<TvView, { sv: string; en: string }> = {
  tavla: { sv: "Tavlan", en: "Board" },
  karta: { sv: "Områdeskarta & klocklinje", en: "Area map & clock line" },
  misstankta: { sv: "Misstänkta", en: "Suspects" },
  tidslinje: { sv: "Tidslinje", en: "Timeline" },
  bevis: { sv: "Bevis", en: "Evidence" },
  forhor: { sv: "Förhör", en: "Interviews" },
};

function clamp01(n: number) {
  return Math.max(0, Math.min(1, Math.round(n * 100) / 100));
}

export function TvRemotePanel({
  view,
  locale,
  act,
}: {
  view: RoomView;
  locale: Locale;
  act: Act;
}) {
  if (!view.tv.paired || view.consumed) return null;
  const en = locale === "en";
  const remote = view.tv.remote;
  const briefingOnTv = !view.onboarding.briefingSeen && !view.onboarding.legacyUnlocked;
  const introNum =
    view.tv.audio.playing && view.tv.audio.clipId ? parseStageIntroClipId(view.tv.audio.clipId) : null;
  const mode: "briefing" | "intro" | TvView = briefingOnTv ? "briefing" : introNum !== null ? "intro" : view.tv.view;
  if (mode === "tavla") return null;

  const title =
    mode === "briefing"
      ? en ? "Case description" : "Fallbeskrivning"
      : mode === "intro"
        ? (en ? "Stage intro" : "Etappintro") + " " + introNum
        : VIEW_LABEL[mode][en ? "en" : "sv"];

  const scrollSurface =
    mode === "briefing" || mode === "intro" || mode === "misstankta" || mode === "tidslinje" || mode === "forhor"
      ? mode
      : null;
  const scrollPos = scrollSurface ? remote?.scroll?.[scrollSurface] ?? 0 : 0;

  const setScroll = (next: number) => {
    if (!scrollSurface) return;
    void act({ type: "tvRemote", target: "scroll", surface: scrollSurface, position: clamp01(next) });
  };

  const viewport = (target: "map" | "clock") => {
    const vp = remote?.[target] ?? { scale: 1, x: 0, y: 0 };
    const zoom = (delta: number) =>
      void act({ type: "tvRemote", target, scale: Math.max(1, Math.min(3, Math.round((vp.scale + delta) * 100) / 100)), x: vp.x, y: vp.y });
    const pan = (dx: number, dy: number) =>
      void act({ type: "tvRemote", target, scale: Math.max(vp.scale, 1.25), x: vp.x + dx, y: vp.y + dy });
    const label = target === "map" ? (en ? "Map" : "Karta") : en ? "Clock line" : "Klocklinje";
    return (
      <div className="tv-remote-group" data-testid={"tv-remote-" + target}>
        <span className="tv-remote-label">{label} · {Math.round(vp.scale * 100)}%</span>
        <div className="tv-remote-row">
          <button type="button" data-testid={"tv-remote-" + target + "-zoom-out"} onClick={() => zoom(-0.25)} disabled={vp.scale <= 1}>−</button>
          <button type="button" data-testid={"tv-remote-" + target + "-zoom-in"} onClick={() => zoom(0.25)} disabled={vp.scale >= 3}>+</button>
          <button type="button" onClick={() => pan(-0.2, 0)} aria-label={en ? "Pan left" : "Panorera vänster"}>←</button>
          <button type="button" onClick={() => pan(0.2, 0)} aria-label={en ? "Pan right" : "Panorera höger"}>→</button>
          <button type="button" onClick={() => pan(0, -0.2)} aria-label={en ? "Pan up" : "Panorera upp"}>↑</button>
          <button type="button" onClick={() => pan(0, 0.2)} aria-label={en ? "Pan down" : "Panorera ner"}>↓</button>
          <button type="button" onClick={() => void act({ type: "tvRemote", target, scale: 1, x: 0, y: 0 })}>{en ? "Reset" : "Återställ"}</button>
        </div>
      </div>
    );
  };

  const cycle = <T extends { id: string }>(
    items: T[],
    currentId: string | null | undefined,
    kind: "location" | "point" | "suspect" | "timeline" | "testimony",
    dir: -1 | 1,
  ) => {
    if (items.length === 0) return;
    const idx = items.findIndex((item) => item.id === currentId);
    const next = idx < 0 ? (dir === 1 ? 0 : items.length - 1) : (idx + dir + items.length) % items.length;
    void act({ type: "tvRemote", target: "highlight", kind, id: items[next].id });
  };

  const pickList = <T extends { id: string; label: string }>(
    items: T[],
    currentId: string | null | undefined,
    kind: "location" | "point" | "suspect" | "timeline" | "testimony",
    heading: string,
  ) => (
    <div className="tv-remote-group">
      <div className="tv-remote-row">
        <span className="tv-remote-label">{heading}</span>
        <button type="button" data-testid={"tv-remote-prev-" + kind} onClick={() => cycle(items, currentId, kind, -1)} disabled={items.length === 0}>
          {en ? "Previous" : "Föregående"}
        </button>
        <button type="button" data-testid={"tv-remote-next-" + kind} onClick={() => cycle(items, currentId, kind, 1)} disabled={items.length === 0}>
          {en ? "Next" : "Nästa"}
        </button>
      </div>
      <ul className="tv-remote-list">
        {items.map((item) => {
          const selected = item.id === currentId;
          return (
            <li key={item.id}>
              <button
                type="button"
                className={"tv-remote-pick" + (selected ? " selected" : "")}
                aria-pressed={selected}
                data-testid={"tv-remote-pick-" + kind}
                onClick={() => void act({ type: "tvRemote", target: "highlight", kind, id: selected ? null : item.id })}
              >
                <span>{item.label}</span>
                <span className="tv-remote-state">{selected ? (en ? "On TV" : "På TV:n") : en ? "Highlight" : "Markera"}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );

  const evidenceIds = view.evidence.map((item) => ({ id: item.id, label: item.title }));
  const focusEvidence = view.tv.focusEvidenceId;
  const stepEvidence = (dir: -1 | 1) => {
    if (evidenceIds.length === 0) return;
    const idx = evidenceIds.findIndex((item) => item.id === focusEvidence);
    const next = idx < 0 ? 0 : (idx + dir + evidenceIds.length) % evidenceIds.length;
    void act({ type: "focusEvidence", evidenceId: evidenceIds[next].id });
  };

  const photo = mode === "bevis" ? view.evidence.find((item) => item.id === focusEvidence && item.photo) : null;
  const photoVp = photo ? view.tv.photoViews?.[photo.id] ?? { scale: 1, x: 0, y: 0 } : null;

  const stages = view.stages.filter((s) => s.introAudioUrl && (s.open || s.completed || s.number === 1));

  return (
    <section className="board-picker tv-remote-panel" data-testid="tv-remote-panel" data-tv-mode={mode} aria-label={en ? "TV remote" : "Fjärrstyrning av TV:n"}>
      <div className="board-picker-head">
        <h2>{en ? "TV: " : "TV:n: "}{title}</h2>
        <div className="board-picker-actions">
          <button
            type="button"
            data-testid="tv-remote-back"
            onClick={() => {
              if (mode === "intro" && view.tv.audio.clipId) {
                void act({ type: "audio", clipId: view.tv.audio.clipId, playing: false, offsetMs: 0 });
                return;
              }
              void act({ type: "tvRemote", target: "back" });
            }}
          >
            {en ? "Back" : "Tillbaka"}
          </button>
        </div>
      </div>

      {mode === "karta" ? (
        <>
          {remote?.highlightLocationId || remote?.highlightPointId ? (
            <button
              type="button"
              className="tv-remote-back-map"
              data-testid="tv-remote-back-to-map"
              onClick={() => {
                if (remote?.highlightLocationId) void act({ type: "tvRemote", target: "highlight", kind: "location", id: null });
                if (remote?.highlightPointId) void act({ type: "tvRemote", target: "highlight", kind: "point", id: null });
              }}
            >
              ← {en ? "Back to map" : "Tillbaka till kartan"}
            </button>
          ) : null}
          {viewport("map")}
          {viewport("clock")}
          {pickList(
            (view.map?.locations ?? []).map((loc) => ({ id: loc.id, label: loc.label })),
            remote?.highlightLocationId,
            "location",
            en ? "Places on the map" : "Platser på kartan",
          )}
          {pickList(
            view.timeline.filter((ev) => /\d{1,2}[:.]\d{2}/.test(ev.time)).map((ev) => ({ id: ev.id, label: ev.time + " " + ev.title })),
            remote?.highlightPointId,
            "point",
            en ? "Events on the clock line" : "Händelser på klocklinjen",
          )}
        </>
      ) : null}

      {mode === "misstankta"
        ? pickList(
            view.suspects.map((s) => ({ id: s.id, label: s.name })),
            remote?.highlightSuspectId,
            "suspect",
            en ? "Highlight a suspect" : "Markera en misstänkt",
          )
        : null}

      {mode === "tidslinje"
        ? pickList(
            view.timeline.map((ev) => ({ id: ev.id, label: (ev.time ? ev.time + " " : "") + ev.title })),
            remote?.highlightTimelineId,
            "timeline",
            en ? "Highlight an entry" : "Markera en post",
          )
        : null}

      {mode === "forhor"
        ? pickList(
            view.testimonies.map((item) => ({ id: item.id, label: item.title })),
            remote?.highlightTestimonyId,
            "testimony",
            en ? "Highlight a testimony" : "Markera ett vittnesmål",
          )
        : null}

      {mode === "bevis" ? (
        <div className="tv-remote-group" data-testid="tv-remote-evidence">
          <div className="tv-remote-row">
            <button type="button" data-testid="tv-remote-prev-evidence" onClick={() => stepEvidence(-1)}>{en ? "Previous" : "Föregående"}</button>
            <button type="button" data-testid="tv-remote-next-evidence" onClick={() => stepEvidence(1)}>{en ? "Next" : "Nästa"}</button>
          </div>
          <ul className="tv-remote-list">
            {evidenceIds.map((item) => {
              const selected = item.id === focusEvidence;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className={"tv-remote-pick" + (selected ? " selected" : "")}
                    aria-pressed={selected}
                    data-testid="tv-remote-pick-evidence"
                    onClick={() => void act({ type: "focusEvidence", evidenceId: item.id })}
                  >
                    <span>{item.label}</span>
                    <span className="tv-remote-state">{selected ? (en ? "On TV" : "På TV:n") : en ? "Show" : "Visa"}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          {photo && photoVp ? (
            <div className="tv-remote-row" data-testid="tv-remote-photo">
              <span className="tv-remote-label">{en ? "Photo" : "Foto"} · {Math.round(photoVp.scale * 100)}%</span>
              <button type="button" onClick={() => void act({ type: "photoView", evidenceId: photo.id, scale: Math.max(1, photoVp.scale - 0.25), x: photoVp.x, y: photoVp.y })}>−</button>
              <button type="button" onClick={() => void act({ type: "photoView", evidenceId: photo.id, scale: Math.min(3, photoVp.scale + 0.25), x: photoVp.x, y: photoVp.y })}>+</button>
              <button type="button" onClick={() => void act({ type: "photoView", evidenceId: photo.id, scale: Math.max(photoVp.scale, 1.25), x: photoVp.x - 0.15, y: photoVp.y })}>←</button>
              <button type="button" onClick={() => void act({ type: "photoView", evidenceId: photo.id, scale: Math.max(photoVp.scale, 1.25), x: photoVp.x + 0.15, y: photoVp.y })}>→</button>
              <button type="button" onClick={() => void act({ type: "photoView", evidenceId: photo.id, scale: Math.max(photoVp.scale, 1.25), x: photoVp.x, y: photoVp.y - 0.15 })}>↑</button>
              <button type="button" onClick={() => void act({ type: "photoView", evidenceId: photo.id, scale: Math.max(photoVp.scale, 1.25), x: photoVp.x, y: photoVp.y + 0.15 })}>↓</button>
            </div>
          ) : null}
        </div>
      ) : null}

      {mode === "intro" || mode === "briefing" ? (
        <div className="tv-remote-group" data-testid="tv-remote-intro">
          <div className="tv-remote-row">
            {stages.map((stage) => (
              <button
                key={stage.id}
                type="button"
                className={introNum === stage.number ? "primary" : ""}
                onClick={() => void act({ type: "playStageIntro", stageNumber: stage.number })}
              >
                {en ? "Play" : "Spela"} {stage.number}
              </button>
            ))}
            {view.tv.audio.playing ? (
              <button type="button" onClick={() => void act({ type: "audio", clipId: view.tv.audio.clipId ?? "", playing: false, offsetMs: 0 })}>
                {en ? "Pause" : "Pausa"}
              </button>
            ) : null}
          </div>
        </div>
      ) : null}

      {scrollSurface ? (
        <div className="tv-remote-group tv-scroll-controls on-tv" data-testid="tv-remote-scroll">
          <span className="tv-scroll-label">{en ? "Scroll on TV" : "Skrolla på TV:n"}</span>
          <button type="button" onClick={() => setScroll(0)} disabled={scrollPos <= 0}>{en ? "Top" : "Överst"}</button>
          <button type="button" onClick={() => setScroll(scrollPos - 0.25)} disabled={scrollPos <= 0}>↑</button>
          <button type="button" onClick={() => setScroll(scrollPos + 0.25)} disabled={scrollPos >= 1}>↓</button>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={Math.round(scrollPos * 100)}
            aria-label={en ? "Scroll on TV" : "Skrolla på TV:n"}
            onChange={(event) => setScroll(Number(event.target.value) / 100)}
          />
        </div>
      ) : null}
    </section>
  );
}
