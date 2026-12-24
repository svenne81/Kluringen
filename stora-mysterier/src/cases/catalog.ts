import {
  getCatalogCase as registryGetCatalogCase,
  listPublishedCatalog,
  type CaseCatalogItem,
} from "./registry";

export type { CaseCatalogItem };

/** Publicerade fall i katalogen, härledda direkt från fallregistret. */
export const CASE_CATALOG: CaseCatalogItem[] = listPublishedCatalog();

export function getPublishedCatalog(): CaseCatalogItem[] {
  return listPublishedCatalog();
}

export function getCatalogCase(caseId: string): CaseCatalogItem | null {
  return registryGetCatalogCase(caseId);
}

export function formatSek(amountOre: number): string {
  const kr = amountOre / 100;
  return Number.isInteger(kr) ? `${kr} kr` : `${kr.toFixed(2).replace(".", ",")} kr`;
}
