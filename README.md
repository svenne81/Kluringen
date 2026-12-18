# Kluringen

Mobilanpassat veckopussel på svenska. Måndag–fredag är **Dagens kluring** (ord och logik). Lördag–söndag är **Veckans kluring**, ett deckarmysterium på Herrgård Solvik. Varje löst vardag låser upp en ledtråd på bevistavlan.

Inget konto. Framsteg, försök, ledtrådar och svit sparas i `localStorage`. **Testläge** är på från start så att hela veckan kan spelas direkt. **Kalenderläge** följer veckodag i Europe/Stockholm: dagens och tidigare vardagar är öppna, helgen från lördag.

## Köra

```bash
npm install
npm test
npm run dev
```

## Nytt veckopaket

Lägg ett paket bredvid `src/game/weeks/week01.ts` och exportera det från `src/game/weeks/index.ts`. Varje vardag har ledtrådstext och en `holds`-funktion. `npm test` brute-force:ar mysteriet och kräver en unik, motsägelsefri lösning där varje ledtråd behövs.
