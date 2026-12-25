import type { MouseEvent } from "react";
import { ABOUT_PATH, CONTACT_PATH } from "../config/site";
import { SCOREBOARD_PATH } from "../lib/routes";
import { hrefForPath } from "../lib/routes";
import type { View } from "./Masthead";

const LINKS: { view: View; path: string; label: string; testId: string }[] = [
  { view: { name: "home" }, path: "/", label: "Spelet", testId: "nav-home" },
  { view: { name: "scoreboard" }, path: SCOREBOARD_PATH, label: "Topplista", testId: "nav-scoreboard" },
  { view: { name: "about" }, path: ABOUT_PATH, label: "Om oss", testId: "nav-about" },
  { view: { name: "contact" }, path: CONTACT_PATH, label: "Kontakta oss", testId: "nav-contact" },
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
          (link.view.name === "home" && (view.name === "home" || view.name === "day" || view.name === "weekend")) ||
          view.name === link.view.name;
        return (
          <a
            key={link.path}
            href={hrefForPath(link.path)}
            data-testid={link.testId}
            aria-current={current ? "page" : undefined}
            onClick={(event) => {
              if (!isPlainLeftClick(event)) return;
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
