import { useEffect, useState } from "react";
import { AdSlot } from "./components/AdSlot";
import { Archive } from "./components/Archive";
import { DailyView } from "./components/DailyView";
import { HomeView } from "./components/HomeView";
import { HowItWorks } from "./components/HowItWorks";
import { Masthead, type View } from "./components/Masthead";
import { PrivacyView } from "./components/PrivacyView";
import { WeekendView } from "./components/WeekendView";
import { WEEKDAY_IDS } from "./game/types";
import { useGame } from "./game/useGame";

export function App() {
  const game = useGame();
  const [view, setView] = useState<View>({ name: "home" });
  const [toast, setToast] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view, game.week.id]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const activeDay = view.name === "day" ? game.week.days.find((day) => day.id === view.id) : undefined;

  function nextStep(id: (typeof WEEKDAY_IDS)[number]) {
    const index = WEEKDAY_IDS.indexOf(id);
    if (index < WEEKDAY_IDS.length - 1) {
      const next = WEEKDAY_IDS[index + 1];
      if (!game.isLocked(next)) {
        const puzzle = game.week.days.find((day) => day.id === next)!;
        return {
          label: `Fortsätt till ${puzzle.weekday.toLocaleLowerCase("sv-SE")}`,
          go: () => setView({ name: "day", id: next }),
        };
      }
    } else if (!game.isLocked("weekend")) {
      return { label: "Fortsätt till helgmysteriet", go: () => setView({ name: "weekend" }) };
    }
    return null;
  }

  return (
    <div className="app">
      <Masthead game={game} view={view} onNavigate={setView} />
      <main>
        {view.name === "home" ? <HomeView game={game} onNavigate={setView} onToast={setToast} /> : null}
        {view.name === "day" && activeDay ? (
          <DailyView
            key={activeDay.id}
            puzzle={activeDay}
            progress={game.progress.days[activeDay.id]}
            clueNumber={WEEKDAY_IDS.indexOf(activeDay.id) + 1}
            share={game.share}
            onBack={() => setView({ name: "home" })}
            onHint={() => game.markHint(activeDay.id)}
            onSubmit={(raw) => game.submitDay(activeDay.id, raw)}
            onNext={nextStep(activeDay.id)?.go ?? null}
            nextLabel={nextStep(activeDay.id)?.label ?? null}
            onToast={setToast}
            locked={game.isLocked(activeDay.id)}
          />
        ) : null}
        {view.name === "weekend" ? (
          <WeekendView game={game} onBack={() => setView({ name: "home" })} onToast={setToast} />
        ) : null}
        {view.name === "privacy" ? <PrivacyView onBack={() => setView({ name: "home" })} /> : null}

        {view.name === "home" ? (
          <div className="below-game">
            <AdSlot />
            <HowItWorks />
            <Archive game={game} onPick={() => setView({ name: "home" })} />
          </div>
        ) : null}
      </main>
      <footer className="colophon">
        <p>
          {game.week.season} · {game.week.title}
        </p>
        <div className="footer-tools">
          <button
            type="button"
            className="text-button"
            data-testid="privacy-link"
            onClick={() => setView({ name: "privacy" })}
          >
            Integritetspolicy & cookies
          </button>
          <button
            type="button"
            className="mode mode-discreet"
            role="switch"
            aria-checked={game.save.testMode}
            data-testid="testmode-switch"
            onClick={() => game.setTestMode(!game.save.testMode)}
          >
            <span>{game.save.testMode ? "Testläge" : "Kalenderläge"}</span>
            <span className="knob" aria-hidden="true">
              <i />
            </span>
          </button>
          <button type="button" className="text-button" data-testid="reset-week" onClick={() => setConfirmReset(true)}>
            Nollställ veckan
          </button>
        </div>
      </footer>
      {confirmReset ? (
        <div className="sheet-back" role="presentation" onClick={() => setConfirmReset(false)}>
          <div
            className="sheet"
            role="alertdialog"
            aria-labelledby="reset-title"
            aria-describedby="reset-copy"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id="reset-title">Nollställ veckan?</h2>
            <p id="reset-copy">Lösta dagar, ledtrådar och försök för den valda veckan tas bort. Svit och andra veckor lämnas.</p>
            <div className="actions">
              <button type="button" className="ghost" onClick={() => setConfirmReset(false)} autoFocus>
                Avbryt
              </button>
              <button
                type="button"
                className="primary"
                data-testid="confirm-reset"
                onClick={() => {
                  game.reset();
                  setConfirmReset(false);
                  setView({ name: "home" });
                  setToast("Veckan är nollställd");
                }}
              >
                Ja, nollställ
              </button>
            </div>
          </div>
        </div>
      ) : null}
      {toast ? (
        <p className="toast" role="status">
          {toast}
        </p>
      ) : null}
    </div>
  );
}
