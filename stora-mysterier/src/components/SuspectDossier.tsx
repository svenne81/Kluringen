import { useEffect, useState } from "react";
import { TestimonyPlayer } from "@/components/TestimonyPlayer";
import type { RoomView } from "@/game/view";
import { t, useLocale } from "@/i18n";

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
  collapsible = false,
  collapsed = false,
  onToggleCollapse,
  onPlayLocal,
  reviewed = false,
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
  collapsible?: boolean;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  onPlayLocal?: () => void;
  reviewed?: boolean;
}) {
  const [locale] = useLocale();
  const [draft, setDraft] = useState(suspect.note?.text ?? "");
  useEffect(() => {
    setDraft(suspect.note?.text ?? "");
  }, [suspect.note?.text, suspect.id]);

  const collapsedNote = (suspect.note?.text ?? "").trim();

  if (collapsible && collapsed) {
    return (
      <article className="personmapp personmapp-collapsed">
        <button
          type="button"
          className="collapsible-header-btn personmapp-collapsed-toggle"
          aria-expanded={false}
          onClick={() => onToggleCollapse?.()}
        >
          <span className="personmapp-collapsed-id">
            <span className="collapsible-header-main">
              <span className="kicker">{t("suspect.dossierKicker", undefined, locale)}{reviewed ? <span className="suspect-reviewed-badge"> · {t("onboarding.suspectReviewed", undefined, locale)}</span> : null}</span>
              <strong>{suspect.name}</strong>
              <span className="fine">
                {t("suspect.ageYears", { age: suspect.age }, locale)} · {suspect.role}
              </span>
            </span>
            <span className="collapsible-chevron" aria-hidden="true">▸</span>
          </span>
          {collapsedNote ? (
            <span className="personmapp-collapsed-note">
              <span className="kicker">{t("suspect.notesLabel", undefined, locale)}</span>
              <span className="personmapp-collapsed-note-text">{collapsedNote}</span>
            </span>
          ) : null}
        </button>
      </article>
    );
  }

  return (
    <article className={`personmapp ${compact ? "compact" : ""}`}>
      {collapsible ? (
        <button
          type="button"
          className="collapsible-header-btn personmapp-collapse-top"
          aria-expanded={true}
          onClick={() => onToggleCollapse?.()}
        >
          <span className="collapsible-header-main">
            <span className="kicker">{t("suspect.dossierKicker", undefined, locale)}</span>
            <strong>{suspect.name}</strong>
          </span>
          <span className="collapsible-chevron" aria-hidden="true">▾</span>
        </button>
      ) : null}
      <div className="person-side">
        <div className="photo-frame">
          <span className="paperclip" aria-hidden="true" />
          <img src={suspect.portrait} alt={t("suspect.portraitAlt", { name: suspect.name }, locale)} />
        </div>
        <div className="person-notes">
          {editable ? (
            <label className="note-edit">
              {t("suspect.notesLabel", undefined, locale)}
              <textarea
                value={draft}
                rows={6}
                maxLength={280}
                placeholder={t("suspect.notesPlaceholder", undefined, locale)}
                onChange={(event) => setDraft(event.target.value)}
                onBlur={() => {
                  if ((suspect.note?.text ?? "") !== draft.trim()) onSave?.(draft);
                }}
              />
            </label>
          ) : suspect.note?.text ? (
            <p className="ink-note" title={suspect.note.updatedBy ? t("suspect.notedBy", { name: suspect.note.updatedBy }, locale) : undefined}>
              {suspect.note.text}
            </p>
          ) : compact ? null : (
            <p className="ink-note empty">{t("suspect.noNotes", undefined, locale)}</p>
          )}
        </div>
      </div>
      <div className="person-body">
        <p className="kicker">{t("suspect.dossierKicker", undefined, locale)}</p>
        <h2>{suspect.name}</h2>
        <p className="fine">
          {t("suspect.ageYears", { age: suspect.age }, locale)} · {suspect.role}
        </p>
        {compact ? null : <p>{suspect.profile}</p>}
        <p className="alibi">
          <strong>{t("suspect.claimedAlibi", undefined, locale)}</strong> {suspect.claimedAlibi}
        </p>
        {!compact && suspect.dossierAudioUrl ? (
          <div className="audio dossier-audio" data-testid="suspect-dossier-audio">
            <span className="fine">{t("suspect.listenDossier", undefined, locale)}</span>
            <audio controls preload="none" src={suspect.dossierAudioUrl} onPlay={onPlayLocal} />
          </div>
        ) : null}
        <TestimonyPlayer
          audio={suspect.testimonyAudio}
          compact={compact}
          tvPaired={tvPaired}
          remotePlaying={remotePlaying}
          listenOnly={listenOnly}
          onPlayTv={onPlayTv}
          onPauseTv={onPauseTv}
          onPlayLocal={onPlayLocal}
        />
      </div>
    </article>
  );
}
