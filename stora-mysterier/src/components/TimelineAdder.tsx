import { useState } from "react";
import type { RoomAction } from "@/game/engine";
import { t, useLocale } from "@/i18n";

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
  const [locale] = useLocale();
  const [open, setOpen] = useState(false);
  const [time, setTime] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);

  if (!open) {
    return (
      <button type="button" className="tl-add-toggle" onClick={() => setOpen(true)}>
        {t("timeline.addToggle", undefined, locale)}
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
      aria-label={t("timeline.addAria", { title: sourceTitle }, locale)}
      onSubmit={(event) => {
        event.preventDefault();
        void submit();
      }}
    >
      <p className="tl-add-title">{t("timeline.addTitle", undefined, locale)} <span>{t("timeline.addUnverified", undefined, locale)}</span></p>
      <div className="tl-add-row">
        <label className="tl-add-time">
          {t("timeline.timeLabel", undefined, locale)}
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
          {t("timeline.noteLabel", undefined, locale)}
          <input
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder={t("timeline.notePlaceholder", undefined, locale)}
            maxLength={NOTE_MAX}
            autoComplete="off"
          />
        </label>
      </div>
      <div className="row tl-add-buttons">
        <button type="submit" className="primary" disabled={busy}>{t("timeline.save", undefined, locale)}</button>
        <button type="button" onClick={() => setOpen(false)}>{t("timeline.cancel", undefined, locale)}</button>
      </div>
    </form>
  );
}
