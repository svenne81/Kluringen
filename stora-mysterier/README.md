# Veckans Fall – Stora Mysterier

Fas 1A: ett svenskt flerspelar-deckarmysterium för 1–4 mobiler, med valfri TV-vy på `/tv`. Betalning är inte inkopplad. Använd testkoder.

## Köra

```bash
npm install
npm test
npm run dev
```

Öppna `http://127.0.0.1:43123`. Skapa en testkod eller använd `ROSLAGEN-TEST`. TV-vyn finns på `/tv`. TV:n sparar parkopplingen i webbläsaren och återansluter automatiskt. Utredningsledaren kan ansluta eller byta TV även mitt i spelet.

## Fall

Pilotfallet ligger i `src/cases/grisslehamn.ts`. Nya fall läggs till som data i samma schema.

## Drift

Lokalt sparas rum i PGlite under `.pglite/`. Publicerad drift använder Postgres via `DATABASE_URL`. Klienterna synkar med WebSocket när `/ws` finns, annars med händelseström och kort pollning.
