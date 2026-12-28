import { grisslehamn } from "./grisslehamn";
import type { MysteryCase } from "./types";

export const cases: Record<string, MysteryCase> = {
  [grisslehamn.id]: grisslehamn,
};

export const defaultCaseId = grisslehamn.id;

export function getCase(caseId: string): MysteryCase {
  const found = cases[caseId];
  if (!found) throw new Error(`Okänt fall: ${caseId}`);
  return found;
}

export type { MysteryCase } from "./types";
