import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { useLocale } from "@/i18n";
import { evidenceKindLabel } from "@/lib/evidence-kind";
import { TvScrollArea } from "@/components/TvScrollArea";
import { foundPhotoClues, TvBoardThumbnail, TvPhotoClueMarkers, TvPhotoClueSummary } from "@/components/TvPhotoClues";
import type { BoardFilter, BoardFilterCategory, BoardLink, BoardNote, PhotoView } from "@/game/types";
import type { EvidenceView, RoomView } from "@/game/view";

export const BOARD_INTRO_ID = "rod-trad";
export const BOARD_TIMELINE_ID = "senaste-tidslinjen";

export function suspectBoardId(suspectId: string): string {
  return "suspect:" + suspectId;
}

export function evidenceCategory(item: EvidenceView): BoardFilterCategory {
  if (item.exhibit === "receipt" || item.kind === "kvitto") return "documents";
  if (item.photo?.src || item.kind === "foto" || item.kind === "cctv") return "photos";
  if (item.audioSrc || item.kind === "ljud" || item.kind === "vittne") return "audio";
  return "documents";
}

export function boardFilterLabel(filter: BoardFilter): string {
  if (filter.kind === "all") return "Alla kort";
  if (filter.kind === "stage") return "Etapp " + filter.stage;
  switch (filter.category) {
    case "suspects":
      return "Misstänkta";
    case "photos":
      return "Foton";
    case "documents":
      return "Dokument";
    case "audio":
      return "Ljud & vittnen";
    case "notes":
      return "Egna notiser";
  }
}

export interface BoardCard {
  id: string;
  kind: string;
  title: string;
  preview: string;
  photo: string | null;
  group: "overview" | BoardFilterCategory;
  stage: number | null;
}

/** Alla upplåsta kort som finns tillgängliga på TV-tavlan, i stabil ordning. */
export function boardCards(view: RoomView): BoardCard[] {
  const overview: BoardCard[] = [
    {
      id: BOARD_INTRO_ID,
      kind: "Aktmapp",
      title: "Röd tråd",
      preview: view.intro,
      photo: null,
      group: "overview",
      stage: null,
    },
    {
      id: BOARD_TIMELINE_ID,
      kind: "Tidslinje",
      title: "Senaste tidslinjen",
      preview: view.timeline.slice(-3).map((event) => event.time + " " + event.title).join(" · "),
      photo: null,
      group: "overview",
      stage: null,
    },
  ];
  const suspects: BoardCard[] = view.suspects.map((suspect) => ({
    id: suspectBoardId(suspect.id),
    kind: "Misstänkt",
    title: suspect.name,
    preview: suspect.note?.text || suspect.role,
    photo: suspect.portrait || null,
    group: "suspects",
    stage: null,
  }));
  const evidence: BoardCard[] = view.evidence.map((item) => ({
    id: item.id,
    kind: item.kind,
    title: item.title,
    preview: item.summary || item.body || "",
    photo: item.photo?.src ?? null,
    group: evidenceCategory(item),
    stage: item.stage,
  }));
  const notes: BoardCard[] = (view.boardNotes ?? []).map((note) => ({
    id: note.id,
    kind: "Notis",
    title: note.text.length > 36 ? note.text.slice(0, 35) + "…" : note.text,
    preview: "Av " + note.createdBy,
    photo: null,
    group: "notes",
    stage: null,
  }));
  return [...overview, ...suspects, ...evidence, ...notes];
}

/** Filtrerar kortlistan enligt det synkade tavelfiltret. */
export function filterBoardCards(view: RoomView, allCards: BoardCard[]): BoardCard[] {
  const filter = view.boardFilter ?? { kind: "all" };
  if (filter.kind === "all") return allCards;
  if (filter.kind === "category") {
    return allCards.filter((card) => card.group === filter.category);
  }
  const stageCards = allCards.filter((card) => card.stage === filter.stage);
  const stageIds = new Set(stageCards.map((card) => card.id));
  const linkedNoteIds = new Set<string>();
  for (const link of view.boardLinks ?? []) {
    if (stageIds.has(link.fromId)) linkedNoteIds.add(link.toId);
    if (stageIds.has(link.toId)) linkedNoteIds.add(link.fromId);
  }
  const linkedNotes = allCards.filter((card) => card.group === "notes" && linkedNoteIds.has(card.id));
  return [...stageCards, ...linkedNotes];
}

interface Transform {
  scale: number;
  x: number;
  y: number;
}

interface PinPoint {
  x: number;
  y: number;
}

const CARD_W = 300;
const GAP_X = 26;
const GAP_Y = 24;
const PAD_LEFT = 44;
const PAD = 16;

export function CorkBoard({ view }: { view: RoomView }) {
  const [locale] = useLocale();
  const boardRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [cols, setCols] = useState(4);
  const [transform, setTransform] = useState<Transform>({ scale: 1, x: 0, y: 0 });
  const [stageSize, setStageSize] = useState({ w: 0, h: 0 });
  const [pinPoints, setPinPoints] = useState<Record<string, PinPoint>>({});
  const [ready, setReady] = useState(false);
  const [tick, setTick] = useState(0);

  const filter = view.boardFilter ?? { kind: "all" };
  const links = view.boardLinks ?? [];
  const notes = view.boardNotes ?? [];

  const allCards = useMemo(() => boardCards(view), [view]);
  const visibleCards = useMemo(() => filterBoardCards(view, allCards), [view, allCards]);
  const visibleIdSet = useMemo(() => new Set(visibleCards.map((card) => card.id)), [visibleCards]);
  const cardTitleById = useMemo(() => {
    const map = new Map<string, string>();
    for (const card of allCards) map.set(card.id, card.title);
    return map;
  }, [allCards]);

  const evidenceById = useMemo(() => {
    const map = new Map<string, EvidenceView>();
    for (const item of view.evidence) map.set(item.id, item);
    return map;
  }, [view.evidence]);

  const suspectById = useMemo(() => {
    const map = new Map<string, RoomView["suspects"][number]>();
    for (const suspect of view.suspects) map.set(suspectBoardId(suspect.id), suspect);
    return map;
  }, [view.suspects]);

  const noteById = useMemo(() => {
    const map = new Map<string, BoardNote>();
    for (const note of notes) map.set(note.id, note);
    return map;
  }, [notes]);

  const focusId = view.tv.boardFocusId ?? null;
  const count = visibleCards.length;
  const focusExists = focusId !== null && visibleIdSet.has(focusId);
  const zoomed = focusExists;

  const visibleLinks = useMemo(
    () => links.filter((link) => visibleIdSet.has(link.fromId) && visibleIdSet.has(link.toId)),
    [links, visibleIdSet],
  );

  const focusedConnections = useMemo(() => {
    if (!zoomed || !focusId) return [];
    return links
      .filter((link) => link.fromId === focusId || link.toId === focusId)
      .map((link) => {
        const otherId = link.fromId === focusId ? link.toId : link.fromId;
        const otherTitle = cardTitleById.get(otherId) ?? otherId;
        return link.label ? otherTitle + " (" + link.label + ")" : otherTitle;
      });
  }, [zoomed, focusId, links, cardTitleById]);

  useLayoutEffect(() => {
    const board = boardRef.current;
    if (!board) return;
    const observer = new ResizeObserver(() => setTick((value) => value + 1));
    observer.observe(board);
    const stage = stageRef.current;
    if (stage) observer.observe(stage);
    const onLoad = () => setTick((value) => value + 1);
    board.addEventListener("load", onLoad, true);
    void document.fonts?.ready.then(onLoad);
    return () => {
      observer.disconnect();
      board.removeEventListener("load", onLoad, true);
    };
  }, []);

  useLayoutEffect(() => {
    const board = boardRef.current;
    const stage = stageRef.current;
    if (!board || !stage) return;
    if (count === 0) {
      setPinPoints({});
      setStageSize({ w: 0, h: 0 });
      setReady(true);
      return;
    }
    const availW = board.clientWidth;
    const availH = board.clientHeight;
    if (availW <= 0 || availH <= 0) return;

    const cards = [...stage.querySelectorAll<HTMLElement>(".pinned")];
    if (cards.length === 0) return;

    const effectiveCols = Math.min(Math.max(1, cols), count);
    const rows = Math.ceil(count / effectiveCols);
    const rowH: number[] = Array.from({ length: rows }, () => 0);
    cards.forEach((card, index) => {
      const row = Math.floor(index / effectiveCols);
      rowH[row] = Math.max(rowH[row], card.offsetHeight);
    });
    const stageW = PAD_LEFT + PAD + effectiveCols * CARD_W + (effectiveCols - 1) * GAP_X;
    const stageH = PAD * 2 + rowH.reduce((sum, h) => sum + h, 0) + (rows - 1) * GAP_Y;

    // Välj det antal kolumner som ger störst skala när hela tavlan (eller filtret) ska få plats.
    let bestCols = effectiveCols;
    let bestScale = 0;
    for (let c = 1; c <= count; c += 1) {
      const r = Math.ceil(count / c);
      const heights: number[] = Array.from({ length: r }, () => 0);
      cards.forEach((card, index) => {
        const row = Math.floor(index / c);
        heights[row] = Math.max(heights[row], card.offsetHeight);
      });
      const w = PAD_LEFT + PAD + c * CARD_W + (c - 1) * GAP_X;
      const h = PAD * 2 + heights.reduce((sum, v) => sum + v, 0) + (r - 1) * GAP_Y;
      const s = Math.min(availW / w, availH / h);
      if (s > bestScale + 0.0005) {
        bestScale = s;
        bestCols = c;
      }
    }
    if (bestCols !== cols) {
      setCols(bestCols);
      return;
    }

    // Mät nålarnas mittpunkter i scenens egna koordinater så SVG-trådarna sitter exakt på nålarna.
    const nextPins: Record<string, PinPoint> = {};
    for (const card of cards) {
      const id = card.dataset.boardId;
      if (!id) continue;
      nextPins[id] = {
        x: Math.round((card.offsetLeft + card.offsetWidth / 2) * 10) / 10,
        y: Math.round((card.offsetTop + 6) * 10) / 10,
      };
    }
    setPinPoints((prev) => (JSON.stringify(prev) === JSON.stringify(nextPins) ? prev : nextPins));
    setStageSize((prev) => (prev.w === stageW && prev.h === stageH ? prev : { w: stageW, h: stageH }));

    const overviewScale = Math.min(availW / stageW, availH / stageH);
    let next: Transform = {
      scale: overviewScale,
      x: (availW - stageW * overviewScale) / 2,
      y: (availH - stageH * overviewScale) / 2,
    };

    if (zoomed && focusId) {
      const target = cards.find((card) => card.dataset.boardId === focusId);
      if (target) {
        const cw = target.offsetWidth;
        const ch = target.offsetHeight;
        const margin = 0.86;
        const focusPhoto = view.evidence.find((entry) => entry.id === focusId);
        const withClues = Boolean(focusPhoto && focusPhoto.exhibit !== "receipt" && foundPhotoClues(focusPhoto).length > 0);
        const cardAreaW = withClues ? availW * 0.64 : availW;
        let scale = Math.min((cardAreaW * margin) / cw, (availH * margin) / ch);
        scale = Math.max(scale, overviewScale * 1.15);
        scale = Math.min(scale, 2.4);
        const cx = target.offsetLeft + cw / 2;
        const cy = target.offsetTop + ch / 2;
        const x = cardAreaW / 2 - cx * scale;
        const y = availH / 2 - cy * scale;
        next = { scale, x, y };
      }
    }
    setTransform((prev) =>
      Math.abs(prev.scale - next.scale) < 0.0005 && Math.abs(prev.x - next.x) < 0.5 && Math.abs(prev.y - next.y) < 0.5
        ? prev
        : next,
    );
    setReady(true);
  }, [cols, count, focusId, zoomed, tick, view.version, filter]);

  const cls = (id: string) => (zoomed ? (id === focusId ? " is-focus" : " is-dim") : "");
  const effectiveCols = Math.max(1, Math.min(cols, Math.max(1, count)));

  return (
    <section className={"corkboard" + (zoomed ? " is-zoomed" : "")} ref={boardRef}>
      {filter.kind !== "all" ? (
        <div className="cork-filter-badge" role="status" data-filter-kind={filter.kind}>
          Filter: {boardFilterLabel(filter)} ({count} {count === 1 ? "kort" : "kort"})
        </div>
      ) : null}

      {count === 0 ? (
        <div className="cork-empty">
          <div className="cork-empty-card">
            <span className="pushpin" aria-hidden="true" />
            <p className="kicker">Filter aktivt</p>
            <h2>Inga kort i ”{boardFilterLabel(filter)}” än</h2>
            <p>Byt filter på mobilen eller lägg till en egen notislapp för att visa kort här.</p>
          </div>
        </div>
      ) : (
        <div
          className="cork-stage"
          ref={stageRef}
          style={{
            gridTemplateColumns: "repeat(" + effectiveCols + ", " + CARD_W + "px)",
            paddingLeft: PAD_LEFT,
            transform: "translate(" + transform.x + "px, " + transform.y + "px) scale(" + transform.scale + ")",
            opacity: ready ? 1 : 0,
          }}
        >
          {visibleCards.map((card, index) => {
            if (card.id === BOARD_INTRO_ID) {
              return (
                <article
                  key={card.id}
                  className={"pinned pin-a" + cls(BOARD_INTRO_ID)}
                  data-board-id={BOARD_INTRO_ID}
                >
                  <span className="pushpin" aria-hidden="true" />
                  <p className="kicker">Aktmapp</p>
                  <h2>Röd tråd</h2>
                  <p>{view.intro}</p>
                  <p>Offer: {view.victim}</p>
                </article>
              );
            }
            if (card.id === BOARD_TIMELINE_ID) {
              return (
                <article
                  key={card.id}
                  className={"pinned pin-b" + cls(BOARD_TIMELINE_ID)}
                  data-board-id={BOARD_TIMELINE_ID}
                >
                  <span className="pushpin" aria-hidden="true" />
                  <p className="kicker">Tidslinje</p>
                  <h2>Senaste tidslinjen</h2>
                  <ul>
                    {view.timeline.slice(-5).map((event) => (
                      <li key={event.id} className={event.unverified ? "unverified" : undefined}>
                        {event.time} · {event.title}
                        {event.unverified ? <em className="unverified-stamp">Overifierad</em> : null}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            }
            const suspect = suspectById.get(card.id);
            if (suspect) {
              return (
                <article
                  key={card.id}
                  className={"pinned suspect-pin slip-" + (index % 6) + cls(card.id)}
                  data-board-id={card.id}
                >
                  <span className="pushpin" aria-hidden="true" />
                  <p className="kicker">Misstänkt</p>
                  <div className="suspect-pin-head">
                    {suspect.portrait ? (
                      <img className="suspect-pin-photo" src={suspect.portrait} alt="" />
                    ) : (
                      <span className="suspect-pin-monogram" style={{ background: suspect.accent }}>
                        {suspect.monogram}
                      </span>
                    )}
                    <div>
                      <h2>{suspect.name}</h2>
                      <p className="suspect-pin-role">{suspect.role}</p>
                    </div>
                  </div>
                  <p className="suspect-pin-detail">
                    {suspect.note?.text ? "Anteckning: " + suspect.note.text : "Alibi: " + suspect.claimedAlibi}
                  </p>
                </article>
              );
            }
            const note = noteById.get(card.id);
            if (note) {
              return (
                <article
                  key={note.id}
                  className={"pinned postit postit-" + note.color + " slip-" + (index % 6) + cls(note.id)}
                  data-board-id={note.id}
                >
                  <span className="pushpin" aria-hidden="true" />
                  <p className="kicker">Egen notis</p>
                  <p className="postit-text">{note.text}</p>
                  <p className="postit-author">— {note.createdBy}</p>
                </article>
              );
            }
            const item = evidenceById.get(card.id);
            if (!item) return null;
            return (
              <article
                className={"pinned slip slip-" + (index % 6) + cls(item.id)}
                data-board-id={item.id}
                key={item.id}
              >
                <span className="pushpin" aria-hidden="true" />
                <p className="kicker">{evidenceKindLabel(item.kind, locale)}</p>
                <h2>{item.title}</h2>
                {item.photo?.src ? (
                  zoomed && focusId === item.id && item.exhibit !== "receipt" ? (
                    <BoardPhoto item={item} view={view.tv.photoViews?.[item.id] ?? null} />
                  ) : (
                    foundPhotoClues(item).length > 0 && item.exhibit !== "receipt"
                      ? <TvBoardThumbnail item={item} />
                      : <img src={item.photo.src} alt="" />
                  )
                ) : zoomed && focusId === item.id ? (
                  <TvScrollArea position={view.tv.cardScroll?.[item.id] ?? 0} className="tv-scroll-board">
                    <p>{item.body ?? item.summary}</p>
                  </TvScrollArea>
                ) : (
                  <p>{item.body ?? item.summary}</p>
                )}
                {item.photo?.src && item.exhibit !== "receipt" && !(zoomed && focusId === item.id) ? (
                  <TvPhotoClueSummary item={item} compact />
                ) : null}
              </article>
            );
          })}

          {!zoomed && visibleLinks.length > 0 && stageSize.w > 0 && stageSize.h > 0 ? (
            <BoardLinksOverlay links={visibleLinks} pinPoints={pinPoints} width={stageSize.w} height={stageSize.h} />
          ) : null}
        </div>
      )}

      <svg className="cork-string" viewBox="0 0 36 400" preserveAspectRatio="none" aria-hidden="true">
        <path d="M12 0 C26 22, 4 38, 18 62 C28 82, 2 98, 14 124 C24 146, 3 164, 17 190 C27 212, 4 230, 13 256 C25 278, 5 298, 18 324 C26 344, 3 362, 12 400" fill="none" stroke="#6e120e" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M12 0 C26 22, 4 38, 18 62 C28 82, 2 98, 14 124 C24 146, 3 164, 17 190 C27 212, 4 230, 13 256 C25 278, 5 298, 18 324 C26 344, 3 362, 12 400" fill="none" stroke="#c4332a" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M11 0 C25 22, 3 38, 17 62 C27 82, 1 98, 13 124 C23 146, 2 164, 16 190 C26 212, 3 230, 12 256 C24 278, 4 298, 17 324 C25 344, 2 362, 11 400" fill="none" stroke="#e36a5c" strokeWidth="1" strokeLinecap="round" opacity="0.75" />
      </svg>

      {zoomed && focusedConnections.length > 0 ? (
        <p className="cork-focus-links">Kopplad till: {focusedConnections.join(" · ")}</p>
      ) : null}
      {zoomed && focusId && (() => {
        const item = evidenceById.get(focusId);
        return item?.photo?.src && item.exhibit !== "receipt" && foundPhotoClues(item).length > 0 ? (
          <aside className="cork-found-clues" data-testid="cork-found-clues">
            <TvPhotoClueSummary item={item} />
          </aside>
        ) : null;
      })()}
      {zoomed ? <p className="cork-zoom-hint">Inzoomat · välj ”Visa hela tavlan” på mobilen</p> : null}
    </section>
  );
}

function BoardLinksOverlay({
  links,
  pinPoints,
  width,
  height,
}: {
  links: BoardLink[];
  pinPoints: Record<string, PinPoint>;
  width: number;
  height: number;
}) {
  return (
    <svg
      className="cork-links-svg"
      width={width}
      height={height}
      viewBox={"0 0 " + width + " " + height}
      aria-label="Röda trådar mellan kort på tavlan"
    >
      {links.map((link) => {
        const a = pinPoints[link.fromId];
        const b = pinPoints[link.toId];
        if (!a || !b) return null;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy);
        const sag = Math.min(76, Math.max(20, dist * 0.14));
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2 + sag;
        const path = "M " + a.x + " " + a.y + " Q " + mx + " " + my + " " + b.x + " " + b.y;
        const shadowPath =
          "M " + (a.x + 2) + " " + (a.y + 4) + " Q " + (mx + 2) + " " + (my + 5) + " " + (b.x + 2) + " " + (b.y + 4);
        // Mittpunkt på kvadratisk Bézier-kurva (t = 0.5)
        const lx = 0.25 * a.x + 0.5 * mx + 0.25 * b.x;
        const ly = 0.25 * a.y + 0.5 * my + 0.25 * b.y;
        const labelW = link.label ? Math.min(240, Math.max(78, link.label.length * 8.6 + 24)) : 0;

        return (
          <g key={link.id} className="cork-link" data-link-id={link.id}>
            <path d={shadowPath} fill="none" stroke="rgba(22, 10, 4, 0.34)" strokeWidth="6" strokeLinecap="round" />
            <path d={path} fill="none" stroke="#7f1d1d" strokeWidth="4.6" strokeLinecap="round" />
            <path d={path} fill="none" stroke="#dc2626" strokeWidth="2.8" strokeLinecap="round" />
            <path d={path} fill="none" stroke="#f87171" strokeWidth="1" strokeLinecap="round" opacity="0.65" />
            <circle cx={a.x} cy={a.y} r="6.5" fill="#991b1b" stroke="#450a0a" strokeWidth="1.5" />
            <circle cx={a.x - 1.8} cy={a.y - 1.8} r="2.1" fill="#fca5a5" opacity="0.9" />
            <circle cx={b.x} cy={b.y} r="6.5" fill="#991b1b" stroke="#450a0a" strokeWidth="1.5" />
            <circle cx={b.x - 1.8} cy={b.y - 1.8} r="2.1" fill="#fca5a5" opacity="0.9" />
            {link.label ? (
              <g className="cork-link-label" transform={"translate(" + lx + ", " + ly + ")"}>
                <rect
                  x={-labelW / 2 + 2}
                  y={-12}
                  width={labelW}
                  height={26}
                  rx={5}
                  fill="rgba(20, 10, 4, 0.32)"
                />
                <rect
                  x={-labelW / 2}
                  y={-14}
                  width={labelW}
                  height={26}
                  rx={5}
                  fill="#fbf3de"
                  stroke="#991b1b"
                  strokeWidth="1.5"
                />
                <text
                  x={0}
                  y={4}
                  textAnchor="middle"
                  fill="#231710"
                  fontSize="13.5"
                  fontWeight="700"
                  fontFamily="inherit"
                >
                  {link.label}
                </text>
              </g>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Fotot på det kort TV-tavlan är inzoomad på: visar samma utsnitt som mobilen.
 * Kortets bild är beskuren (object-fit: cover), så först visas hela bilden i sin egen form,
 * och mobilens zoom och panorering (andelar av bilden) läggs ovanpå.
 */
function BoardPhoto({ item, view }: { item: EvidenceView; view: PhotoView | null }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [layout, setLayout] = useState({ left: 0, top: 0, w: 0, h: 0, fw: 0, fh: 0 });

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const img = imgRef.current;
    if (!wrap || !img) return;
    const measure = () => {
      const fw = wrap.clientWidth;
      const fh = wrap.clientHeight;
      const ratio = img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : 16 / 9;
      let w = fw;
      let h = fw / ratio;
      if (h > fh) {
        h = fh;
        w = fh * ratio;
      }
      const next = { left: (fw - w) / 2, top: (fh - h) / 2, w, h, fw, fh };
      setLayout((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(wrap);
    img.addEventListener("load", measure);
    return () => {
      observer.disconnect();
      img.removeEventListener("load", measure);
    };
  }, []);

  const v = view && view.scale > 1 ? view : null;
  const tx = v ? v.x * layout.w : 0;
  const ty = v ? v.y * layout.h : 0;
  const scale = v ? v.scale : 1;
  return (
    <div className="board-photo" ref={wrapRef}>
      <div
        className="board-photo-clip"
        style={{
          position: "absolute",
          left: layout.left,
          top: layout.top,
          width: layout.w || undefined,
          height: layout.h || undefined,
          overflow: "hidden",
          opacity: layout.w ? 1 : 0,
        }}
      >
        <img
          ref={imgRef}
          src={item.photo?.src}
          alt=""
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: "100%",
            height: "100%",
            maxHeight: "none",
            margin: 0,
            objectFit: "fill",
            transformOrigin: "center center",
            transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${scale})`,
          }}
        />
        <TvPhotoClueMarkers
          item={item}
          rect={{ left: 0, top: 0, w: layout.w, h: layout.h }}
          transform={"translate(" + tx.toFixed(2) + "px, " + ty.toFixed(2) + "px) scale(" + scale + ")"}
          scale={scale}
        />
      </div>
    </div>
  );
}
