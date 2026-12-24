import { useState } from "react";
import type { RoomAction } from "@/game/engine";

const NOTE_MAX = 120;

/** Liten kontroll under en utsaga eller ett bevis: klockslag + notering som hamnar som overifierad i tidslinjen. */
export function TimelineAdder({
  sourceKind,
  sourceId,
  sourceTitle,
  act,
}: {
  sourceKind: "evidence" | "testimony";
  sourceId: string;
  sourceTitle: string;
  act: (action: RoomAction) => Promise<boolean>;
}) {
  const [open, setOpen] = useState(false);
  const [time, setTime] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);

  if (!open) {
    return (
      <button type="button" className="tl-add-toggle" onClick={() => setOpen(true)}>
        + Lägg till i tidslinjen
      </button>
    );
  }

  async function submit() {
    if (busy) return;
    setBusy(true);
    const ok = await act({ type: "addTimelineEntry", time, note, sourceKind, sourceId });
    setBusy(false);
    if (ok) {
      setTime("");
      setNote("");
      setOpen(false);
    }
  }

  return (
    <form
      className="tl-add"
      aria-label={`Lägg till i tidslinjen från ${sourceTitle}`}
      onSubmit={(event) => {
        event.preventDefault();
        void submit();
      }}
    >
      <p className="tl-add-title">Lägg till i tidslinjen <span>· sparas som overifierad</span></p>
      <div className="tl-add-row">
        <label className="tl-add-time">
          Klockslag
          <input
            value={time}
            onChange={(event) => setTime(event.target.value)}
            placeholder="21:42"
            inputMode="numeric"
            maxLength={8}
            autoComplete="off"
          />
        </label>
        <label className="tl-add-note">
          Notering
          <input
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="Vad står det här?"
            maxLength={NOTE_MAX}
            autoComplete="off"
          />
        </label>
      </div>
      <div className="row tl-add-buttons">
        <button type="submit" className="primary" disabled={busy}>Spara i tidslinjen</button>
        <button type="button" onClick={() => setOpen(false)}>Avbryt</button>
      </div>
    </form>
  );
}
