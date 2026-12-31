# UI-regler för Stora Mysterier

## Färger och kontrast
- Textfärger tas bara från temats tokens (`--ink`, `--ink-soft`, `--cream`, `--brass` m.fl.). Hårdkodade ljusa textfärger (t.ex. `#f5ead2`, avsedd för mörk bakgrund) får inte användas på ljusa kort (`.card`, `.personmapp`, `.dossier`).
- Kontrast minst 4,5:1 för vanlig text och minst 3:1 för stor text och märken (WCAG AA). Det gäller även inaktiva fält, låsta flikar och låsta ledtrådar: tona inte ner dem med `opacity`.
- `tests/ui-color-rules.test.ts` stoppar nya hårdkodade ljusa textfärger i komponenternas CSS-regler för ljusa kort.

## Bredd på mobil
- Barn i flex- och grid-layouter ska ha `min-width: 0`, och grid-spår som ska kunna krympa skrivs `minmax(0, 1fr)`.
- `select`, `input` och `textarea` ska ha `max-width: 100%`; `select` dessutom `width: 100%`. Långa alternativtexter får aldrig göra kortet bredare än skärmen.
- Långa ord bryts med `overflow-wrap: break-word` i kort.

## Kontroll före utläggning
- `npm run verify:all`, `npm run test:e2e` och `npm run test:smoke` ska vara gröna före deploy.
- Breddkontroll: `BASE=<lokal adress> node scripts/mobile-width-check.mjs` (alla 13 fall, sv/en, 360 och 412 px).
- Kontrastkontroll: `BASE=<lokal adress> node scripts/contrast-check.mjs` (mobil och TV, minst 2 fall inklusive åtalseetappen).
- Kommande fall som inte kan få adminkoder: sätt `LOCAL_D1=<sökväg till lokal D1 .sqlite>`.

## Regressioner
Se TESTREGLER.md: varje rättad bugg får ett regressionstest i samma commit.
