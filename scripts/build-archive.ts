/**
 * Bygger det statiska fallarkivet (/arkiv/ och /arkiv/2027-v1/ osv.) till dist.
 * Körs efter "vite build". Bara avslutade veckor tas med: veckans söndag måste
 * ligga före dagens datum i Europe/Stockholm (samma regel som isPastWeek i
 * src/game/calendar.ts).
 *
 * ARCHIVE_TODAY=YYYY-MM-DD kan användas för att testa ett annat datum.
 */
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { WEEKS } from "../src/game/weeks/index.ts";
import { isoWeekLabel, swedishWeekText } from "../src/game/isoWeek.ts";
import type { AnswerSpec, Block, DailyPuzzle, WeekPack } from "../src/game/types.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, "dist");
const SITE = "https://veckansfall.se";
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

function stockholmToday(): string {
  if (process.env.ARCHIVE_TODAY) return process.env.ARCHIVE_TODAY;
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Stockholm",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function addDays(ymd: string, days: number): string {
  const [y, m, d] = ymd.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

function formatSvDate(ymd: string): string {
  const [y, m, d] = ymd.split("-").map(Number);
  return new Intl.DateTimeFormat("sv-SE", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(y, m - 1, d)),
  );
}

function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function weekNumber(week: WeekPack): number {
  return Number(week.id.replace(/^v/, ""));
}

function weekPath(week: WeekPack): string {
  return "/arkiv/" + isoWeekLabel(week.monday).toLowerCase() + "/";
}

function rangeLabel(week: WeekPack): string {
  return formatSvDate(week.monday) + " – " + formatSvDate(addDays(week.monday, 6));
}

/** Redaktionella introduktioner (100–200 ord). Veckor utan egen text får en automatisk sammanfattning. */
const INTROS: Record<string, string[]> = {
  v1: [
    "Det första fallet i Veckans Fall utspelar sig på herrgård Solvik en vintrig eftermiddag. Mellan klockan 15:00 och 15:30 försvinner en gammal bärnstensbrosch ur ett låst glasskåp i biblioteket. Husföreståndaren hade pudrat tröskeln med kritdamm strax före tre, och när skåpet står tomt har bara ett par skor gått in. Den som gick in tog broschen.",
    "Fyra gäster satt under halvtimmen i varsitt rum – musikrummet, matsalen, verandan och biblioteket – och var och en bar en egen rock: gräddvit, marinblå, svart eller rostbrun. Pianisten Elin Vinter, antikhandlaren Nils Berg, journalisten Maja Ström och fotografen Oskar Lind har alla ett alibi, men deras berättelser är bara påståenden. Det som går att lita på är ledtrådarna som vardagarnas kluringar låser upp.",
    "Från måndag till fredag väntar fem kluringar med ord, logik och chiffer: anagram där de tredje bokstäverna bildar ett nytt ord, en lögnare bland tre kaffekoppar, ett gemensamt efterled, fem personer på rad och en lapp skriven i siffror. Varje löst kluring ger en ledtråd om vem som satt var och vilken rock personen bar. På den här sidan kan du läsa alla kluringar och helgens mysterium i text, och lösningarna ligger hopfällda under Visa lösning.",
  ],
  v2: [
    "Det andra fallet tar oss ut till fyrplatsen på Väderön en blåsig eftermiddag. Mellan klockan 16:00 och 16:30 försvinner fyrens loggbok ur det låsta skåpet högst upp i fyren. Tröskeln var nysopad, och när skåpet står tomt har exakt ett par stövlar gått uppför trappan. Den som gick in tog loggboken.",
    "Under halvtimmen fanns fyra personer på var sin plats: fyren, sjöboden, köket och bryggan. Var och en bar en egen halsduk i rött, gult, grått eller blått, och ingen delade plats eller halsduk. Fyrvaktaren Liv Holm, dykaren Teo Sand, målaren Nora Ek och lotsen Ivar Dahl berättar var de säger sig ha varit, men deras ord är bara alibin. Ledtrådarna från veckans kluringar är de kontrollerade fakta som avgör saken.",
    "Vardagarnas kluringar blandar siffror, ord och logik: ett tal ur loggboken, begynnelseord som bildar ett nytt ord, tre lotsar och en nyckel, ett gemensamt efterled och ett chiffer där bokstäverna har flyttats tre steg. Här kan du läsa kluringarna och helgens mysterium i text och lösa dem i din egen takt. Lösningarna är hopfällda under Visa lösning, så öppna dem först när du har försökt själv eller vill kontrollera ditt svar.",
  ],
  v3: [
    "Det tredje fallet utspelar sig på Brukshotellet dagen efter julbordet. Mellan klockan 14:00 och 14:30 försvinner husets handskrivna receptbok ur vinkällaren. Trappan var nyskurad, och när hyllan står tom har exakt ett par skor gått ner. Den som gick ner tog boken.",
    "Under halvtimmen fanns fyra personer på var sin plats: salongen, köket, vinkällaren och gården. Var och en bar ett eget förkläde i svart, vitt, grönt eller rött, och ingen delade plats eller förkläde. Kocken Saga Lind, hovmästaren Folke Åker, sommelieren Mira Holm och portieren Hugo Ek har alla en förklaring till var de befann sig, men förklaringarna är bara alibin. Det är ledtrådarna från vardagarnas kluringar som visar vem som ljuger.",
    "Veckans kluringar har julstämning och blandar ord, logik, siffror och chiffer: anagram där de sista bokstäverna bildar ett nytt ord, den sista saffransbullen, degarna i köket, ett gemensamt efterled och ett alfabet som läses baklänges. På den här sidan finns alla kluringar och helgens mysterium som läsbar text. Lösningarna ligger hopfällda under Visa lösning, så att du kan lösa fallet själv först och sedan jämföra.",
  ],
};

function autoIntro(week: WeekPack): string[] {
  const kinds = [...new Set(week.days.map((d) => d.kind.toLocaleLowerCase("sv-SE")))].join(", ");
  const dayList = week.days.map((d) => d.weekday.toLocaleLowerCase("sv-SE") + "ens ”" + d.title + "”").join(", ");
  const names = week.weekend.suspects.map((s) => s.name + " (" + s.role.toLocaleLowerCase("sv-SE") + ")");
  const nameList = names.slice(0, -1).join(", ") + " och " + names[names.length - 1];
  return [
    "Fallet ”" + week.title + "” (" + week.season + ") i Veckans Fall publicerades " + rangeLabel(week) + ". " + week.weekend.intro.join(" "),
    "Bland de inblandade finns " + nameList + ". Var och en har ett alibi, men det som sägs i helgens mysterium är bara påståenden. Bara ledtrådarna från vardagarnas kluringar är kontrollerade fakta.",
    "Veckans fem kluringar är av typerna " + kinds + ". På den här sidan kan du läsa alla kluringar och helgens mysterium ”" + week.weekend.title + "” i text. Lösningarna ligger hopfällda under Visa lösning.",
  ];
}

function wordCount(paragraphs: string[]): number {
  return paragraphs.join(" ").split(/\s+/).filter(Boolean).length;
}

function renderBlock(block: Block): string {
  switch (block.type) {
    case "p":
      return "<p>" + esc(block.text) + "</p>";
    case "rules":
      return '<ul class="rules">' + block.items.map((i) => "<li>" + esc(i) + "</li>").join("") + "</ul>";
    case "quotes":
      return (
        '<ul class="quotes">' +
        block.lines.map((l) => "<li><strong>" + esc(l.speaker) + ":</strong> <q>" + esc(l.text) + "</q></li>").join("") +
        "</ul>"
      );
    case "ol":
      return "<ol>" + block.items.map((i) => "<li>" + esc(i) + "</li>").join("") + "</ol>";
    case "compounds":
      return '<ul class="compounds">' + block.words.map((w) => "<li>" + esc(w) + " + ____</li>").join("") + "</ul>";
    case "example":
      return '<p class="example">Exempel: ' + esc(block.from) + " → <strong>" + esc(block.to) + "</strong></p>";
    case "cipher":
      return '<p class="cipher">Meddelandet: <strong>' + block.numbers.join(" ") + "</strong></p>";
    case "alphabet":
      return (
        '<p class="alphabet">Alfabetet: ' + ALPHABET.map((l, i) => esc(l) + " = " + (i + 1)).join(", ") + "</p>"
      );
    case "anagrams": {
      const pos = (block.letterIndex ?? 2) + 1;
      return (
        "<p>Bokstav nummer " + pos + ' i varje löst ord räknas.</p><ol class="anagrams">' +
        block.rows.map((r) => "<li><strong>" + esc(r.scramble) + "</strong> – " + esc(r.clue) + "</li>").join("") +
        "</ol>"
      );
    }
  }
}

function answerText(accept: AnswerSpec): string {
  if (accept.kind === "one-of") return accept.values[0];
  if (accept.kind === "ordered-names") return accept.names.join(", ");
  return accept.name;
}

function capitalize(s: string): string {
  return s.charAt(0).toLocaleUpperCase("sv-SE") + s.slice(1);
}

function renderDay(day: DailyPuzzle): string {
  return [
    '<section class="puzzle">',
    "<h3>" + esc(day.weekday) + ": " + esc(day.title) + "</h3>",
    '<p class="kind">Typ av kluring: ' + esc(day.kind) + "</p>",
    ...day.blocks.map(renderBlock),
    "<p><strong>Fråga:</strong> " + esc(day.answerLabel) + "</p>",
    "<details><summary>Visa lösning</summary>",
    "<p><strong>Svar:</strong> " + esc(capitalize(answerText(day.accept))) + "</p>",
    "<p>" + esc(day.reveal) + "</p>",
    "<p><strong>Ledtråd till helgens mysterium – " + esc(day.clueTitle) + ":</strong> " + esc(day.clueText) + "</p>",
    "</details>",
    "</section>",
  ].join("\n");
}

const NAV = [
  ["/", "Spelet"],
  ["/arkiv/", "Arkiv"],
  ["/om/", "Om Veckans Fall"],
  ["/sa-spelar-du/", "Så spelar du"],
  ["/artiklar/", "Artiklar"],
  ["/uppdateringar/", "Uppdateringar"],
  ["/faq/", "Vanliga frågor"],
  ["/kontakt/", "Kontakt"],
  ["/integritetspolicy/", "Integritetspolicy"],
] as const;

function navHtml(label: string, footer = false): string {
  const links: string[] = NAV.map(([href, text]) => {
    const cur = href === "/arkiv/" ? ' aria-current="page"' : "";
    return '<a href="' + href + '"' + cur + ">" + text + "</a>";
  });
  if (footer) links.push('<a href="/topplista/">Topplista</a>');
  return '<nav aria-label="' + label + '">\n' + links.join("\n") + "\n</nav>";
}

function layout(opts: {
  title: string;
  description: string;
  canonical: string;
  body: string;
  jsonLd: object;
}): string {
  return [
    "<!doctype html>",
    '<html lang="sv">',
    "<head>",
    '<meta charset="UTF-8" />',
    '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />',
    '<meta name="theme-color" content="#f3ecdf" />',
    "<title>" + esc(opts.title) + "</title>",
    '<meta name="description" content="' + esc(opts.description) + '" />',
    '<link rel="canonical" href="' + opts.canonical + '" />',
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="sv_SE" />',
    '<meta property="og:site_name" content="Veckans Fall" />',
    '<meta property="og:url" content="' + opts.canonical + '" />',
    '<meta property="og:title" content="' + esc(opts.title) + '" />',
    '<meta property="og:description" content="' + esc(opts.description) + '" />',
    '<meta property="og:image" content="' + SITE + '/og-image.png" />',
    '<meta name="google-adsense-account" content="ca-pub-3728781994519127" />',
    '<link rel="icon" href="/favicon.svg" type="image/svg+xml" />',
    '<link rel="stylesheet" href="/info.css" />',
    '<script type="application/ld+json">' + JSON.stringify(opts.jsonLd) + "</script>",
    '<script defer src="/besok.js"></script>',
    "</head>",
    "<body>",
    '<div class="page">',
    "<header>",
    '<a class="brand" href="/">Veckans Fall</a>',
    navHtml("Huvudmeny"),
    "</header>",
    "<main>",
    opts.body,
    "</main>",
    "<footer>",
    navHtml("Sidfot", true),
    '<p>Veckans Fall · Sven Janson · <a href="mailto:info@veckansfall.se">info@veckansfall.se</a></p>',
    "</footer>",
    "</div>",
    "</body>",
    "</html>",
    "",
  ].join("\n");
}

function breadcrumbLd(items: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: SITE + path,
    })),
  };
}

function breadcrumbs(items: [string, string][]): string {
  return (
    '<nav class="breadcrumbs" aria-label="Brödsmulor"><ol>' +
    items
      .map(([name, path], i) =>
        i === items.length - 1
          ? '<li aria-current="page">' + esc(name) + "</li>"
          : '<li><a href="' + path + '">' + esc(name) + "</a></li>",
      )
      .join("") +
    "</ol></nav>"
  );
}

function storaMysterier(): string {
  return (
    '<aside class="promo"><h2>Vill ni ha ett längre fall?</h2>' +
    '<p>Gillar du deckarmysterier kan du prova <a href="https://spela.veckansfall.se/">Stora Mysterier</a>, ett betalt kvällsspel där 1–4 personer utreder ett helt brottsfall tillsammans. Var och en följer utredningen i sin egen mobil, och ni kan koppla in en TV som gemensam utredningstavla.</p></aside>'
  );
}

function renderIndex(weeks: WeekPack[]): string {
  const list = [...weeks].reverse();
  const items = list
    .map(
      (w) =>
        '<li><h2><a href="' + weekPath(w) + '">' + esc(w.season) + ": " + esc(w.title) + "</a></h2>" +
        '<p class="meta">' + esc(rangeLabel(w)) + " · Helgens mysterium: " + esc(w.weekend.title) + "</p>" +
        "<p>" + esc(w.weekend.intro[0]) + "</p></li>",
    )
    .join("\n");
  const body = [
    breadcrumbs([["Start", "/"], ["Arkiv", "/arkiv/"]]),
    "<h1>Arkiv – tidigare fall i Veckans Fall</h1>",
    '<p class="lead">Här finns de avslutade veckorna av Veckans Fall. Varje vecka har fem kluringar, en för varje vardag, och ett deckarmysterium till helgen. På veckans sida kan du läsa kluringarna och mysteriet i text, och lösningarna ligger hopfällda tills du väljer att visa dem.</p>',
    '<p>Vill du spela i stället för att läsa? Alla publicerade veckor går att spela gratis i <a href="/">spelet</a>, där du hittar dem i arkivet längst ner på startsidan. En ny vecka läggs till här på måndagen efter att veckan har avslutats.</p>',
    '<ol class="archive-list" reversed>',
    items,
    "</ol>",
    storaMysterier(),
  ].join("\n");
  return layout({
    title: "Arkiv – tidigare fall och kluringar – Veckans Fall",
    description:
      "Arkiv med avslutade veckor av Veckans Fall. Läs veckans kluringar och helgens deckarmysterium i text, visa lösningen när du vill och spela veckan i spelet.",
    canonical: SITE + "/arkiv/",
    body,
    jsonLd: breadcrumbLd([["Start", "/"], ["Arkiv", "/arkiv/"]]),
  });
}

function renderWeek(week: WeekPack, prev: WeekPack | undefined, next: WeekPack | undefined): string {
  const intro = INTROS[week.id] ?? autoIntro(week);
  const n = wordCount(intro);
  if (n < 100 || n > 200) throw new Error("Intro för " + week.id + " har " + n + " ord (ska vara 100–200).");
  const w = week.weekend;
  const culprit = w.suspects.find((s) => s.id === w.culprit)?.name ?? w.culprit;
  const alibi = w.alibis.find((a) => a.id === w.alibi)?.text ?? "";
  const pager = [
    '<nav class="pager" aria-label="Bläddra bland veckor">',
    prev ? '<a rel="prev" href="' + weekPath(prev) + '">← ' + esc(prev.season) + ": " + esc(prev.title) + "</a>" : "<span></span>",
    '<a href="/arkiv/">Till arkivet</a>',
    next ? '<a rel="next" href="' + weekPath(next) + '">' + esc(next.season) + ": " + esc(next.title) + " →</a>" : "<span></span>",
    "</nav>",
  ].join("\n");
  const body = [
    breadcrumbs([["Start", "/"], ["Arkiv", "/arkiv/"], [week.season, weekPath(week)]]),
    "<h1>" + esc(week.season) + ": " + esc(week.title) + "</h1>",
    '<p class="meta">' + esc(rangeLabel(week)) + " · Helgens mysterium: " + esc(w.title) + "</p>",
    '<p class="play"><a class="button" href="/">Spela ' + esc(swedishWeekText(week.monday)) + " i spelet</a></p>",
    "<h2>Om veckans fall</h2>",
    ...intro.map((p) => "<p>" + esc(p) + "</p>"),
    "<h2>Vardagarnas kluringar</h2>",
    ...week.days.map(renderDay),
    "<h2>Helgens deckarmysterium: " + esc(w.title) + "</h2>",
    ...w.intro.map((p) => "<p>" + esc(p) + "</p>"),
    "<h3>De inblandade</h3>",
    '<ul class="suspects">' +
      w.suspects
        .map((s) => "<li><strong>" + esc(s.name) + "</strong>, " + esc(s.role.toLocaleLowerCase("sv-SE")) + ": <q>" + esc(s.claim) + "</q></li>")
        .join("") +
      "</ul>",
    "<h3>Möjliga förklaringar till alibit</h3>",
    "<ul>" + w.alibis.map((a) => "<li>" + esc(a.text) + "</li>").join("") + "</ul>",
    "<p><strong>Fråga:</strong> " + esc(w.question) + "</p>",
    "<details><summary>Visa lösning</summary>",
    "<p><strong>Svaret:</strong> " + esc(culprit) + ". " + esc(alibi) + "</p>",
    ...w.solution.map((p) => "<p>" + esc(p) + "</p>"),
    "<p><strong>Bonusledtråd – " + esc(week.bonus.title) + ":</strong> " + esc(week.bonus.text) + "</p>",
    "</details>",
    "<h2>Spela veckan</h2>",
    '<p>Vill du lösa kluringarna interaktivt, med försök, ledtrådar och bevistavla? <a href="/">Öppna Veckans Fall</a> och välj ' + esc(swedishWeekText(week.monday)) + " i arkivet längst ner på startsidan.</p>",
    pager,
    storaMysterier(),
  ].join("\n");
  return layout({
    title: week.season + ": " + week.title + " – arkiv – Veckans Fall",
    description:
      week.season + ", " + week.title + ": läs veckans fem kluringar och helgens deckarmysterium ”" + w.title + "” i text. Lösningarna visas när du väljer det.",
    canonical: SITE + weekPath(week),
    body,
    jsonLd: breadcrumbLd([["Start", "/"], ["Arkiv", "/arkiv/"], [week.season, weekPath(week)]]),
  });
}

function updateSitemap(weeks: WeekPack[], today: string): void {
  const file = resolve(dist, "sitemap.xml");
  let xml = readFileSync(file, "utf8");
  xml = xml.replace(/\s*<url>\s*<loc>https:\/\/veckansfall\.se\/arkiv\/[^<]*<\/loc>[\s\S]*?<\/url>/g, "");
  const entries = [["/arkiv/", today] as [string, string], ...weeks.map((w) => [weekPath(w), addDays(w.monday, 7)] as [string, string])]
    .map(
      ([path, lastmod]) =>
        "  <url>\n    <loc>" + SITE + path + "</loc>\n    <lastmod>" + lastmod + "</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.6</priority>\n  </url>",
    )
    .join("\n");
  xml = xml.replace("</urlset>", entries + "\n</urlset>");
  writeFileSync(file, xml);
}

const today = stockholmToday();
if (!existsSync(dist)) throw new Error("dist saknas – kör vite build först.");
const published = WEEKS.filter((w) => addDays(w.monday, 6) < today).sort((a, b) => a.monday.localeCompare(b.monday));

const arkivDir = resolve(dist, "arkiv");
rmSync(arkivDir, { recursive: true, force: true });
mkdirSync(arkivDir, { recursive: true });
writeFileSync(resolve(arkivDir, "index.html"), renderIndex(published));
published.forEach((week, i) => {
  const dir = resolve(dist, "arkiv", isoWeekLabel(week.monday).toLowerCase());
  mkdirSync(dir, { recursive: true });
  writeFileSync(resolve(dir, "index.html"), renderWeek(week, published[i - 1], published[i + 1]));

  // Gamla adresser skickas vidare, men tas inte med i webbplatskartan.
  const legacyDir = resolve(dist, "arkiv", "vecka-" + weekNumber(week));
  mkdirSync(legacyDir, { recursive: true });
  const target = weekPath(week);
  writeFileSync(resolve(legacyDir, "index.html"), [
    "<!doctype html>",
    '<html lang="sv">',
    "<head>",
    '<meta charset="UTF-8" />',
    "<title>" + esc(week.season) + ": " + esc(week.title) + " – sidan har flyttats</title>",
    '<link rel="canonical" href="' + SITE + target + '" />',
    '<meta http-equiv="refresh" content="0; url=' + target + '" />',
    "<script>location.replace(" + JSON.stringify(target) + ");<\/script>",
    "</head>",
    "<body>",
    '<p>Sidan har flyttats till <a href="' + target + '">' + esc(week.season) + ": " + esc(week.title) + "</a>.</p>",
    "</body>",
    "</html>",
    "",
  ].join("\n"));
});
updateSitemap(published, today);
console.log(
  "Arkiv byggt för " + today + ": " + published.length + " veckor (" + published.map((w) => w.id).join(", ") + ").",
);
