import { ABOUT_PATH, CONTACT_PATH } from "../config/site";
import type { View } from "../components/Masthead";

export const SCOREBOARD_PATH = "/topplista";

export function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

export function viewFromPath(pathname: string): View {
  const path = normalizePath(pathname);
  if (path === ABOUT_PATH) return { name: "about" };
  if (path === CONTACT_PATH) return { name: "contact" };
  if (path === SCOREBOARD_PATH) return { name: "scoreboard" };
  return { name: "home" };
}

export function pathForView(view: View): string {
  if (view.name === "about") return ABOUT_PATH;
  if (view.name === "contact") return CONTACT_PATH;
  if (view.name === "scoreboard") return SCOREBOARD_PATH;
  return "/";
}

/** Absolut, indexerbar adress för en vy. Katalogrutter får alltid avslutande "/". */
export function canonicalUrlForPath(path: string): string {
  const normalized = normalizePath(path);
  return normalized === "/" ? "https://veckansfall.se/" : `https://veckansfall.se${normalized}/`;
}

export function hrefForPath(path: string, search = window.location.search): string {
  return `${path}${search}`;
}

export function titleForView(view: View, fallback: string): string {
  if (view.name === "about") return "Om oss – Veckans Fall";
  if (view.name === "contact") return "Kontakta oss – Veckans Fall";
  if (view.name === "privacy") return "Integritetspolicy & cookies – Veckans Fall";
  if (view.name === "scoreboard") return "Topplistan – Veckans Fall";
  return fallback;
}
