import { grisslehamn } from "./grisslehamn";
import { siljan } from "./siljan";
import type { CaseStatus, MysteryCase } from "./types";

export interface CaseCatalogItem {
  id: string;
  title: string;
  subtitle: string;
  status: CaseStatus;
  locationLabel: string;
  durationLabel: string;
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

export function caseToCatalogItem(mystery: MysteryCase): CaseCatalogItem {
  return {
    id: mystery.id,
    title: mystery.title,
    subtitle: mystery.subtitle,
    status: mystery.catalog.status,
    locationLabel: mystery.catalog.locationLabel,
    durationLabel: mystery.catalog.durationLabel,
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
    return listCases()
      .filter((item) => item.catalog.status === "published")
      .map(caseToCatalogItem);
  }

  function getCatalogCase(caseId: string): CaseCatalogItem | null {
    const found = store.get(caseId);
    if (!found || found.catalog.status !== "published") return null;
    return caseToCatalogItem(found);
  }

  function getDefaultCaseId(): string {
    const published = listCases().find((item) => item.catalog.status === "published");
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
const REGISTERED_CASES: MysteryCase[] = [grisslehamn, siljan];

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
