# Skapa ett nytt fall i Stora Mysterier

Spelmotorn, TV-tavlan, bildspeglingen, köpflödet och `/admin` är helt falloberoende. För att lägga till ett nytt mysterium behöver du bara skapa innehållspaketet och registrera det på ett enda ställe — inga ändringar krävs i motorn, workern eller UI:t.

## Steg 1 — Skapa fallfilen samt bilder och ljud

1. Kopiera mallen `src/cases/case-template.example.ts` till en ny fil, t.ex. `src/cases/mitt-fall.ts`.
2. Ge fallet ett unikt `id` (slug, t.ex. `"marstrand-02"`) och fyll i:
   - `suspects`, `evidence`, `testimonies`, `interrogations`, `timeline`, `stages` (sista etappen måste ha `kind: "accusation"`), `solution` och `catalog`.
   - Sätt `catalog.status` till `"draft"` medan du arbetar med fallet, och byt till `"published"` när det ska visas på startsidan, i Stripe-köpflödet och i `/admin`.
   - För SMS-trådar placeras första avsändaren automatiskt till höger (`"out"`), eller så kan du ange `align: "in" | "out"` på enskilda meddelanden.
3. Lägg statiska filer under `public/`:
   - Porträtt: `public/portraits/...`
   - Brottsplatsfoton: `public/photos/...`
   - Ljudfiler: `public/audio/testimonies/...` (och eventuella ljudbevis i `public/audio/...`).

## Steg 2 — Registrera fallet i `src/cases/registry.ts`

Öppna `src/cases/registry.ts`, importera ditt nya fall och lägg till det i `REGISTERED_CASES`:

```ts
import { grisslehamn } from "./grisslehamn";
import { mittFall } from "./mitt-fall";

const REGISTERED_CASES: MysteryCase[] = [grisslehamn, mittFall];
```

Det räcker: katalogen (`src/cases/catalog.ts`), fallväljaren på startsidan (som visas automatiskt så fort fler än ett publicerat fall finns), Stripe-köpen, mejlen, `/admin`, spelmotorn och TV-vyn plockar upp fallet automatiskt.

## Steg 3 — Validera och testa

Kör den automatiska fallvalideraren och testsviten:

```bash
npm run validate-cases && npm test
```

`npm run validate-cases` kontrollerar automatiskt:
- unika id:n i hela fallet,
- alla korsreferenser (`suspectId`, `claimId`, `evidenceId`, `testimonyId`, `stageId`, `timelineEventId`),
- att alla refererade porträtt, foton och ljudfiler verkligen finns i `public/`,
- att alla dolda ledtrådars procentkoordinater ligger i `[0, 100]`,
- samt kör en **fullständig automatisk genomspelning** genom riktiga `engine.ts` hela vägen till `solved`.

Kör sedan `npm run typecheck && npm run build` innan eventuell utläggning.


## 3-nivås ledtrådar & TV-upplösning

- **`stageHints` (per etapp):** Lägg in nivå `1` (*Lätt knuff*), `2` (*Tydligare riktning*) och `3` (*Konkret hjälp*). Du kan även lägga till villkor (`whenMissingEvidenceIds`, `whenMissingTestimonyIds`, `whenMissingHiddenClueIds`) så motorn först lyfter fram det gruppen faktiskt saknar.
- **`solution.resolution`:** Fyll i `introText`, de sex delarna (`culprit`, `motive`, `weapon`, `scene`, `window`, `evidence`), `epilogue` och valfri förgenererad `audioUrl` (MP3 under `public/audio/`) för den synkade 8-stegs TV-upplösningen.
- Kör alltid `npm run validate-cases` — den kontrollerar nivå 1–3, alla villkorsreferenser, ljudfilen i `public/` och spelar igenom både ledtrådar och TV-upplösning automatiskt.

## Svårighetsgrad och beräknad speltid

Varje fall har svårighetsgrad (Lätt/Medel/Svår) och ett intervall för beräknad speltid.
Formeln står i `src/cases/case-metrics.ts` och de lagrade värdena i
`src/cases/case-metrics-data.json`. Ljudlängderna mäts från filerna i
`src/cases/card-audio-manifest.json`. Efter ett nytt fall eller ändringar i fallinnehåll eller ljud:
`npx tsx scripts/generate-case-metrics.ts` (kräver ffprobe). `tests/case-metrics.test.ts`
kontrollerar att alla fall har aktuella värden.
