import { DEMO_CASE_ID, getDemoCase } from "../cases/registry";
import type { CaseCodeRecord } from "../game/types";
import { newDemoCode } from "../lib/ids";

export { DEMO_CASE_ID };

export interface DemoStore {
  createDemoCode(input: {
    code: string;
    caseId: string;
    now: Date;
    maxPlayers: number;
    note: string;
  }): Promise<CaseCodeRecord>;
}

export interface DemoRateLimiter {
  check(ip: string, nowMs?: number): { allowed: boolean; retryAfterSec: number };
}

export function createDemoRateLimiter(options?: {
  maxPerWindow?: number;
  windowMs?: number;
}): DemoRateLimiter {
  const maxPerWindow = options?.maxPerWindow ?? 10;
  const windowMs = options?.windowMs ?? 15 * 60_000;
  const hits = new Map<string, number[]>();

  return {
    check(ip: string, nowMs = Date.now()) {
      const key = (ip || "unknown").trim() || "unknown";
      const cutoff = nowMs - windowMs;
      const recent = (hits.get(key) ?? []).filter((ts) => ts > cutoff);
      if (recent.length >= maxPerWindow) {
        const oldest = recent[0] ?? nowMs;
        const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - nowMs) / 1000));
        hits.set(key, recent);
        return { allowed: false, retryAfterSec };
      }
      recent.push(nowMs);
      hits.set(key, recent);
      // Simple memory cap for long-lived worker isolates
      if (hits.size > 2000) {
        for (const [k, list] of hits.entries()) {
          if (list.every((ts) => ts <= cutoff)) hits.delete(k);
        }
      }
      return { allowed: true, retryAfterSec: 0 };
    },
  };
}

export interface DemoStartResult {
  status: number;
  body:
    | { roomCode: string; caseId: typeof DEMO_CASE_ID; isDemo: true }
    | { error: string; retryAfterSec?: number };
}

/**
 * Skapar ett helt kostnadsfritt smakprovsrum, strikt låst till DEMO_CASE_ID ("smakprov-vaxholm").
 * Ignorerar alltid eventuella caseId-fält i begäran — kan aldrig starta betalda fall.
 */
export async function handleDemoStart(input: {
  store: DemoStore;
  rateLimiter?: DemoRateLimiter;
  clientIp?: string;
  now?: Date;
  generateCode?: () => string;
}): Promise<DemoStartResult> {
  const now = input.now ?? new Date();
  const demoCase = getDemoCase();
  if (!demoCase || demoCase.id !== DEMO_CASE_ID) {
    return { status: 503, body: { error: "Smakprovet är inte tillgängligt just nu." } };
  }

  if (input.rateLimiter) {
    const verdict = input.rateLimiter.check(input.clientIp ?? "unknown", now.getTime());
    if (!verdict.allowed) {
      return {
        status: 429,
        body: {
          error: "För många provrum startade från samma adress. Vänta en liten stund och försök igen.",
          retryAfterSec: verdict.retryAfterSec,
        },
      };
    }
  }

  const gen = input.generateCode ?? newDemoCode;
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const code = gen();
    try {
      const record = await input.store.createDemoCode({
        code,
        caseId: DEMO_CASE_ID,
        now,
        maxPlayers: 4,
        note: "Gratis smakprov (/api/demo/start)",
      });
      return {
        status: 201,
        body: {
          roomCode: record.code,
          caseId: DEMO_CASE_ID,
          isDemo: true,
        },
      };
    } catch (err) {
      if (attempt === 7) {
        return {
          status: 500,
          body: {
            error: err instanceof Error ? err.message : "Kunde inte skapa provrum just nu.",
          },
        };
      }
    }
  }

  return { status: 500, body: { error: "Kunde inte skapa provrum just nu." } };
}
