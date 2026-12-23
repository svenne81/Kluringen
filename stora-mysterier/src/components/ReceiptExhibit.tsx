import { PhotoInspector } from "@/components/PhotoInspector";
import type { EvidenceView } from "@/game/view";

export function ReceiptExhibit({
  item,
  onFindClue,
}: {
  item: EvidenceView;
  onFindClue?: (clueId: string) => void;
}) {
  if (item.assembled && item.photo) {
    return <PhotoInspector item={item} onFind={onFindClue} />;
  }
  return (
    <div className="receipt-photos" aria-label="Sönderrivet kassakvitto">
      {item.fragments.map((fragment) =>
        fragment.photo ? (
          <figure key={fragment.id}>
            <img src={fragment.photo} alt={`Kvittodel ${fragment.index} av ${fragment.total}`} />
            <figcaption>{fragment.label}</figcaption>
          </figure>
        ) : (
          <pre className="fragment" key={fragment.id}>{fragment.body}</pre>
        ),
      )}
    </div>
  );
}
