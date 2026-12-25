-- Veckans Fall – publik topplista (Cloudflare D1)
-- Säker att köra flera gånger (IF NOT EXISTS).

CREATE TABLE IF NOT EXISTS players (
  player_id TEXT PRIMARY KEY,
  edit_token_hash TEXT NOT NULL,
  nickname TEXT NOT NULL,
  total_solved_days INTEGER NOT NULL DEFAULT 0,
  current_day_streak INTEGER NOT NULL DEFAULT 0,
  best_day_streak INTEGER NOT NULL DEFAULT 0,
  current_week_streak INTEGER NOT NULL DEFAULT 0,
  best_week_streak INTEGER NOT NULL DEFAULT 0,
  first_try_no_hint_count INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

-- Högst en raket-tid per (spelare, vecka). Första giltiga inskicket gäller.
CREATE TABLE IF NOT EXISTS rocket_results (
  player_id TEXT NOT NULL,
  week_id TEXT NOT NULL,
  weekend_ms INTEGER NOT NULL,
  submitted_at TEXT NOT NULL,
  PRIMARY KEY (player_id, week_id)
);

CREATE INDEX IF NOT EXISTS idx_rocket_week_ms ON rocket_results (week_id, weekend_ms);
CREATE INDEX IF NOT EXISTS idx_players_streak ON players (best_day_streak DESC, current_day_streak DESC);
CREATE INDEX IF NOT EXISTS idx_players_sharp ON players (first_try_no_hint_count DESC);

-- Enkel rate limiting med fasta tidsfönster per IP / spelare.
CREATE TABLE IF NOT EXISTS rate_limits (
  bucket TEXT PRIMARY KEY,
  window_start INTEGER NOT NULL,
  count INTEGER NOT NULL
);
