import { useLayoutEffect, useRef, useState } from "react";
import type { PhotoView } from "@/game/types";
import type { EvidenceView, RoomView } from "@/game/view";

export const BOARD_INTRO_ID = "rod-trad";
export const BOARD_TIMELINE_ID = "senaste-tidslinjen";

export interface BoardCard {
  id: string;
  kind: string;
  title: string;
  preview: string;
  photo: string | null;
}

/** Alla kort som sitter på TV-tavlan, i samma ordning som på tavlan. */
export function boardCards(view: RoomView): BoardCard[] {
  return [
    { id: BOARD_INTRO_ID, kind: "Aktmapp", title: "Röd tråd", preview: view.intro, photo: null },
    {
      id: BOARD_TIMELINE_ID,
      kind: "Tidslinje",
      title: "Senaste tidslinjen",
      preview: view.timeline.slice(-3).map((event) => event.time + " " + event.title).join(" · "),
      photo: null,
    },
    ...view.evidence.map((item) => ({
      id: item.id,
      kind: item.kind,
      title: item.title,
      preview: item.summary || item.body || "",
      photo: item.photo?.src ?? null,
    })),
  ];
}

interface Transform {
  scale: number;
  x: number;
  y: number;
}

const CARD_W = 300;
const GAP_X = 26;
const GAP_Y = 24;
const PAD_LEFT = 44;
const PAD = 16;

export function CorkBoard({ view }: { view: RoomView }) {
  const boardRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [cols, setCols] = useState(4);
  const [transform, setTransform] = useState<Transform>({ scale: 1, x: 0, y: 0 });
  const [ready, setReady] = useState(false);
  const [tick, setTick] = useState(0);
  const focusId = view.tv.boardFocusId ?? null;
  const count = view.evidence.length + 2;
  const focusExists = focusId !== null && boardCards(view).some((card) => card.id === focusId);
  const zoomed = focusExists;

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
    const availW = board.clientWidth;
    const availH = board.clientHeight;
    if (availW <= 0 || availH <= 0) return;

    const cards = [...stage.querySelectorAll<HTMLElement>(".pinned")];
    const rows = Math.ceil(count / cols);
    const rowH: number[] = Array.from({ length: rows }, () => 0);
    cards.forEach((card, index) => {
      const row = Math.floor(index / cols);
      rowH[row] = Math.max(rowH[row], card.offsetHeight);
    });
    const stageW = PAD_LEFT + PAD + cols * CARD_W + (cols - 1) * GAP_X;
    const stageH = PAD * 2 + rowH.reduce((sum, h) => sum + h, 0) + (rows - 1) * GAP_Y;

    // Välj det antal kolumner som ger störst skala när hela tavlan ska få plats.
    let bestCols = cols;
    let bestScale = 0;
    for (let c = 1; c <= count; c += 1) {
      const r = Math.ceil(count / c);
      // Uppskatta radhöjder med nuvarande korthöjder (korten har fast bredd).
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
        let scale = Math.min((availW * margin) / cw, (availH * margin) / ch);
        // Zooma alltid in tydligt jämfört med översikten, men inte så mycket att texten blir suddig.
        scale = Math.max(scale, overviewScale * 1.15);
        scale = Math.min(scale, 2.4);
        const cx = target.offsetLeft + cw / 2;
        const cy = target.offsetTop + ch / 2;
        const x = availW / 2 - cx * scale;
        const y = availH / 2 - cy * scale;
        next = { scale, x, y };
      }
    }
    setTransform((prev) =>
      Math.abs(prev.scale - next.scale) < 0.0005 && Math.abs(prev.x - next.x) < 0.5 && Math.abs(prev.y - next.y) < 0.5 ? prev : next,
    );
    setReady(true);
  }, [cols, count, focusId, zoomed, tick, view.version]);

  const cls = (id: string) => (zoomed ? (id === focusId ? " is-focus" : " is-dim") : "");

  return (
    <section className={"corkboard" + (zoomed ? " is-zoomed" : "")} ref={boardRef}>
      <div
        className="cork-stage"
        ref={stageRef}
        style={{
          gridTemplateColumns: "repeat(" + cols + ", " + CARD_W + "px)",
          paddingLeft: PAD_LEFT,
          transform: "translate(" + transform.x + "px, " + transform.y + "px) scale(" + transform.scale + ")",
          opacity: ready ? 1 : 0,
        }}
      >
        <article className={"pinned pin-a" + cls(BOARD_INTRO_ID)} data-board-id={BOARD_INTRO_ID}>
          <span className="pushpin" aria-hidden="true" />
          <p className="kicker">Aktmapp</p>
          <h2>Röd tråd</h2>
          <p>{view.intro}</p>
          <p>Offer: {view.victim}</p>
        </article>
        <article className={"pinned pin-b" + cls(BOARD_TIMELINE_ID)} data-board-id={BOARD_TIMELINE_ID}>
          <span className="pushpin" aria-hidden="true" />
          <p className="kicker">Tidslinje</p>
          <h2>Senaste tidslinjen</h2>
          <ul>{view.timeline.slice(-5).map((event) => <li key={event.id} className={event.unverified ? "unverified" : undefined}>{event.time} · {event.title}{event.unverified ? <em className="unverified-stamp">Overifierad</em> : null}</li>)}</ul>
        </article>
        {view.evidence.map((item, index) => (
          <article className={"pinned slip slip-" + (index % 6) + cls(item.id)} data-board-id={item.id} key={item.id}>
            <span className="pushpin" aria-hidden="true" />
            <p className="kicker">{item.kind}</p>
            <h2>{item.title}</h2>
            {item.photo?.src ? (
              zoomed && focusId === item.id && item.exhibit !== "receipt" ? (
                <BoardPhoto item={item} view={view.tv.photoViews?.[item.id] ?? null} />
              ) : (
                <img src={item.photo.src} alt="" />
              )
            ) : (
              <p>{item.body ?? item.summary}</p>
            )}
          </article>
        ))}
      </div>
      <svg className="cork-string" viewBox="0 0 36 400" preserveAspectRatio="none" aria-hidden="true">
        <path d="M12 0 C26 22, 4 38, 18 62 C28 82, 2 98, 14 124 C24 146, 3 164, 17 190 C27 212, 4 230, 13 256 C25 278, 5 298, 18 324 C26 344, 3 362, 12 400" fill="none" stroke="#6e120e" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M12 0 C26 22, 4 38, 18 62 C28 82, 2 98, 14 124 C24 146, 3 164, 17 190 C27 212, 4 230, 13 256 C25 278, 5 298, 18 324 C26 344, 3 362, 12 400" fill="none" stroke="#c4332a" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M11 0 C25 22, 3 38, 17 62 C27 82, 1 98, 13 124 C23 146, 2 164, 16 190 C26 212, 3 230, 12 256 C24 278, 4 298, 17 324 C25 344, 2 362, 11 400" fill="none" stroke="#e36a5c" strokeWidth="1" strokeLinecap="round" opacity="0.75" />
      </svg>
      {zoomed ? <p className="cork-zoom-hint">Inzoomat · välj ”Visa hela tavlan” på mobilen</p> : null}
    </section>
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
  // Klipp mot bildens egen ruta (inte kortets 170 px höga ram). Annars syns
  // kanterna som ligger utanför bilden vid skala 1 när bilden zoomas, och
  // utsnittet blir högre än mobilens.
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
      </div>
    </div>
  );
}
