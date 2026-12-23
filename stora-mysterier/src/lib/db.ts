import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { PGlite } from "@electric-sql/pglite";
import pg from "pg";

const databaseUrl = process.env.DATABASE_URL?.trim() ?? "";
const published = (process.env.CURSOR_APP_ID?.trim() ?? "") !== "";

type QueryResult<T> = { rows: T[] };

interface LocalDb {
  query: <T>(text: string, params?: unknown[]) => Promise<QueryResult<T>>;
  exec: (text: string) => Promise<unknown>;
}

const cache = globalThis as unknown as {
  vfPool?: pg.Pool;
  vfLocal?: Promise<LocalDb>;
  vfReady?: Promise<void>;
};

export async function sql<T = Record<string, unknown>>(
  text: string,
  params: unknown[] = [],
): Promise<T[]> {
  await ready();
  if (databaseUrl !== "") {
    cache.vfPool ??= new pg.Pool({ connectionString: databaseUrl, max: 5 });
    return (await cache.vfPool.query(text, params)).rows as T[];
  }
  const db = await localDb();
  return (await db.query<T>(text, params)).rows;
}

export async function exec(text: string): Promise<void> {
  await ready();
  if (databaseUrl !== "") {
    cache.vfPool ??= new pg.Pool({ connectionString: databaseUrl, max: 5 });
    await cache.vfPool.query(text);
    return;
  }
  const db = await localDb();
  await db.exec(text);
}

async function ready(): Promise<void> {
  cache.vfReady ??= init().catch((error: unknown) => {
    cache.vfReady = undefined;
    throw error;
  });
  await cache.vfReady;
}

async function init(): Promise<void> {
  const building =
    process.env.npm_lifecycle_event === "build" || process.env.NEXT_PHASE === "phase-production-build";
  if (published && !building && databaseUrl === "") {
    throw new Error("DATABASE_URL is not set: declare the database in cursor-app.json and publish again");
  }
  if (databaseUrl !== "") return;
  await localDb();
}

async function localDb(): Promise<LocalDb> {
  cache.vfLocal ??= startLocal().catch((error: unknown) => {
    cache.vfLocal = undefined;
    throw error;
  });
  return cache.vfLocal;
}

async function startLocal(): Promise<LocalDb> {
  const memory = process.env.VF_DB_MEMORY === "1" || process.env.NODE_ENV === "test";
  const db = new PGlite(memory ? undefined : ".pglite");
  await db.exec("create table if not exists schema_migrations (name text primary key)");
  const done = new Set(
    (await db.query<{ name: string }>("select name from schema_migrations")).rows.map((row) => row.name),
  );
  const dir = path.join(process.cwd(), "migrations");
  const files = (await readdir(dir).catch(() => [])).filter((file) => file.endsWith(".sql")).sort();
  for (const file of files.filter((name) => !done.has(name))) {
    const sqlText = await readFile(path.join(dir, file), "utf8");
    await db.transaction(async (tx) => {
      await tx.exec(sqlText);
      await tx.query("insert into schema_migrations (name) values ($1)", [file]);
    });
  }
  return db;
}
