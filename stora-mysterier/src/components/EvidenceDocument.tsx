import { PierDiagram } from "@/components/PierDiagram";
import type { EvidenceView } from "@/game/view";

export function EvidenceDocument({
  item,
  compact = false,
}: {
  item: EvidenceView;
  compact?: boolean;
}) {
  const erikSide = (sender: string) => sender.toLowerCase().includes("erik");
  return (
    <div className={`evidence-doc kind-${item.kind} ${compact ? "compact" : ""}`}>
      <div className="doc-head">
        {item.stamp ? <span className="stamp">{item.stamp}</span> : null}
        {item.source ? <span className="doc-source">{item.source}</span> : null}
      </div>
      {item.fragmentBadge ? <p className="badge">{item.fragmentBadge}</p> : null}
      {item.diagram === "brygga" ? <PierDiagram /> : null}
      {item.fragments.length > 0
        ? item.fragments.map((fragment) => (
            <pre className="fragment" key={fragment.id}>
              {fragment.body}
            </pre>
          ))
        : null}
      {item.smsThread?.length ? (
        <ol className="sms-thread">
          {item.smsThread.map((message, index) => (
            <li key={`${message.time}-${index}`} className={erikSide(message.sender) ? "out" : "in"}>
              <span className="sms-meta">
                {message.sender} · {message.time}
              </span>
              <p>{message.text}</p>
            </li>
          ))}
        </ol>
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
      {item.body && !item.smsThread ? <p className="body">{item.body}</p> : null}
      {!item.body && !item.smsThread && item.fragments.length === 0 ? <p>{item.summary}</p> : null}
    </div>
  );
}
