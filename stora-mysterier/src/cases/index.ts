export {
  caseRegistry,
  caseToCatalogItem,
  createCaseRegistry,
  getCase,
  getCatalogCase,
  getDefaultCaseId,
  listCases,
  listPublishedCatalog,
  registerCase,
  requireCase,
  type CaseCatalogItem,
  type CaseRegistry,
} from "./registry";
export type { MysteryCase } from "./types";

import { getDefaultCaseId, listCases } from "./registry";
import type { MysteryCase } from "./types";

/** Bakåtkompatibel uppslagstabell för befintliga anropare. */
export function getCasesMap(): Record<string, MysteryCase> {
  return Object.fromEntries(listCases().map((item) => [item.id, item]));
}

export const defaultCaseId = getDefaultCaseId();
