import type { EvidenceKind } from "@/cases/types";

const KIND_LABELS: Record<EvidenceKind, { sv: string; en: string }> = {
  rapport: { sv: "Rapport", en: "Report" },
  obduktion: { sv: "Obduktion", en: "Autopsy" },
  rattslakare: { sv: "Rättsläkare", en: "Medical examiner" },
  brottsplats: { sv: "Brottsplats", en: "Crime scene" },
  kvitto: { sv: "Kvitto", en: "Receipt" },
  sms: { sv: "SMS", en: "SMS" },
  karta: { sv: "Karta", en: "Map" },
  tidtabell: { sv: "Tidtabell", en: "Timetable" },
  foto: { sv: "Foto", en: "Photo" },
  cctv: { sv: "Övervakning", en: "CCTV" },
  ljud: { sv: "Ljud", en: "Audio" },
  anteckning: { sv: "Anteckning", en: "Note" },
  logg: { sv: "Logg", en: "Log" },
  bank: { sv: "Bank", en: "Bank" },
  vittne: { sv: "Vittne", en: "Witness" },
  brev: { sv: "Brev", en: "Letter" },
  register: { sv: "Register", en: "Register" },
  lab: { sv: "Labb", en: "Lab" },
  exhibit: { sv: "Beslag", en: "Exhibit" },
  urklipp: { sv: "Urklipp", en: "Clipping" },
};

/** Visningsetikett för en bevissort. Andra korttyper (Aktmapp, Tidslinje, Misstänkt, Notis) visas som de är. */
export function evidenceKindLabel(kind: string, locale: "sv" | "en" = "sv"): string {
  const entry = (KIND_LABELS as Record<string, { sv: string; en: string }>)[kind];
  return entry ? entry[locale] : kind;
}
