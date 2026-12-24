# Utläggning och verifiering – Stora Mysterier

Kort handbok för lokal utveckling, tester och säker utläggning till Cloudflare Workers.
Alla kommandon körs i katalogen `stora-mysterier/`.

## 1. Lokal utveckling och verifiering

```bash
npm ci                                   # installera beroenden
npx wrangler d1 migrations apply DB --local
npm run dev                              # http://127.0.0.1:43123 (TV: /tv, admin: /admin)
```

| Kommando | Vad det gör |
| --- | --- |
| `npm run verify:all` | Hela kontrollkedjan: `validate-cases` → `typecheck` → `test` → `build` → `wrangler deploy --dry-run`. Lägger aldrig ut något. |
| `npm run validate-cases` | Kontrollerar att alla fall i fallmotorn är kompletta och lösbara. |
| `npm test` | Enhetstester (`tests/*.test.ts`). |
| `npm run test:e2e` | Startar själv en lokal `wrangler dev` på en ledig port (med `ADMIN_TOKEN=local-e2e-admin` och temporär databas), kör röktestet och en Playwright-svit: startsida/köppanel, admin-kodskapande, rumsanslutning, TV-parkoppling, korktavla, 3-nivås ledtrådstrappa, åtal → 8-stegs TV-upplösning, upplösningsljud (206) och spoilerfritt utredarbetyg. Servern stängs alltid ner efteråt. |
| `npm run test:smoke -- <baseUrl>` | Läser bara (GET) och kontrollerar `/`, `/tv`, `/admin`, `/api/cases`, ljudfiler (inkl. `Range` → 206) samt JS/CSS som sidorna refererar. Utan adress används `http://127.0.0.1:43123`; `BASE_URL=...` fungerar också. Lägg till `--check-site https://veckansfall.se/` för en extra kontroll. |

E2E-testet behöver Playwright och Chrome/Chromium. Playwright hittas automatiskt om det är installerat
(`npm i -D playwright`), annars kan `PLAYWRIGHT_MODULE` peka på en installation. Webbläsaren väljs med
`CHROME_PATH` om den är satt, annars auto-detekteras Chrome/Chromium. Skärmdumpar sparas om `E2E_SCREENSHOTS=<katalog>` sätts.

## 2. D1-migreringar

Migreringarna ligger i `migrations/`:

- `001_init.sql` – grundtabeller för spelkoder och TV-sessioner.
- `002_checkout_and_admin.sql` – tabellen `orders` och nya kolumner på `case_codes` (bakåtkompatibel).

```bash
npx wrangler d1 migrations apply DB --local    # lokal utvecklingsdatabas
npx wrangler d1 migrations list DB --remote    # se vilka som väntar i produktion (läser bara)
npx wrangler d1 migrations apply DB --remote   # applicera i produktion
```

Utläggningsskriptet kör **inte** migreringar automatiskt. Kör dem före deploy om nya migreringar finns,
eller lägg till `--migrate`: `bash scripts/deploy.sh --live --migrate`.

## 3. Worker-hemligheter för betalning

Betalning, presentkort, mejl och `/admin` är vilande tills hemligheterna är inlagda:
`STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `RESEND_API_KEY` och `ADMIN_TOKEN`.
Se **[CHECKOUT_SETUP.md](CHECKOUT_SETUP.md)** för exakta kommandon och Stripe-webhook.
Hemligheter läggs aldrig i git eller i `.env`-filer som committas.

## 4. Säker utläggning

1. **Torrkörning** (standard, ändrar inget):
   ```bash
   npm run deploy:dry
   ```
   Kör hela säkerhetskedjan och `wrangler deploy --dry-run`.
2. **Skarp utläggning** – kräver uttryckligen `--live`:
   ```bash
   npm run deploy:live
   ```
   Kör samma säkerhetskedja, sedan `npx wrangler deploy`, och därefter automatiskt röktestet mot
   `https://spela.veckansfall.se` (egen domän; `https://stora-mysterier.svenjanson.workers.dev` fungerar också) samt kontrollerar att `https://veckansfall.se/` svarar 200.
   Adresserna kan ändras med `LIVE_URL` och `SITE_URL`.

Utan `--live` gör `scripts/deploy.sh` aldrig någon riktig deploy.

> Obs: det äldre skriptet `npm run deploy` kör `wrangler d1 migrations apply DB --remote` och `wrangler deploy`
> direkt utan kontroller. Använd hellre `deploy:dry` / `deploy:live`.

## 5. CI

GitHub Actions-workflowen `.github/workflows/stora-mysterier-ci.yml` kör vid push/PR som rör `stora-mysterier/**`:
`npm ci`, `validate-cases`, `typecheck`, `test` och `build`. Den lägger aldrig ut något.

## 6. Egen domän och spelarlänkar

- `https://spela.veckansfall.se` är kopplad som Workers Custom Domain till `stora-mysterier` (gratis på Free-planen).
  `https://stora-mysterier.svenjanson.workers.dev` fortsätter fungera parallellt.
- Spelarlänkar i köp-, presentkorts- och adminmejl använder som standard `https://spela.veckansfall.se`,
  oavsett vilken adress anropet kom in på. Sätt miljövariabeln `PUBLIC_APP_URL` (t.ex.
  `https://stora-mysterier.svenjanson.workers.dev`) för att överstyra. Lokala adresser (`localhost`, `127.0.0.1`)
  lämnas alltid orörda.
- Röktestet efter skarp utläggning körs som standard mot `https://spela.veckansfall.se`
  (ändra med `LIVE_URL=...`).
