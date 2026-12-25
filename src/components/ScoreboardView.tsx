import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import {
  autoSyncScoreboard,
  fetchScoreboard,
  formatMs,
  joinScoreboard,
  leaveScoreboard,
  loadIdentity,
  weekLabel,
  type ScoreboardData,
  type ScoreboardEntry,
  type ScoreboardIdentity,
} from "../game/scoreboard";
import type { Game } from "../game/useGame";

type Tab = "rocket" | "streak" | "sharpEye";

const TABS: { id: Tab; label: string }[] = [
  { id: "rocket", label: "Veckans raket" },
  { id: "streak", label: "Längst svit" },
  { id: "sharpEye", label: "Skarpast öga" },
];

function RankList({
  entries,
  tab,
  emptyText,
}: {
  entries: ScoreboardEntry[];
  tab: Tab;
  emptyText: string;
}) {
  if (entries.length === 0) {
    return <p className="scoreboard-empty">{emptyText}</p>;
  }
  return (
    <ol className="scoreboard-list" data-testid={`scoreboard-list-${tab}`}>
      {entries.map((entry) => (
        <li key={`${entry.rank}-${entry.nickname}`} className={entry.isMe ? "scoreboard-row is-me" : "scoreboard-row"}>
          <span className="scoreboard-rank" aria-label={`Plats ${entry.rank}`}>
            {entry.rank}
          </span>
          <span className="scoreboard-name">
            {entry.nickname}
            {entry.isMe ? <span className="scoreboard-you"> (du)</span> : null}
          </span>
          <span className="scoreboard-score">
            {tab === "rocket" ? (
              formatMs(entry.weekendMs ?? 0)
            ) : tab === "streak" ? (
              <>
                <strong>{entry.bestDayStreak ?? 0}</strong>
                <small>
                  dagar i rad · nu {entry.currentDayStreak ?? 0} · {entry.bestWeekStreak ?? 0}{" "}
                  {(entry.bestWeekStreak ?? 0) === 1 ? "vecka" : "veckor"} i rad
                </small>
              </>
            ) : (
              <>
                <strong>{entry.firstTryNoHintCount ?? 0}</strong>
                <small>på första försöket</small>
              </>
            )}
          </span>
        </li>
      ))}
    </ol>
  );
}

export function ScoreboardView({
  game,
  onBack,
  onToast,
}: {
  game: Game;
  onBack: () => void;
  onToast: (message: string) => void;
}) {
  const [tab, setTab] = useState<Tab>("rocket");
  const [data, setData] = useState<ScoreboardData | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [identity, setIdentity] = useState<ScoreboardIdentity | null>(() => loadIdentity());
  const [nickname, setNickname] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [renaming, setRenaming] = useState(false);
  const [confirmLeave, setConfirmLeave] = useState(false);

  const joined = Boolean(identity?.joined);

  const reload = useCallback(async () => {
    setLoading(true);
    const current = loadIdentity();
    const result = await fetchScoreboard(undefined, current?.joined ? current.playerId : undefined);
    if (result.ok) {
      setData(result.data);
      setLoadError(null);
    } else {
      setLoadError(result.error);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const current = loadIdentity();
      if (current?.joined) {
        await autoSyncScoreboard(game.save, new Date(), game.preview);
      }
      if (!cancelled) await reload();
    })();
    return () => {
      cancelled = true;
    };
    // Synka och hämta en gång när vyn öppnas.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const rocketNote = useMemo(() => {
    if (!data) return null;
    const { scope, weekId } = data.rocket;
    if (scope === "current") return `Tider för ${weekLabel(weekId, game.weeks).toLocaleLowerCase("sv-SE")}.`;
    if (scope === "previous") {
      return `Inga tider för ${weekLabel(data.requestedWeekId, game.weeks).toLocaleLowerCase("sv-SE")} ännu – visar ${weekLabel(weekId, game.weeks).toLocaleLowerCase("sv-SE")}, den senaste veckan med tider.`;
    }
    return "Inga tider har skickats in än. Bli först på listan!";
  }, [data, game.weeks]);

  async function submitJoin(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setFormError(null);
    const result = await joinScoreboard(nickname, game.save, new Date(), game.preview);
    setBusy(false);
    if (!result.ok) {
      setFormError(result.error);
      return;
    }
    setIdentity(loadIdentity());
    setRenaming(false);
    setNickname("");
    onToast(renaming ? "Smeknamnet är ändrat" : "Du är med på topplistan");
    await reload();
  }

  async function leave() {
    setBusy(true);
    const result = await leaveScoreboard();
    setBusy(false);
    setConfirmLeave(false);
    if (!result.ok) {
      setFormError(result.error);
      return;
    }
    setIdentity(loadIdentity());
    onToast("Du är borttagen från topplistan");
    await reload();
  }

  const me = data?.me ?? null;

  return (
    <article className="scoreboard" data-testid="scoreboard-view">
      <button type="button" className="back" onClick={onBack}>
        Översikt
      </button>
      <p className="eyebrow">Publik topplista · öppen för alla</p>
      <h2>Topplistan</h2>
      <p className="scoreboard-intro">
        Här syns alla som har valt att vara med – inga konton, inga mejladresser, bara ett smeknamn.
        {data
          ? ` ${data.playerCount} ${data.playerCount === 1 ? "deckare är" : "deckare är"} med just nu.`
          : ""}
      </p>

      <div className="scoreboard-tabs" role="tablist" aria-label="Kategorier">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`tab-${item.id}`}
            aria-selected={tab === item.id}
            aria-controls={`panel-${item.id}`}
            className={tab === item.id ? "scoreboard-tab is-on" : "scoreboard-tab"}
            data-testid={`scoreboard-tab-${item.id}`}
            onClick={() => setTab(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <section
        className="scoreboard-panel"
        role="tabpanel"
        id={`panel-${tab}`}
        aria-labelledby={`tab-${tab}`}
        data-testid={`scoreboard-panel-${tab}`}
      >
        {loading && !data ? <p className="scoreboard-empty">Hämtar topplistan…</p> : null}
        {loadError ? (
          <div className="scoreboard-error" role="status" data-testid="scoreboard-error">
            <p>{loadError}</p>
            <button type="button" className="ghost" onClick={() => void reload()}>
              Försök igen
            </button>
          </div>
        ) : null}
        {data && !loadError ? (
          <>
            {tab === "rocket" ? (
              <>
                <h3>Veckans raket</h3>
                <p className="scoreboard-note" data-testid="rocket-scope">
                  {rocketNote}
                </p>
                <RankList
                  entries={data.rocket.entries}
                  tab="rocket"
                  emptyText="Ingen har skickat in en tid än. Lös helgmysteriet med tidtagning på, så hamnar du här."
                />
                <div className="scoreboard-rules">
                  <p>
                    Tiden räknas när <strong>tidtagning</strong> är på och helgmysteriet löses utan ledtråd. Klockan
                    startar när du öppnar helgmysteriet.
                  </p>
                  {!game.timerEnabled ? (
                    <button
                      type="button"
                      className="ghost"
                      data-testid="scoreboard-enable-timer"
                      onClick={() => {
                        game.toggleTimer();
                        onToast("Tidtagning är på");
                      }}
                    >
                      Slå på tidtagning
                    </button>
                  ) : (
                    <p className="scoreboard-timer-on" data-testid="scoreboard-timer-on">
                      Tidtagning är på.
                    </p>
                  )}
                </div>
              </>
            ) : null}
            {tab === "streak" ? (
              <>
                <h3>Längst svit</h3>
                <p className="scoreboard-note">
                  Flest vardagskluringar lösta på rätt dag i rad. Rekordsviten avgör placeringen.
                </p>
                <RankList entries={data.streak.entries} tab="streak" emptyText="Ingen är med på listan än." />
              </>
            ) : null}
            {tab === "sharpEye" ? (
              <>
                <h3>Skarpast öga</h3>
                <p className="scoreboard-note">Flest kluringar lösta på första försöket utan ledtråd.</p>
                <RankList entries={data.sharpEye.entries} tab="sharpEye" emptyText="Ingen är med på listan än." />
              </>
            ) : null}
          </>
        ) : null}
      </section>

      <section className="scoreboard-join" aria-labelledby="scoreboard-join-title" data-testid="scoreboard-join">
        {joined && identity ? (
          <>
            <p className="eyebrow">Din plats</p>
            <h3 id="scoreboard-join-title">Du är med som {identity.nickname}</h3>
            {me ? (
              <ul className="scoreboard-my-ranks">
                <li>
                  Veckans raket: <strong>{me.ranks.rocket ? `plats ${me.ranks.rocket}` : "ingen tid än"}</strong>
                </li>
                <li>
                  Längst svit: <strong>{me.ranks.streak ? `plats ${me.ranks.streak}` : "–"}</strong>
                </li>
                <li>
                  Skarpast öga: <strong>{me.ranks.sharpEye ? `plats ${me.ranks.sharpEye}` : "–"}</strong>
                </li>
              </ul>
            ) : (
              <p className="scoreboard-note">Din placering visas när topplistan har hämtats.</p>
            )}
            <p className="scoreboard-note">Dina resultat synkas automatiskt när du löser en kluring eller ett helgmysterium.</p>
            {renaming ? (
              <form className="scoreboard-form" onSubmit={submitJoin}>
                <label htmlFor="scoreboard-nickname">Nytt smeknamn</label>
                <input
                  id="scoreboard-nickname"
                  data-testid="scoreboard-nickname"
                  value={nickname}
                  maxLength={20}
                  autoComplete="off"
                  onChange={(event) => setNickname(event.target.value)}
                />
                <div className="scoreboard-form-actions">
                  <button type="submit" className="primary" disabled={busy || nickname.trim().length < 2}>
                    Spara smeknamn
                  </button>
                  <button type="button" className="ghost" onClick={() => setRenaming(false)}>
                    Avbryt
                  </button>
                </div>
              </form>
            ) : confirmLeave ? (
              <div className="scoreboard-form-actions">
                <p>Ta bort ditt smeknamn och dina resultat från topplistan?</p>
                <button type="button" className="primary" data-testid="scoreboard-confirm-leave" disabled={busy} onClick={() => void leave()}>
                  Ja, ta bort mig
                </button>
                <button type="button" className="ghost" onClick={() => setConfirmLeave(false)}>
                  Avbryt
                </button>
              </div>
            ) : (
              <div className="scoreboard-form-actions">
                <button
                  type="button"
                  className="ghost"
                  data-testid="scoreboard-rename"
                  onClick={() => {
                    setNickname(identity.nickname);
                    setRenaming(true);
                  }}
                >
                  Byt smeknamn
                </button>
                <button type="button" className="text-button" data-testid="scoreboard-leave" onClick={() => setConfirmLeave(true)}>
                  Ta bort mig från topplistan
                </button>
              </div>
            )}
            {formError ? (
              <p className="feedback" role="alert">
                {formError}
              </p>
            ) : null}
          </>
        ) : (
          <>
            <p className="eyebrow">Frivilligt</p>
            <h3 id="scoreboard-join-title">Vill du synas på topplistan?</h3>
            <p className="scoreboard-note">
              Välj ett smeknamn – inget konto och ingen mejladress behövs. Ditt smeknamn och dina resultat blir synliga
              för alla. Du kan byta namn eller ta bort dig när du vill.
            </p>
            <form className="scoreboard-form" onSubmit={submitJoin}>
              <label htmlFor="scoreboard-nickname">Smeknamn</label>
              <input
                id="scoreboard-nickname"
                data-testid="scoreboard-nickname"
                value={nickname}
                maxLength={20}
                placeholder="T.ex. Deckare i dimman"
                autoComplete="off"
                onChange={(event) => setNickname(event.target.value)}
              />
              <button type="submit" className="primary" data-testid="scoreboard-join-button" disabled={busy || nickname.trim().length < 2}>
                {busy ? "Skickar…" : "Gå med på topplistan"}
              </button>
            </form>
            {formError ? (
              <p className="feedback" role="alert" data-testid="scoreboard-form-error">
                {formError}
              </p>
            ) : null}
          </>
        )}
      </section>
    </article>
  );
}
