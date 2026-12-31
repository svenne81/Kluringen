# Veckans Fall – Stora Mysterier

Ett svenskt flerspelar-deckarmysterium för 1–4 mobiler, med valfri TV-vy på `/tv`. Pilotfallet **Mysteriet vid Grisslehamns färjeläge** är byggt för 90–150 minuter. Betalning är inte inkopplad. Använd testkoder.

Appen körs på Cloudflare Workers + Static Assets + Durable Objects + D1. Den är separat från veckansfall.se.

Alla personer, företag, fartyg och händelser i fallet är påhittade. Platserna i Roslagen är verkliga.

## Köra lokalt

```bash
npm install
npm test
npx wrangler d1 migrations apply DB --local
npm run dev
```

Öppna `http://127.0.0.1:43123`. Skapa en testkod eller använd `ROSLAGEN-TEST`. TV-vyn finns på `/tv`. TV:n sparar parkopplingen i webbläsaren och återansluter automatiskt. Utredningsledaren kan ansluta eller byta TV även mitt i spelet.

## Fall

Fallet ligger i `src/cases/grisslehamn.ts`. Utredningen går i etapper: läs bevis, konfrontera ett specifikt alibi med rätt beviskombination, skriv in ett härlett faktum och lämna till sist en anklagelse med mördare, motiv och avgörande förlopp.

## Cloudflare-drift

Workers Free räcker: Durable Object-klassen använder `new_sqlite_classes`, och D1 finns på gratisplanen.

`wrangler.jsonc` pekar på D1-databasen `stora-mysterier`. Därefter:

```bash
npm run build
npx wrangler d1 migrations apply DB --remote
npx wrangler deploy
```

Testadressen blir `https://stora-mysterier.<account>.workers.dev`.

Fallkoder och TV-sessioner ligger i D1. Varje aktiv utredning körs i ett Durable Object med WebSocket-synk för 1–4 mobiler och `/tv`. Anteckningar på personmapparna sparas i Durable Objectets SQLite-lager.

## UI- och testregler
Se [UI-REGLER.md](UI-REGLER.md) och [TESTREGLER.md](TESTREGLER.md). Varje fixad bugg får ett regressionstest i samma commit, och deploy sker bara när verify, e2e och smoke är gröna.
