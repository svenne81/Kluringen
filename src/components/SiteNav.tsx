import type { MouseEvent } from "react";
import { SCOREBOARD_PATH } from "../lib/routes";
import { hrefForPath } from "../lib/routes";
import type { View } from "./Masthead";

const LINKS: { view?: View; path: string; label: string; testId: string }[] = [
  { view: { name: "home" }, path: "/", label: "Spelet", testId: "nav-home" },
  { view: { name: "scoreboard" }, path: SCOREBOARD_PATH, label: "Topplista", testId: "nav-scoreboard" },
  { path: "/om/", label: "Om oss", testId: "nav-about" },
  { path: "/uppdateringar/", label: "Uppdateringar", testId: "nav-updates" },
  { path: "/kontakt/", label: "Kontakt", testId: "nav-contact" },
];

function isPlainLeftClick(event: MouseEvent<HTMLAnchorElement>) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

export function SiteNav({
  view,
  onNavigate,
  labelledBy,
}: {
  view: View;
  onNavigate: (view: View) => void;
  labelledBy?: string;
}) {
  return (
    <nav className="site-nav" aria-label={labelledBy ?? "Webbplats"}>
      {LINKS.map((link) => {
        const current =
          (link.view?.name === "home" && (view.name === "home" || view.name === "day" || view.name === "weekend")) ||
          view.name === link.view?.name;
        return (
          <a
            key={link.path}
            href={link.view ? hrefForPath(link.path) : link.path}
            data-testid={link.testId}
            aria-current={current ? "page" : undefined}
            onClick={(event) => {
              if (!link.view || !isPlainLeftClick(event)) return;
              event.preventDefault();
              onNavigate(link.view);
            }}
          >
            {link.label}
          </a>
        );
      })}
    </nav>
  );
}
