import { useRef, useState } from "react";
import type { EvidenceView } from "@/game/view";

export function PhotoInspector({
  item,
  onFind,
}: {
  item: EvidenceView;
  onFind?: (clueId: string) => void;
}) {
  const photo = item.photo;
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  if (!photo) return null;

  function handleClick(event: React.MouseEvent<HTMLDivElement>) {
    if (!onFind || !photo) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    const hit = photo.hiddenClues.find((clue) => Math.hypot(clue.x - x, clue.y - y) <= clue.radius);
    if (hit) onFind(hit.id);
  }

  return (
    <div className="photo-inspector">
      <div className="photo-tools">
        <button type="button" onClick={() => setScale((value) => Math.min(3, value + 0.25))}>Zooma in</button>
        <button type="button" onClick={() => setScale((value) => Math.max(1, value - 0.25))}>Zooma ut</button>
      </div>
      <div
        className="photo-stage"
        onClick={handleClick}
        onPointerDown={(event) => {
          drag.current = { x: event.clientX, y: event.clientY, ox: offset.x, oy: offset.y };
        }}
        onPointerMove={(event) => {
          if (!drag.current) return;
          setOffset({
            x: drag.current.ox + (event.clientX - drag.current.x),
            y: drag.current.oy + (event.clientY - drag.current.y),
          });
        }}
        onPointerUp={() => {
          drag.current = null;
        }}
      >
        <img
          src={photo.src}
          alt={photo.alt}
          draggable={false}
          style={{ transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})` }}
        />
      </div>
      <p className="fine">Dra för att panorera. Zooma om ni behöver se en detalj. Inget är utmärkt i förväg.</p>
      {photo.hiddenClues
        .filter((clue) => item.foundClueIds.includes(clue.id))
        .map((clue) => (
          <p className="note" key={clue.id}>Noterat fynd: {clue.label}</p>
        ))}
    </div>
  );
}
