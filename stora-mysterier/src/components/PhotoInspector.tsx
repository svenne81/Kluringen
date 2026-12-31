import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { PhotoView } from "@/game/types";
import type { EvidenceView } from "@/game/view";
import { t, useLocale } from "@/i18n";
import { computePhotoClueStats, photoClueFoundCountLabel } from "@/lib/playtest-ux";
import { foundPhotoClues, PhotoClueCircles, TvPhotoClueMarkers, TvPhotoClueSummary } from "@/components/TvPhotoClues";

export interface PhotoViewReport extends PhotoView {
  evidenceId: string;
}

/** Minsta tid mellan två utskick medan man drar (TV:n hämtar ändå ungefär varje sekund). */
const DRAG_SEND_MS = 250;
const DRAG_CLICK_PX = 6;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function PhotoInspector({
  item,
  onFind,
  follow,
  onViewChange,
  sharedView,
  toolbarExtra,
}: {
  item: EvidenceView;
  onFind?: (clueId: string) => void;
  /** TV: visa samma utsnitt som mobilen senast ställde in. */
  follow?: PhotoView | null;
  /** Mobil: rapportera zoom/panorering till rummet. */
  onViewChange?: (view: PhotoViewReport) => void;
  /**
   * Mobil: rummets sparade utsnitt för bilden. Har en annan mobil ändrat det
   * sedan den här mobilen sist skickade, återställs det inte när fliken lämnas.
   */
  sharedView?: PhotoView | null;
  toolbarExtra?: React.ReactNode;
}) {
  const [locale] = useLocale();
  const photo = item.photo;
  const following = follow !== undefined;
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [box, setBox] = useState({ w: 0, h: 0 });
  const [imageOffset, setImageOffset] = useState({ left: 0, top: 0 });
  const stageRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const drag = useRef<{ x: number; y: number; ox: number; oy: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const latest = useRef({ scale: 1, offset: { x: 0, y: 0 } });
  const lastSent = useRef(0);
  const pending = useRef<number | null>(null);
  const sentAny = useRef(false);
  const lastSentView = useRef<PhotoView | null>(null);
  const sharedRef = useRef(sharedView);
  sharedRef.current = sharedView;
  const reportRef = useRef(onViewChange);
  reportRef.current = onViewChange;
  const idRef = useRef(item.id);
  idRef.current = item.id;

  // Bildens egen storlek (utan transform), så panoreringen kan räknas om till andelar.
  useLayoutEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    const measure = () => {
      setBox({ w: img.offsetWidth, h: img.offsetHeight });
      let left = 0;
      let top = 0;
      let node: HTMLElement | null = img;
      while (node && node !== stageRef.current) {
        left += node.offsetLeft;
        top += node.offsetTop;
        node = node.offsetParent as HTMLElement | null;
      }
      setImageOffset((prev) => (prev.left === left && prev.top === top ? prev : { left, top }));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(img);
    img.addEventListener("load", measure);
    return () => {
      observer.disconnect();
      img.removeEventListener("load", measure);
    };
  }, [photo?.src]);

  function normalized(next: { scale: number; offset: { x: number; y: number } }): PhotoViewReport {
    const img = imgRef.current;
    const w = img?.offsetWidth || box.w || 1;
    const h = img?.offsetHeight || box.h || 1;
    if (next.scale <= 1) return { evidenceId: idRef.current, scale: 1, x: 0, y: 0 };
    return {
      evidenceId: idRef.current,
      scale: next.scale,
      x: Math.round((next.offset.x / w) * 10000) / 10000,
      y: Math.round((next.offset.y / h) * 10000) / 10000,
    };
  }

  function send(next: { scale: number; offset: { x: number; y: number } }) {
    if (!reportRef.current) return;
    lastSent.current = Date.now();
    const view = normalized(next);
    if (view.scale === 1 && !sentAny.current) return;
    sentAny.current = view.scale !== 1;
    lastSentView.current = view.scale === 1 ? null : { scale: view.scale, x: view.x, y: view.y };
    reportRef.current(view);
  }

  function sendThrottled(next: { scale: number; offset: { x: number; y: number } }) {
    const wait = DRAG_SEND_MS - (Date.now() - lastSent.current);
    if (wait <= 0) {
      send(next);
      return;
    }
    if (pending.current !== null) return;
    pending.current = window.setTimeout(() => {
      pending.current = null;
      if (drag.current) send(latest.current);
    }, wait);
  }

  function clearPending() {
    if (pending.current !== null) {
      window.clearTimeout(pending.current);
      pending.current = null;
    }
  }

  function update(next: { scale: number; offset: { x: number; y: number } }) {
    latest.current = next;
    setScale(next.scale);
    setOffset(next.offset);
  }

  function changedByOther(): boolean {
    const shared = sharedRef.current;
    // undefined = rummets läge är okänt, behåll tidigare beteende.
    if (shared === undefined) return false;
    const mine = lastSentView.current;
    if (!shared || shared.scale <= 1) return true;
    if (!mine) return true;
    return shared.scale !== mine.scale || shared.x !== mine.x || shared.y !== mine.y;
  }

  // Lämnar man bilden (byter flik) utan att zooma ut, återställs TV:ns utsnitt.
  useEffect(() => {
    return () => {
      clearPending();
      if (reportRef.current && sentAny.current && latest.current.scale > 1 && !changedByOther()) {
        sentAny.current = false;
        reportRef.current({ evidenceId: idRef.current, scale: 1, x: 0, y: 0 });
      }
    };
  }, []);

  if (!photo) return null;

  function zoom(delta: number) {
    const nextScale = clamp(Math.round((latest.current.scale + delta) * 100) / 100, 1, 3);
    const next = { scale: nextScale, offset: nextScale <= 1 ? { x: 0, y: 0 } : latest.current.offset };
    update(next);
    clearPending();
    send(next);
  }

  function endDrag() {
    if (!drag.current) return;
    const moved = drag.current.moved;
    drag.current = null;
    if (!moved) return;
    suppressClick.current = true;
    clearPending();
    send(latest.current);
  }

  function handleClick(event: React.MouseEvent<HTMLDivElement>) {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    if (!onFind || !photo) return;
    const stage = event.currentTarget;
    const img = imgRef.current;
    const stageRect = stage.getBoundingClientRect();
    // Bildens läge i rutan utan transform (offsetTop räknas från annan förälder, så mät via kedjan).
    let left = 0;
    let top = 0;
    if (img) {
      let node: HTMLElement | null = img;
      while (node && node !== stage) {
        left += node.offsetLeft;
        top += node.offsetTop;
        node = node.offsetParent as HTMLElement | null;
      }
    }
    const w = img?.offsetWidth || stageRect.width;
    const h = img?.offsetHeight || stageRect.height;
    const sx = event.clientX - stageRect.left;
    const sy = event.clientY - stageRect.top;
    // Räkna tillbaka translate(...) scale(...) med origo i bildens mitt.
    const s = latest.current.scale;
    const cx = left + w / 2;
    const cy = top + h / 2;
    const px = cx + (sx - latest.current.offset.x - cx) / s;
    const py = cy + (sy - latest.current.offset.y - cy) / s;
    const x = ((px - left) / w) * 100;
    const y = ((py - top) / h) * 100;
    const hit = photo.hiddenClues.find((clue) => Math.hypot(clue.x - x, clue.y - y) <= clue.radius);
    if (hit) onFind(hit.id);
  }

  let transform: string;
  if (following) {
    const view = follow && follow.scale > 1 ? follow : null;
    transform = view
      ? `translate(${(view.x * box.w).toFixed(2)}px, ${(view.y * box.h).toFixed(2)}px) scale(${view.scale})`
      : "none";
  } else {
    transform = `translate(${offset.x}px, ${offset.y}px) scale(${scale})`;
  }

  const clueStats = computePhotoClueStats(item);
  const tvHasClues = following && foundPhotoClues(item).length > 0;
  const followScale = follow && follow.scale > 1 ? follow.scale : 1;

  return (
    <div className={"photo-inspector" + (following ? " is-following" : "") + (tvHasClues ? " has-tv-clues" : "")}>
      {!following && clueStats ? (
        <div
          className="photo-clue-callout pending"
          data-testid="photo-clue-callout"
        >
          <span className="photo-clue-callout-text">
            <span aria-hidden="true">🔍</span>{" "}
            {t("photo.cluesPrompt", undefined, locale)}
          </span>
          <span className="photo-clue-callout-count">
            {photoClueFoundCountLabel(clueStats.found, locale)}
          </span>
        </div>
      ) : null}
      {following && !toolbarExtra ? null : (
        <div className="photo-tools">
          {following ? null : (
            <>
              <button type="button" onClick={() => zoom(0.25)}>{t("photo.zoomIn", undefined, locale)}</button>
              <button type="button" onClick={() => zoom(-0.25)}>{t("photo.zoomOut", undefined, locale)}</button>
            </>
          )}
          {toolbarExtra}
        </div>
      )}
      <div
        ref={stageRef}
        className="photo-stage"
        onClick={following ? undefined : handleClick}
        onPointerDown={following ? undefined : (event) => {
          suppressClick.current = false;
          drag.current = { x: event.clientX, y: event.clientY, ox: latest.current.offset.x, oy: latest.current.offset.y, moved: false };
        }}
        onPointerMove={following ? undefined : (event) => {
          const d = drag.current;
          if (!d) return;
          const dx = event.clientX - d.x;
          const dy = event.clientY - d.y;
          if (!d.moved && Math.hypot(dx, dy) > DRAG_CLICK_PX) {
            d.moved = true;
            try {
              event.currentTarget.setPointerCapture(event.pointerId);
            } catch {
              // Pekaren kan redan vara släppt.
            }
          }
          if (!d.moved) return;
          const next = { scale: latest.current.scale, offset: { x: d.ox + dx, y: d.oy + dy } };
          update(next);
          sendThrottled(next);
        }}
        onPointerUp={following ? undefined : endDrag}
        onPointerCancel={following ? undefined : endDrag}
      >
        <img
          ref={imgRef}
          src={photo.src}
          alt={photo.alt}
          draggable={false}
          style={{ transform }}
        />
        <PhotoClueCircles
          item={item}
          rect={{ left: imageOffset.left, top: imageOffset.top, w: box.w, h: box.h }}
          transform={transform}
          scale={following ? followScale : scale}
        />
        {tvHasClues ? (
          <TvPhotoClueMarkers
            item={item}
            rect={{ left: imageOffset.left, top: imageOffset.top, w: box.w, h: box.h }}
            transform={transform}
            scale={followScale}
          />
        ) : null}
      </div>
      {following ? null : <p className="fine">{t("photo.hint", undefined, locale)}</p>}
      {tvHasClues ? <TvPhotoClueSummary item={item} /> : null}
      {(following ? [] : photo.hiddenClues)
        .filter((clue) => item.foundClueIds.includes(clue.id))
        .map((clue) => (
          <p className="note" key={clue.id}>{t("photo.notedClue", { label: clue.label }, locale)}</p>
        ))}
    </div>
  );
}
