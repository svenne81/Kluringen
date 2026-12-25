import { t, useLocale } from "@/i18n";
import { useMemo, useState } from "react";
import { boardCards, boardFilterLabel, type BoardCard } from "@/components/CorkBoard";
import { parseStageIntroClipId, stageIntroClipId } from "@/game/audio";
import type { RoomAction } from "@/game/engine";
import type { BoardFilter, BoardFilterCategory, BoardNoteColor } from "@/game/types";
import type { RoomView } from "@/game/view";

const CATEGORY_OPTIONS: { id: BoardFilterCategory; label: string }[] = [
  { id: "suspects", label: "Misstänkta" },
  { id: "photos", label: "Foton" },
  { id: "documents", label: "Dokument" },
  { id: "audio", label: "Ljud" },
  { id: "notes", label: "Notiser" },
];

const NOTE_COLORS: { id: BoardNoteColor; label: string }[] = [
  { id: "yellow", label: "Gul" },
  { id: "pink", label: "Rosa" },
  { id: "mint", label: "Mint" },
];

function isSameFilter(a: BoardFilter, b: BoardFilter): boolean {
  if (a.kind !== b.kind) return false;
  if (a.kind === "stage" && b.kind === "stage") return a.stage === b.stage;
  if (a.kind === "category" && b.kind === "category") return a.category === b.category;
  return true;
}

export function BoardToolsPanel({
  view,
  act,
}: {
  view: RoomView;
  act: (action: RoomAction) => Promise<boolean>;
}) {
  const cards = useMemo(() => boardCards(view), [view]);
  const [locale] = useLocale();
  const [fromId, setFromId] = useState("");
  const [toId, setToId] = useState("");
  const [linkLabel, setLinkLabel] = useState("");
  const [noteText, setNoteText] = useState("");
  const [noteColor, setNoteColor] = useState<BoardNoteColor>("yellow");

  const filter = view.boardFilter ?? { kind: "all" };
  const links = view.boardLinks ?? [];
  const notes = view.boardNotes ?? [];

  const titleById = useMemo(() => {
    const map = new Map<string, string>();
    for (const card of cards) map.set(card.id, card.title);
    return map;
  }, [cards]);

  const groupedCards = useMemo(() => {
    const groups: { label: string; items: BoardCard[] }[] = [
      { label: "Misstänkta", items: cards.filter((c) => c.group === "suspects") },
      { label: "Bevis", items: cards.filter((c) => c.group === "photos" || c.group === "documents" || c.group === "audio") },
      { label: "Egna notiser", items: cards.filter((c) => c.group === "notes") },
      { label: "Översikt", items: cards.filter((c) => c.group === "overview") },
    ];
    return groups.filter((group) => group.items.length > 0);
  }, [cards]);

  const unlockedStages = useMemo(() => {
    const evidenceStages = new Set(view.evidence.map((item) => item.stage));
    return view.stages.filter((stage) => stage.completed || stage.open || evidenceStages.has(stage.number));
  }, [view.stages, view.evidence]);

  const effectiveFrom = fromId && titleById.has(fromId) ? fromId : cards[0]?.id ?? "";
  const effectiveTo =
    toId && titleById.has(toId) && toId !== effectiveFrom
      ? toId
      : cards.find((c) => c.id !== effectiveFrom)?.id ?? "";

  async function handleAddLink(event: React.FormEvent) {
    event.preventDefault();
    if (!effectiveFrom || !effectiveTo || effectiveFrom === effectiveTo) return;
    const ok = await act({
      type: "addBoardLink",
      fromId: effectiveFrom,
      toId: effectiveTo,
      label: linkLabel.trim() || undefined,
    });
    if (ok) {
      setLinkLabel("");
    }
  }

  async function handleAddNote(event: React.FormEvent) {
    event.preventDefault();
    if (!noteText.trim()) return;
    const ok = await act({
      type: "addBoardNote",
      text: noteText.trim(),
      color: noteColor,
    });
    if (ok) {
      setNoteText("");
    }
  }

  const soundscape = view.soundscape ?? { ambientEnabled: true, cuesEnabled: true, ambientVolume: 0.2 };
  const introStages = useMemo(
    () =>
      view.stages.filter(
        (stage) =>
          Boolean(stage.introAudioUrl) &&
          (stage.completed || stage.open || stage.number === 1 || view.consumed),
      ),
    [view.stages, view.consumed],
  );
  const currentIntroStage =
    introStages.find((stage) => stage.open) ?? introStages[introStages.length - 1] ?? null;
  const playingIntroStageNum =
    view.tv.audio.playing && view.tv.audio.clipId ? parseStageIntroClipId(view.tv.audio.clipId) : null;

  return (
    <section className="stack board-tools" aria-label="Tavla, ljudlandskap, röda trådar och notislappar">
      {/* 0. TV-ljud & etapp-intron */}
      <article className="card board-tool-card" data-testid="soundscape-panel">
        <p className="kicker">TV-ljud</p>
        <h2>TV-ljud &amp; etapp-intron</h2>
        <p className="board-tool-help">
          Styr bakgrundsatmosfär, diskreta ljudsignaler och upplästa kapitel-intron på TV:n.
        </p>
        <div className="soundscape-toggles" role="group" aria-label="Ljudlandskap på TV">
          <button
            type="button"
            className={"filter-chip" + (soundscape.ambientEnabled ? " active" : "")}
            aria-pressed={soundscape.ambientEnabled}
            data-testid="toggle-ambient"
            onClick={() => void act({ type: "setSoundscape", ambientEnabled: !soundscape.ambientEnabled })}
          >
            Bakgrundsatmosfär: {soundscape.ambientEnabled ? "På" : "Av"}
          </button>
          <button
            type="button"
            className={"filter-chip" + (soundscape.cuesEnabled ? " active" : "")}
            aria-pressed={soundscape.cuesEnabled}
            data-testid="toggle-cues"
            onClick={() => void act({ type: "setSoundscape", cuesEnabled: !soundscape.cuesEnabled })}
          >
            Ljudsignaler: {soundscape.cuesEnabled ? "På" : "Av"}
          </button>
        </div>
        <label className="soundscape-volume">
          <span>Atmosfärsvolym: <strong>{Math.round(soundscape.ambientVolume * 100)} %</strong></span>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={Math.round(soundscape.ambientVolume * 100)}
            disabled={!soundscape.ambientEnabled}
            onChange={(e) =>
              void act({ type: "setSoundscape", ambientVolume: Number(e.target.value) / 100 })
            }
          />
        </label>
        {introStages.length > 0 ? (
          <div className="stage-intro-controls">
            {currentIntroStage ? (
              <button
                type="button"
                className="primary"
                data-testid="play-current-stage-intro"
                onClick={() => {
                  if (playingIntroStageNum === currentIntroStage.number) {
                    void act({
                      type: "audio",
                      clipId: stageIntroClipId(currentIntroStage.number),
                      playing: false,
                      offsetMs: 0,
                    });
                  } else {
                    void act({ type: "playStageIntro", stageNumber: currentIntroStage.number });
                  }
                }}
              >
                {playingIntroStageNum === currentIntroStage.number
                  ? `⏸ Pausa intro (${currentIntroStage.title})`
                  : `🔊 Spela etapp-intro på TV (${currentIntroStage.title})`}
              </button>
            ) : null}
            {introStages.length > 1 ? (
              <div className="board-filter-chips stage-intro-chips" role="group" aria-label="Spela upplåst kapitel-intro">
                {introStages.map((stage) => {
                  const isPlaying = playingIntroStageNum === stage.number;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      className={"filter-chip" + (isPlaying ? " active" : "")}
                      aria-pressed={isPlaying}
                      onClick={() => {
                        if (isPlaying) {
                          void act({
                            type: "audio",
                            clipId: stageIntroClipId(stage.number),
                            playing: false,
                            offsetMs: 0,
                          });
                        } else {
                          void act({ type: "playStageIntro", stageNumber: stage.number });
                        }
                      }}
                    >
                      {isPlaying ? "⏸ " : "🔊 "}Etapp {stage.number}
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
        ) : null}
      </article>
      {/* 1. Filtrera TV-tavlan */}
      <article className="card board-tool-card">
        <p className="kicker">TV-tavlan</p>
        <h2>Filtrera tavlan</h2>
        <p className="board-tool-help">
          Aktivt filter: <strong>{boardFilterLabel(filter)}</strong>. Alla i rummet ser samma filtrering direkt på TV:n.
        </p>
        <div className="board-filter-chips" role="group" aria-label="Filtrera efter kategori">
          <button
            type="button"
            className={"filter-chip" + (isSameFilter(filter, { kind: "all" }) ? " active" : "")}
            aria-pressed={isSameFilter(filter, { kind: "all" })}
            onClick={() => void act({ type: "setBoardFilter", filter: { kind: "all" } })}
          >
            Alla
          </button>
          {CATEGORY_OPTIONS.map((opt) => {
            const target: BoardFilter = { kind: "category", category: opt.id };
            const active = isSameFilter(filter, target);
            return (
              <button
                key={opt.id}
                type="button"
                className={"filter-chip" + (active ? " active" : "")}
                aria-pressed={active}
                onClick={() => void act({ type: "setBoardFilter", filter: target })}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
        {unlockedStages.length > 0 ? (
          <div className="board-filter-chips board-stage-chips" role="group" aria-label="Filtrera efter etapp">
            {unlockedStages.map((stage) => {
              const target: BoardFilter = { kind: "stage", stage: stage.number };
              const active = isSameFilter(filter, target);
              return (
                <button
                  key={stage.id}
                  type="button"
                  className={"filter-chip" + (active ? " active" : "")}
                  aria-pressed={active}
                  onClick={() => void act({ type: "setBoardFilter", filter: target })}
                >
                  Etapp {stage.number}
                </button>
              );
            })}
          </div>
        ) : null}
      </article>

      {/* 2. Dra röd tråd */}
      <article className="card board-tool-card">
        <p className="kicker">Kopplingar ({links.length}/30)</p>
        <h2>Dra röd tråd</h2>
        <form className="board-form" onSubmit={(e) => void handleAddLink(e)}>
          <label>
            Från kort
            <select
              aria-label="Från kort"
              value={effectiveFrom}
              onChange={(e) => setFromId(e.target.value)}
            >
              {groupedCards.map((group) => (
                <optgroup key={group.label} label={group.label}>
                  {group.items.map((card) => (
                    <option key={card.id} value={card.id}>
                      {card.title}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
          <label>
            Till kort
            <select
              aria-label="Till kort"
              value={effectiveTo}
              onChange={(e) => setToId(e.target.value)}
            >
              {groupedCards.map((group) => (
                <optgroup key={group.label} label={group.label}>
                  {group.items.map((card) => (
                    <option key={card.id} value={card.id}>
                      {card.title}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
          <label>
            Etikett (valfri, max 40 tecken)
            <input
              type="text"
              maxLength={40}
              value={linkLabel}
              onChange={(e) => setLinkLabel(e.target.value)}
              placeholder="T.ex. Alibi spricker"
            />
          </label>
          <button
            type="submit"
            className="primary"
            disabled={!effectiveFrom || !effectiveTo || effectiveFrom === effectiveTo}
          >
            Fäst röd tråd
          </button>
        </form>

        {links.length > 0 ? (
          <ul className="board-item-list">
            {links.map((link) => (
              <li key={link.id} className="board-item-row">
                <div className="board-item-info">
                  <span className="board-link-pair">
                    {titleById.get(link.fromId) ?? link.fromId} ↔ {titleById.get(link.toId) ?? link.toId}
                  </span>
                  {link.label ? <span className="board-link-tag">{link.label}</span> : null}
                  <span className="board-item-meta">Av {link.createdBy}</span>
                </div>
                <button
                  type="button"
                  className="board-remove-btn"
                  aria-label="Ta bort röd tråd"
                  onClick={() => void act({ type: "removeBoardLink", linkId: link.id })}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="board-empty-hint">Inga röda trådar uppsatta än.</p>
        )}
      </article>

      {/* 3. Egna post-its */}
      <article className="card board-tool-card">
        <p className="kicker">Notislappar ({notes.length}/12)</p>
        <h2>Sätt upp post-it</h2>
        <form className="board-form" onSubmit={(e) => void handleAddNote(e)}>
          <label>
            Notis ({noteText.length}/120 tecken)
            <textarea
              rows={2}
              maxLength={120}
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="Skriv en kort teori, fråga eller påminnelse…"
            />
          </label>
          <div className="note-color-row" role="group" aria-label="Färg på notislapp">
            {NOTE_COLORS.map((color) => (
              <button
                key={color.id}
                type="button"
                className={"note-color-btn note-swatch-" + color.id + (noteColor === color.id ? " active" : "")}
                aria-pressed={noteColor === color.id}
                onClick={() => setNoteColor(color.id)}
              >
                {color.label}
              </button>
            ))}
          </div>
          <button type="submit" className="primary" disabled={!noteText.trim()}>
            Nåla upp på TV
          </button>
        </form>

        {notes.length > 0 ? (
          <ul className="board-item-list">
            {notes.map((note) => (
              <li key={note.id} className={"board-item-row board-note-item note-border-" + note.color}>
                <div className="board-item-info">
                  <span className="board-note-preview">{note.text}</span>
                  <span className="board-item-meta">Av {note.createdBy}</span>
                </div>
                <button
                  type="button"
                  className="board-remove-btn"
                  aria-label="Ta bort notislapp"
                  onClick={() => void act({ type: "removeBoardNote", noteId: note.id })}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="board-empty-hint">Inga egna notislappar på tavlan än.</p>
        )}
      </article>
    </section>
  );
}
