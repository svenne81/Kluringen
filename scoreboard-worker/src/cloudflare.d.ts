// Minimala typdeklarationer för Cloudflare Workers/D1 (så att typecheck fungerar utan extra paket).
interface D1Meta { changes?: number }
interface D1Result<T = unknown> { results: T[]; success: boolean; meta: D1Meta }
interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = unknown>(column?: string): Promise<T | null>;
  all<T = unknown>(): Promise<D1Result<T>>;
  run<T = unknown>(): Promise<D1Result<T>>;
}
interface D1Database {
  prepare(query: string): D1PreparedStatement;
  batch<T = unknown>(statements: D1PreparedStatement[]): Promise<D1Result<T>[]>;
}
