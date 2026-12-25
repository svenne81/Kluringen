# Veckans Fall – publik topplista

Cloudflare Worker + D1 bakom `https://api.veckansfall.se`. Gratisplanen (0 kr).

- Worker: `veckansfall-scoreboard`
- D1: `veckansfall-scoreboard` (`729ecf34-a95e-48ae-89c9-803a6800a789`), binding `DB`
- Egen domän: `api.veckansfall.se` (Workers Custom Domain)

## Endpoints

| Metod | Sökväg | Beskrivning |
| --- | --- | --- |
| GET | `/api/health` | Hälsokontroll |
| GET | `/api/scoreboard?week=<vN>&playerId=<uuid>` | Topp 20 per kategori (`rocket`, `streak`, `sharpEye`), antal spelare, aktiv vecka och egen placering |
| POST | `/api/scoreboard/sync` | Registrera/uppdatera smeknamn + statistik, valfritt raketresultat. Kräver `editToken`. |
| DELETE | `/api/scoreboard/me` | Ta bort sig själv. Kräver `playerId` + `editToken` (JSON-body eller query). |

`editToken` lagras bara som SHA-256-hash i D1. Högst ett raketresultat per (spelare, vecka) – första giltiga inskicket gäller.

## Deploy (via Cloudflare API)

`wrangler`-CLI:ts OAuth saknar rätt scope på Free-planen på den här maskinen, så deploy sker via Cloudflare API:t:

1. `npx esbuild src/index.ts --bundle --format=esm --outfile=build/worker.js`
2. `PUT /accounts/{account_id}/workers/scripts/veckansfall-scoreboard` som multipart med `metadata` (`main_module: worker.js`, D1-binding `DB`) och `worker.js`.
3. Schema: kör `schema.sql` mot D1 (säker att köra igen).

## Tester

`npx tsx scoreboard-worker/test/validate.test.ts` (ingår i `npm test`).
`node scoreboard-worker/test/smoke-live.mjs` kör ett röktest mot live-API:t och tar bort sin testspelare efteråt.
