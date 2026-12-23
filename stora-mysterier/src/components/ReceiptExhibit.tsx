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
    <div className="receipt-fragments" aria-label="Sönderrivet kassakvitto">
      {item.fragments.map((fragment) => (
        <pre className="fragment" key={fragment.id}>
          {fragment.label}
          {"\n"}
          {fragment.body}
        </pre>
      ))}
    </div>
  );
}
