import { PhotoInspector, type PhotoViewReport } from "@/components/PhotoInspector";
import type { PhotoView } from "@/game/types";
import { PierDiagram } from "@/components/PierDiagram";
import { ReceiptExhibit } from "@/components/ReceiptExhibit";
import type { EvidenceView } from "@/game/view";
import { t, useLocale } from "@/i18n";

export function EvidenceDocument({
  item,
  compact = false,
  onFindClue,
  onRequestLab,
  photoFollow,
  onPhotoView,
  photoShared,
  hideAudio = false,
}: {
  item: EvidenceView;
  compact?: boolean;
  onFindClue?: (clueId: string) => void;
  onRequestLab?: (findingId: string) => void;
  /** TV: följ mobilens utsnitt av fotot (undefined = vanlig lokal visning). */
  photoFollow?: PhotoView | null;
  onPhotoView?: (view: PhotoViewReport) => void;
  /** Mobil: rummets sparade utsnitt för bilden (se PhotoInspector). */
  photoShared?: PhotoView | null;
  /** Dölj inbyggd <audio>-spelare när föräldern (t.ex. PhoneApp eller TV) hanterar ljudet. */
  hideAudio?: boolean;
}) {
  const [locale] = useLocale();
  const primarySender = item.smsThread?.[0]?.sender;
  const isOutgoing = (message: { sender: string; align?: "in" | "out" }) =>
    message.align ? message.align === "out" : message.sender === primarySender;
  return (
    <div className={`evidence-doc kind-${item.kind} ${compact ? "compact" : ""} ${item.table && item.body ? "has-table" : ""}`}>
      <div className="doc-head">
        {item.stamp ? <span className="stamp">{item.stamp}</span> : null}
        {item.source ? <span className="doc-source">{item.source}</span> : null}
      </div>
      {item.fragmentBadge ? <p className="badge">{item.fragmentBadge}</p> : null}
      {item.diagram === "brygga" ? <PierDiagram /> : null}
      {item.photo && item.exhibit !== "receipt" ? <PhotoInspector item={item} onFind={onFindClue} follow={photoFollow} onViewChange={onPhotoView} sharedView={photoShared} /> : null}
      {item.exhibit === "receipt" ? <ReceiptExhibit item={item} onFindClue={onFindClue} /> : null}
      {item.labPending ? <p className="lab-pending">{item.labPending}</p> : null}
      {item.requestableFindingId && onRequestLab ? (
        <button type="button" onClick={() => onRequestLab(item.requestableFindingId!)}>{t("evidence.requestLab", undefined, locale)}</button>
      ) : null}
      {item.exhibit !== "receipt" && item.fragments.length > 0
        ? item.fragments.map((fragment) => (
            <pre className={`fragment exhibit-${item.exhibit ?? "document"}`} key={fragment.id}>
              {fragment.body}
            </pre>
          ))
        : null}
      {item.smsThread?.length ? (
        <ol className="sms-thread">
          {item.smsThread.map((message, index) => (
            <li key={`${message.time}-${index}`} className={isOutgoing(message) ? "out" : "in"}>
              <span className="sms-meta">
                {message.sender} · {message.time}
              </span>
              <p>{message.text}</p>
            </li>
          ))}
        </ol>
      ) : null}
      {compact && item.body && !item.smsThread && item.exhibit !== "receipt" ? (
        <p className={`body exhibit-${item.exhibit ?? "plain"}`}>{item.body}</p>
      ) : null}
      {item.table ? (
        <div className="ledger">
          {item.table.meta?.length ? (
            <p className="ledger-meta">{item.table.meta.join(" · ")}</p>
          ) : null}
          <table>
            <thead>
              <tr>
                {item.table.headers.map((header) => (
                  <th key={header}>{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {item.table.rows.map((row, index) => (
                <tr key={index}>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
      {!compact && item.body && !item.smsThread && item.exhibit !== "receipt" ? (
        <p className={`body exhibit-${item.exhibit ?? "plain"}`}>{item.body}</p>
      ) : null}
      {!item.body && !item.smsThread && item.fragments.length === 0 ? <p>{item.summary}</p> : null}
      {!hideAudio && item.audioSrc ? (
        <div className="audio">
          <audio controls src={item.audioSrc} />
          {item.audioCaption ? <p className="fine">{item.audioCaption}</p> : null}
        </div>
      ) : null}
    </div>
  );
}
