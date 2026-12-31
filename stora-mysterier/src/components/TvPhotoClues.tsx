import { useLayoutEffect, useRef, useState } from "react";
import type { EvidenceView } from "@/game/view";
import { useLocale } from "@/i18n";
import { photoClueBadgeLabel } from "@/lib/playtest-ux";

/** Funna ledtrådar i den ordning de hittades. Hittas inte på bilden visas de aldrig. */
export function foundPhotoClues(item: EvidenceView) {
  const clues = item.photo?.hiddenClues ?? [];
  return [...new Set(item.foundClueIds ?? [])].flatMap((id) => clues.filter((clue) => clue.id === id));
}

export function TvPhotoClueMarkers({
  item,
  rect,
  transform = "none",
  scale = 1,
}: {
  item: EvidenceView;
  rect: { left: number; top: number; w: number; h: number };
  transform?: string;
  scale?: number;
}) {
  const found = foundPhotoClues(item);
  if (found.length === 0 || !rect.w || !rect.h) return null;
  return (
    <div
      className="tv-photo-clue-markers"
      aria-hidden="true"
      style={{ left: rect.left, top: rect.top, width: rect.w, height: rect.h, transform }}
    >
      {found.map((clue, index) => (
        <span
          key={clue.id}
          className="tv-photo-clue-marker"
          data-testid="tv-photo-clue-marker"
          data-clue-id={clue.id}
          style={{ left: clue.x + "%", top: clue.y + "%", transform: "translate(-50%, -50%) scale(" + 1 / scale + ")" }}
        >
          {index + 1}
        </span>
      ))}
    </div>
  );
}

export function TvPhotoClueSummary({ item, compact = false }: { item: EvidenceView; compact?: boolean }) {
  const [locale] = useLocale();
  const found = foundPhotoClues(item);
  if (found.length === 0) return null;
  return (
    <div className={"tv-photo-clues" + (compact ? " compact" : "")} data-testid="tv-photo-clues" aria-live="polite">
      <div className="tv-photo-clues-count" data-testid="tv-photo-clues-count">
        {photoClueBadgeLabel(found.length, locale)}
      </div>
      <ol>
        {found.map((clue, index) => (
          <li key={clue.id} data-clue-id={clue.id}>
            <span className="tv-photo-clue-number" aria-hidden="true">{index + 1}</span>
            <span>{clue.label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Miniatyr på TV-tavlan. Bilden är beskuren med object-fit: cover; markeringarna följer utsnittet. */
export function TvBoardThumbnail({ item }: { item: EvidenceView }) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [rect, setRect] = useState({ left: 0, top: 0, w: 0, h: 0, topImage: 0, heightImage: 0 });

  useLayoutEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    const measure = () => {
      const fw = img.offsetWidth;
      const fh = img.offsetHeight;
      if (!fw || !fh) return;
      const next = {
        left: img.offsetLeft,
        top: 0,
        w: fw,
        h: fh,
        topImage: img.offsetTop,
        heightImage: fh,
      };
      setRect((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(img);
    img.addEventListener("load", measure);
    return () => {
      observer.disconnect();
      img.removeEventListener("load", measure);
    };
  }, [item.photo?.src]);

  // Beskär markeringarna till samma yta som själva bilden.
  return (
    <div className="tv-board-thumbnail">
      <img ref={imgRef} src={item.photo?.src} alt="" />
      <div
        className="tv-board-thumbnail-clip"
        style={{ top: rect.topImage, height: rect.heightImage }}
      >
        <TvPhotoClueMarkers item={item} rect={{ left: rect.left, top: (rect.heightImage - rect.h) / 2, w: rect.w, h: rect.h }} />
        <PhotoClueCircles item={item} rect={{ left: rect.left, top: (rect.heightImage - rect.h) / 2, w: rect.w, h: rect.h }} />
      </div>
    </div>
  );
}

/** Röda ringar runt hittade dolda ledtrådar, på både mobil och TV. */
export function PhotoClueCircles({
  item,
  rect,
  transform = "none",
  scale = 1,
}: {
  item: EvidenceView;
  rect: { left: number; top: number; w: number; h: number };
  transform?: string;
  scale?: number;
}) {
  const found = foundPhotoClues(item);
  if (found.length === 0 || !rect.w || !rect.h) return null;
  return (
    <div
      className="photo-clue-circles"
      aria-hidden="true"
      style={{ left: rect.left, top: rect.top, width: rect.w, height: rect.h, transform }}
    >
      {found.map((clue) => {
        const size = Math.max(clue.radius * 2, 8);
        return (
          <span
            key={clue.id}
            className="photo-clue-circle"
            data-testid="photo-clue-circle"
            data-clue-id={clue.id}
            style={{
              left: clue.x + "%",
              top: clue.y + "%",
              width: size + "%",
              paddingBottom: size + "%",
              borderWidth: Math.max(2, 3 / scale),
            }}
          />
        );
      })}
    </div>
  );
}
