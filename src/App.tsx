import { useEffect, useState, type MouseEvent } from "react";
import { ABOUT_PATH, CONTACT_PATH } from "./config/site";
import { AboutView } from "./components/AboutView";
import { AdSlot } from "./components/AdSlot";
import { Archive } from "./components/Archive";
import { StatsPanel } from "./components/StatsPanel";
import { ScoreboardView } from "./components/ScoreboardView";
import { autoSyncScoreboard } from "./game/scoreboard";
import { StoraMysterierBridge } from "./components/StoraMysterierBridge";
import { ContactView } from "./components/ContactView";
import { CookieConsentBanner } from "./components/CookieConsentBanner";
import { DailyView } from "./components/DailyView";
import { HomeView } from "./components/HomeView";
import { HowItWorks } from "./components/HowItWorks";
import { Masthead, type View } from "./components/Masthead";
import { PrivacyView } from "./components/PrivacyView";
import { WeekendView } from "./components/WeekendView";
import { bonusStatusCopy } from "./game/attempts";
import { canResetWeek } from "./game/calendar";
import { resolvePlayableChallenge, type ChallengePayload } from "./game/challenge";
import { WEEKDAY_IDS } from "./game/types";
import { useGame } from "./game/useGame";
import { getCookieConsent, setCookieConsent } from "./lib/analytics";
import { canonicalUrlForPath, hrefForPath, pathForView, titleForView, viewFromPath } from "./lib/routes";

const DEFAULT_TITLE = "Veckans Fall – Dagliga kluringar & veckans deckarmysterium";

export function App() {
  const game = useGame();
  const initialChallenge = resolvePlayableChallenge(window.location.search, game.preview, game.now);
  const [activeChallenge, setActiveChallenge] = useState<ChallengePayload | null>(
    () => initialChallenge?.challenge ?? null,
  );
  const [view, setView] = useState<View>(() => {
    if (initialChallenge) {
      return initialChallenge.challenge.slot === "weekend"
        ? { name: "weekend" }
        : { name: "day", id: initialChallenge.challenge.slot };
    }
    return viewFromPath(window.location.pathname);
  });
  const [toast, setToast] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [cookieBannerOpen, setCookieBannerOpen] = useState(() => getCookieConsent() === null);

  useEffect(() => {
    if (initialChallenge && game.week.id !== initialChallenge.week.id) {
      game.selectWeek(initialChallenge.week.id);
    }
    // Run only once on initial mount for incoming challenge links
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function navigate(next: View) {
    setView(next);
    const nextUrl = hrefForPath(pathForView(next));
    const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
    const currentUrl = `${currentPath}${window.location.search}`;
    if (currentUrl !== nextUrl) {
      window.history.pushState({ view: next.name }, "", nextUrl);
    }
  }

  function followInternalLink(event: MouseEvent<HTMLAnchorElement>, next: View) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(next);
  }

  function chooseCookies(choice: "granted" | "denied") {
    setCookieConsent(choice);
    setCookieBannerOpen(false);
  }

  // Publik topplista: synka i bakgrunden när något löses (bara om spelaren gått med).
  useEffect(() => {
    void autoSyncScoreboard(game.save, new Date(), game.preview);
  }, [game.save, game.preview]);

  useEffect(() => {
    window.scrollTo(0, 0);
    const scroller = document.querySelector(".app-body");
    if (scroller instanceof HTMLElement) scroller.scrollTo(0, 0);
  }, [view, game.week.id]);

  useEffect(() => {
    document.title = titleForView(view, DEFAULT_TITLE);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      const path = pathForView(view);
      // GitHub Pages serverar katalogrutter med avslutande "/" (utan "/" blir det 301),
      // så canonical och og:url ska alltid peka på adressen med avslutande "/".
      const url = canonicalUrlForPath(path);
      canonical.setAttribute("href", url);
      const ogUrl = document.querySelector('meta[property="og:url"]');
      if (ogUrl) ogUrl.setAttribute("content", url);
    }
  }, [view]);

  useEffect(() => {
    function onPopState() {
      setView(viewFromPath(window.location.pathname));
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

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
          go: () => navigate({ name: "day", id: next }),
        };
      }
    } else if (!game.isLocked("weekend")) {
      return { label: "Fortsätt till helgmysteriet", go: () => navigate({ name: "weekend" }) };
    }
    return null;
  }

  return (
    <div className={cookieBannerOpen ? "app has-cookie-banner" : "app"}>
      <div className="app-body">
        <Masthead game={game} view={view} onNavigate={navigate} />
        <main>
          {view.name === "home" ? <HomeView game={game} onNavigate={navigate} onToast={setToast} /> : null}
          {view.name === "day" && activeDay ? (
            <DailyView
              key={activeDay.id}
              puzzle={activeDay}
              progress={game.progress.days[activeDay.id]}
              clueNumber={WEEKDAY_IDS.indexOf(activeDay.id) + 1}
              share={game.share}
              weekId={game.week.id}
              bonusNote={bonusStatusCopy(game.progress)}
              onBack={() => navigate({ name: "home" })}
              onHint={() => game.markHint(activeDay.id)}
              onSubmit={(raw, solveSeconds) => game.submitDay(activeDay.id, raw, solveSeconds)}
              onNext={nextStep(activeDay.id)?.go ?? null}
              nextLabel={nextStep(activeDay.id)?.label ?? null}
              onToast={setToast}
              locked={game.isLocked(activeDay.id)}
              timerEnabled={game.timerEnabled}
              onToggleTimer={game.toggleTimer}
              activeChallenge={activeChallenge}
              onDismissChallenge={() => setActiveChallenge(null)}
            />
          ) : null}
          {view.name === "weekend" ? (
            <WeekendView
              game={game}
              onBack={() => navigate({ name: "home" })}
              onToast={setToast}
              activeChallenge={activeChallenge}
              onDismissChallenge={() => setActiveChallenge(null)}
            />
          ) : null}
          {view.name === "privacy" ? (
            <PrivacyView onBack={() => navigate({ name: "home" })} onContact={() => navigate({ name: "contact" })} />
          ) : null}
          {view.name === "about" ? (
            <AboutView onBack={() => navigate({ name: "home" })} onContact={() => navigate({ name: "contact" })} />
          ) : null}
          {view.name === "contact" ? <ContactView onBack={() => navigate({ name: "home" })} /> : null}
          {view.name === "scoreboard" ? (
            <ScoreboardView game={game} onBack={() => navigate({ name: "home" })} onToast={setToast} />
          ) : null}

          {view.name === "home" ? (
            <div className="below-game">
              <AdSlot />
              <StatsPanel game={game} onToast={setToast} onOpenScoreboard={() => navigate({ name: "scoreboard" })} />
              <Archive game={game} onPick={() => navigate({ name: "home" })} />
              <StoraMysterierBridge />
              <HowItWorks />
            </div>
          ) : null}
        </main>
        <footer className="colophon">
          <p>
            {game.week.season} · {game.week.title}
          </p>
          <div className="footer-tools">
            <a
              className="text-button footer-link"
              data-testid="about-link"
              href={hrefForPath(ABOUT_PATH)}
              onClick={(event) => followInternalLink(event, { name: "about" })}
            >
              Om oss
            </a>
            <a
              className="text-button footer-link"
              data-testid="contact-link"
              href={hrefForPath(CONTACT_PATH)}
              onClick={(event) => followInternalLink(event, { name: "contact" })}
            >
              Kontakta oss
            </a>
            <button
              type="button"
              className="text-button"
              data-testid="privacy-link"
              onClick={() => navigate({ name: "privacy" })}
            >
              Integritetspolicy & cookies
            </button>
            <button
              type="button"
              className="text-button"
              data-testid="cookie-settings"
              onClick={() => setCookieBannerOpen(true)}
            >
              Cookieinställningar
            </button>
            {game.preview ? (
              <p className="preview-note" data-testid="preview-note">
                Förhandsvisning
              </p>
            ) : null}
            {canResetWeek(game.preview) ? (
              <button type="button" className="text-button" data-testid="reset-week" onClick={() => setConfirmReset(true)}>
                Nollställ veckan
              </button>
            ) : null}
          </div>
          <nav className="footer-info" aria-label="Information om Veckans Fall">
            <a href="/om/">Om Veckans Fall</a>
            <a href="/sa-spelar-du/">Så spelar du</a>
            <a href="/faq/">Vanliga frågor</a>
            <a href="/kontakt/">Kontakt</a>
            <a href="/integritetspolicy/">Integritetspolicy</a>
          </nav>
        </footer>
      </div>
      {confirmReset && canResetWeek(game.preview) ? (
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
                  navigate({ name: "home" });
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
        <p className={cookieBannerOpen ? "toast is-above-cookies" : "toast"} role="status">
          {toast}
        </p>
      ) : null}
      {cookieBannerOpen ? (
        <CookieConsentBanner
          onAccept={() => chooseCookies("granted")}
          onNecessary={() => chooseCookies("denied")}
          onPrivacy={() => navigate({ name: "privacy" })}
        />
      ) : null}
    </div>
  );
}
