import { ABOUT_PATH, CONTACT_PATH } from "../config/site";
import type { View } from "../components/Masthead";

export function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

export function viewFromPath(pathname: string): View {
  const path = normalizePath(pathname);
  if (path === ABOUT_PATH) return { name: "about" };
  if (path === CONTACT_PATH) return { name: "contact" };
  return { name: "home" };
}

export function pathForView(view: View): string {
  if (view.name === "about") return ABOUT_PATH;
  if (view.name === "contact") return CONTACT_PATH;
  return "/";
}

export function hrefForPath(path: string, search = window.location.search): string {
  return `${path}${search}`;
}

export function titleForView(view: View, fallback: string): string {
  if (view.name === "about") return "Om oss – Veckans Fall";
  if (view.name === "contact") return "Kontakta oss – Veckans Fall";
  if (view.name === "privacy") return "Integritetspolicy & cookies – Veckans Fall";
  return fallback;
}
