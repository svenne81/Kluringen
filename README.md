# Veckans Fall

Mobilanpassat veckopussel på svenska, publicerat på [veckansfall.se](https://veckansfall.se). Måndag–fredag är **dagens kluring** (ord, logik, siffror och chiffer). Lördag–söndag är **veckans deckarmysterium**. Varje löst vardag låser upp en ledtråd på bevistavlan.

Inget konto. Framsteg, försök, ledtrådar, svit och om en vardag löstes på rätt Stockholmsdag sparas i `localStorage`. Besökare följer alltid kalendern i Europe/Stockholm: dagens och tidigare vardagar är öppna, helgen från lördag, och tidigare veckor går att ta igen. Ägaren kan förhandsvisa kommande dagar och veckor med `?test=1` eller `?test=true`. **Nollställ veckan** visas bara i den förhandsvisningen, så vanliga besökare inte kan återställa förbrukade försök.

Missade dagar går att ta igen gratis. Varje vardag har högst tre försök; helgmysteriet har högst fem. Svit räknar vardagar lösta på rätt dag. Den 6:e bonusledtråden kräver att alla fem vardagarna löses på rätt dag, på första försöket och utan hjälpledtråd.

## Köra

```bash
npm install
npm test
npm run dev
```

## Veckopaket

`src/game/weeks/week01.ts`–`week04.ts` är kalenderlagda:

- 2026-V51 (internt v1): 14–20 december 2026, Herrgård Solvik
- 2026-V52 (internt v2): 21–27 december 2026, Fyrplatsen på Väderön
- 2026-V53 (internt v3): 28 december 2026–3 januari 2027, Julbordet på Brukshotellet
- 2027-V1 (internt v4): 4–10 januari 2027, Observatoriet på Kvarnberget

Visningsnamnen beräknas från veckornas startdatum som ISO-veckor. Interna id:n (v1, v2 …) används oförändrade för sparade framsteg, topplistan och delningslänkar.

Varje vardag har ledtrådstext och en `holds`-funktion. `npm test` brute-force:ar alla fyra mysterierna och kräver en unik lösning där varje vardagsledtråd behövs. Bonusledtråden ska stämma med den unika lösningen.

## Statistik och cookies

Google Analytics 4 (`G-6Y4V1PQ1X6`, även i `src/config/monetization.ts`) laddas med Consent Mode v2. Analys- och annonslagring är avstängd tills besökaren väljer **Godkänn** eller **Endast nödvändiga**. Valet sparas i `localStorage` under `veckansfall_cookie_consent`. Ägarens förhandsvisning (`?test=1` / `?test=true`) skickar inga anpassade spel-händelser.

## Annonser, affiliate och klippkort

Allt ligger i `src/config/monetization.ts`:

- `ADSENSE.clientId` är satt till `ca-pub-3728781994519127`. `ADSENSE.slotId` lämnas tomt tills Google godkänner sajten och en annonsenhet finns; då visas den diskreta redaktionella rutan. Sajten verifieras med meta-taggen och skriptet i `index.html` samt `public/ads.txt` (byggs till `dist/ads.txt`).
- `AFFILIATE.storytelUrl`, `nextoryUrl`, `liveItUrl` — affiliate-länkar på helgens resultatsida, märkta **Annonslänk**. Tomma URL:er döljer kortet.
- `ENABLE_PAID_CLUES` — `false` tills Stripe-klippkort faktiskt ska synas. Ingen köpknapp visas medan flaggan är av.
- `ENABLE_PAID_RESET` — `false` tills ett betalt återställningsköp ska synas på låsta pussel. Ingen köpknapp eller "kommer snart"-ruta visas medan flaggan är av.

## Publicering

GitHub Actions bygger och lägger ut `dist` på GitHub Pages. `public/CNAME` innehåller `veckansfall.se`. `/topplista/` byggs som en egen `index.html`-fil så att direktlänkar fungerar på GitHub Pages. De statiska informationssidorna ligger i `public`. De gamla adresserna `/om-oss/` och `/kontakta-oss/` skickar vidare till `/om/` respektive `/kontakt/`.
