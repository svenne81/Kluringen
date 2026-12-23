import type { EvidenceView } from "@/game/view";

const ROTATIONS = [-7, 5, -3, 8];

export function ReceiptExhibit({ item }: { item: EvidenceView }) {
  const pieces = item.fragments.length
    ? item.fragments
    : [{ id: "whole", label: "Kvitto", body: item.body ?? item.summary, index: 1, total: 1 }];
  return (
    <div className="receipt-board" aria-label="Sönderrivet kassakvitto">
      {pieces.map((piece, index) => (
        <article
          className="receipt-piece"
          key={piece.id}
          style={{ transform: `rotate(${ROTATIONS[index % ROTATIONS.length]}deg)` }}
        >
          <p className="receipt-shop">KAJENS KIOSK</p>
          <p className="receipt-sub">Grisslehamns färjeläge</p>
          <pre>{piece.body}</pre>
          <p className="receipt-foot">Tack för köpet</p>
        </article>
      ))}
    </div>
  );
}
