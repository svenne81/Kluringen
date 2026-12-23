# Veckans Fall – Stora Mysterier

Fas 1A: ett svenskt flerspelar-deckarmysterium för 1–4 mobiler, med valfri TV-vy på `/tv`. Betalning är inte inkopplad. Använd testkoder.

Appen körs på Cloudflare Workers + Static Assets + Durable Objects + D1. Den är separat från veckansfall.se.

## Köra lokalt

```bash
npm install
npm test
npx wrangler d1 migrations apply DB --local
npm run dev
```

Öppna `http://127.0.0.1:43123`. Skapa en testkod eller använd `ROSLAGEN-TEST`. TV-vyn finns på `/tv`. TV:n sparar parkopplingen i webbläsaren och återansluter automatiskt. Utredningsledaren kan ansluta eller byta TV även mitt i spelet.

## Fall

Pilotfallet ligger i `src/cases/grisslehamn.ts`. Nya fall läggs till som data i samma schema.

## Cloudflare-drift

Workers Free räcker: Durable Object-klassen använder `new_sqlite_classes`, och D1 finns på gratisplanen.

```bash
npx wrangler login
npx wrangler d1 create stora-mysterier
```

Klistra in det `database_id` som kommandot skriver ut i `wrangler.jsonc`. Därefter:

```bash
npm run build
npx wrangler d1 migrations apply DB --remote
npx wrangler deploy
```

Testadressen blir `https://stora-mysterier.<account>.workers.dev`.

Fallkoder och TV-sessioner ligger i D1. Varje aktiv utredning körs i ett Durable Object med WebSocket-synk för 1–4 mobiler och `/tv`.
