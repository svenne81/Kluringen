import { useEffect, useState } from "react";
import { TestimonyPlayer } from "@/components/TestimonyPlayer";
import type { RoomView } from "@/game/view";

type Suspect = RoomView["suspects"][number];

export function SuspectDossier({
  suspect,
  compact = false,
  editable = false,
  onSave,
  tvPaired = false,
  remotePlaying = false,
  listenOnly = false,
  onPlayTv,
  onPauseTv,
}: {
  suspect: Suspect;
  compact?: boolean;
  editable?: boolean;
  onSave?: (text: string) => void;
  tvPaired?: boolean;
  remotePlaying?: boolean;
  listenOnly?: boolean;
  onPlayTv?: () => void;
  onPauseTv?: () => void;
}) {
  const [draft, setDraft] = useState(suspect.note?.text ?? "");
  useEffect(() => {
    setDraft(suspect.note?.text ?? "");
  }, [suspect.note?.text, suspect.id]);

  return (
    <article className={`personmapp ${compact ? "compact" : ""}`}>
      <div className="person-side">
        <div className="photo-frame">
          <span className="paperclip" aria-hidden="true" />
          <img src={suspect.portrait} alt={`Porträtt av ${suspect.name}`} />
        </div>
        <div className="person-notes">
          {editable ? (
            <label className="note-edit">
              Anteckningar
              <textarea
                value={draft}
                rows={6}
                maxLength={280}
                placeholder="Skriv flera rader"
                onChange={(event) => setDraft(event.target.value)}
                onBlur={() => {
                  if ((suspect.note?.text ?? "") !== draft.trim()) onSave?.(draft);
                }}
              />
            </label>
          ) : suspect.note?.text ? (
            <p className="ink-note" title={suspect.note.updatedBy ? `Antecknat av ${suspect.note.updatedBy}` : undefined}>
              {suspect.note.text}
            </p>
          ) : compact ? null : (
            <p className="ink-note empty">Inga anteckningar än</p>
          )}
        </div>
      </div>
      <div className="person-body">
        <p className="kicker">Personmapp</p>
        <h2>{suspect.name}</h2>
        <p className="fine">
          {suspect.age} år · {suspect.role}
        </p>
        {compact ? null : <p>{suspect.profile}</p>}
        <p className="alibi">
          <strong>Påstått alibi:</strong> {suspect.claimedAlibi}
        </p>
        <TestimonyPlayer
          audio={suspect.testimonyAudio}
          compact={compact}
          tvPaired={tvPaired}
          remotePlaying={remotePlaying}
          listenOnly={listenOnly}
          onPlayTv={onPlayTv}
          onPauseTv={onPauseTv}
        />
      </div>
    </article>
  );
}
