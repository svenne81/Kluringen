import { grisslehamn } from "./grisslehamn";
import { siljan } from "./siljan";
import { visby } from "./visby";
import { marstrand } from "./marstrand";
import { abisko } from "./abisko";
import { kalmar } from "./kalmar";
import { are } from "./are";
import { ystad } from "./ystad";
import { hogakusten } from "./hogakusten";
import { orebro } from "./orebro";
import { karlskrona } from "./karlskrona";
import { sigtuna } from "./sigtuna";
import { vaxholmDemo } from "./vaxholm-demo";
import type { CaseStatus, MysteryCase, PublicationStatus } from "./types";
import metricsData from "./case-metrics-data.json";
import { formatPlayTime, type CaseMetrics, type StoredCaseMetrics } from "./case-metrics";

export interface CaseCatalogItem {
  id: string;
  title: string;
  subtitle: string;
  status: CaseStatus;
  publicationStatus: PublicationStatus;
  locationLabel: string;
  durationLabel: string;
  metrics?: CaseMetrics;
  playersLabel: string;
  priceOre: number;
  priceSek: number;
  currency: "sek";
  teaser: string;
  highlights: string[];
  badge?: string;
  accentColor?: string;
  giftPlaceholder?: string;
}

export function resolveCasePublicationStatus(mystery: MysteryCase): CaseStatus {
  if (mystery.publicationStatus) return mystery.publicationStatus;
  if (mystery.catalog.publicationStatus) return mystery.catalog.publicationStatus;
  return mystery.catalog.status;
}

export const DEMO_CASE_ID = "smakprov-vaxholm";

export function isCaseDemo(mystery: MysteryCase): boolean {
  return Boolean(mystery.isDemo) || resolveCasePublicationStatus(mystery) === "demo";
}

export function isCasePublished(mystery: MysteryCase): boolean {
  return (
    resolveCasePublicationStatus(mystery) === "published" &&
    mystery.catalog.status === "published"
  );
}

export function getCaseMetrics(caseId: string): CaseMetrics | undefined {
  const m = (metricsData as Record<string, StoredCaseMetrics | undefined>)[caseId];
  if (!m) return undefined;
  // Endast publik information; inga detaljer om fallens lösning.
  return {
    difficulty: m.difficulty,
    difficultyScore: m.difficultyScore,
    playTimeMin: m.playTimeMin,
    playTimeMax: m.playTimeMax,
  };
}

export function getPublishedPlayTimeRange(): Pick<CaseMetrics, "playTimeMin" | "playTimeMax"> | undefined {
  const metrics = listPublishedCatalog().flatMap((c) => (c.metrics ? [c.metrics] : []));
  if (!metrics.length) return undefined;
  return {
    playTimeMin: Math.min(...metrics.map((m) => m.playTimeMin)),
    playTimeMax: Math.max(...metrics.map((m) => m.playTimeMax)),
  };
}

export function caseToCatalogItem(mystery: MysteryCase): CaseCatalogItem {
  const metrics = getCaseMetrics(mystery.id);
  const pubStatus: PublicationStatus = isCasePublished(mystery) ? "published" : isCaseDemo(mystery) ? "demo" : "upcoming";
  return {
    id: mystery.id,
    title: mystery.title,
    subtitle: mystery.subtitle,
    status: mystery.catalog.status,
    publicationStatus: pubStatus,
    locationLabel: mystery.catalog.locationLabel,
    durationLabel: metrics ? formatPlayTime(metrics, "sv") : mystery.catalog.durationLabel,
    ...(metrics ? { metrics } : {}),
    playersLabel: mystery.catalog.playersLabel,
    priceOre: mystery.catalog.priceOre,
    priceSek: mystery.catalog.priceOre / 100,
    currency: mystery.catalog.currency,
    teaser: mystery.catalog.teaser,
    highlights: [...mystery.catalog.highlights],
    badge: mystery.catalog.badge,
    accentColor: mystery.catalog.accentColor,
    giftPlaceholder: mystery.catalog.giftPlaceholder,
  };
}

export interface CaseRegistry {
  getCase(caseId: string): MysteryCase | null;
  requireCase(caseId: string): MysteryCase;
  listCases(): MysteryCase[];
  listPublishedCatalog(): CaseCatalogItem[];
  getCatalogCase(caseId: string): CaseCatalogItem | null;
  getDefaultCaseId(): string;
  registerCase(mystery: MysteryCase): () => void;
}

export function createCaseRegistry(initialCases: MysteryCase[]): CaseRegistry {
  const store = new Map<string, MysteryCase>();
  for (const item of initialCases) {
    store.set(item.id, item);
  }

  function getCase(caseId: string): MysteryCase | null {
    return store.get(caseId) ?? null;
  }

  function requireCase(caseId: string): MysteryCase {
    const found = store.get(caseId);
    if (!found) {
      throw new Error(`Okänt fall: "${caseId}". Kontrollera spelkoden eller kontakta supporten.`);
    }
    return found;
  }

  function listCases(): MysteryCase[] {
    return Array.from(store.values());
  }

  function listPublishedCatalog(): CaseCatalogItem[] {
    return listCases().filter(isCasePublished).map(caseToCatalogItem);
  }

  function getCatalogCase(caseId: string): CaseCatalogItem | null {
    const found = store.get(caseId);
    if (!found || !isCasePublished(found)) return null;
    return caseToCatalogItem(found);
  }

  function getDefaultCaseId(): string {
    const published = listCases().find(isCasePublished);
    const first = published ?? listCases()[0];
    if (!first) {
      throw new Error("Inga fall är registrerade i fallregistret.");
    }
    return first.id;
  }

  function registerCase(mystery: MysteryCase): () => void {
    const previous = store.get(mystery.id);
    store.set(mystery.id, mystery);
    return () => {
      if (previous) {
        store.set(mystery.id, previous);
      } else {
        store.delete(mystery.id);
      }
    };
  }

  return {
    getCase,
    requireCase,
    listCases,
    listPublishedCatalog,
    getCatalogCase,
    getDefaultCaseId,
    registerCase,
  };
}

/**
 * Enda stället där produktionsfall registreras.
 * För att lägga till ett nytt fall: importera det ovan och lägg till det i listan nedan.
 */
const REGISTERED_CASES: MysteryCase[] = [grisslehamn, siljan, visby, marstrand, abisko, kalmar, are, ystad, hogakusten, orebro, karlskrona, sigtuna, vaxholmDemo];

export const caseRegistry: CaseRegistry = createCaseRegistry(REGISTERED_CASES);

export const getCase = (caseId: string): MysteryCase | null => caseRegistry.getCase(caseId);
export const requireCase = (caseId: string): MysteryCase => caseRegistry.requireCase(caseId);
export const listCases = (): MysteryCase[] => caseRegistry.listCases();
export const listPublishedCatalog = (): CaseCatalogItem[] => caseRegistry.listPublishedCatalog();
export const getCatalogCase = (caseId: string): CaseCatalogItem | null =>
  caseRegistry.getCatalogCase(caseId);
export const getDefaultCaseId = (): string => caseRegistry.getDefaultCaseId();
export const registerCase = (mystery: MysteryCase): (() => void) =>
  caseRegistry.registerCase(mystery);
export const getDemoCase = (): MysteryCase | null => caseRegistry.getCase(DEMO_CASE_ID);
