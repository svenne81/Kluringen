# Lägger en lokal testkod för ett kommande fall direkt i lokal D1 (bara för e2e-kontroller).
import sqlite3, sys
c = sqlite3.connect(sys.argv[1])
c.execute("insert into case_codes (code, case_id, created_at, status, source, max_players) values (?, ?, '2026-12-31T00:00:00Z', 'unused', 'test', 4)", (sys.argv[2], sys.argv[3]))
c.commit()
