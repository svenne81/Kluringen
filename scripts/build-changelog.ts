import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

type Entry = {
  date: string;
  product: "Veckans Fall" | "Stora Mysterier";
  title: string;
  text: string;
};

type Upcoming = Pick<Entry, "product" | "text">;

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const data = JSON.parse(readFileSync(resolve(root, "src/data/changelog.json"), "utf8")) as {
  upcoming: Upcoming[];
  entries: Entry[];
};
const entries = data.entries;
entries.sort((a, b) => b.date.localeCompare(a.date));

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const dateLabel = (ymd: string) =>
  new Intl.DateTimeFormat("sv-SE", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(ymd + "T12:00:00Z"),
  );

const title = "Uppdateringar av Veckans Fall och Stora Mysterier";
const description = "Se de senaste nyheterna och förbättringarna i Veckans Fall och Stora Mysterier, med datum för varje uppdatering.";
const canonical = "https://veckansfall.se/uppdateringar/";

const links = [
  ["/", "Spelet"],
  ["/om/", "Om Veckans Fall"],
  ["/sa-spelar-du/", "Så spelar du"],
  ["/arkiv/", "Arkiv"],
  ["/artiklar/", "Artiklar"],
  ["/uppdateringar/", "Uppdateringar"],
  ["/faq/", "Vanliga frågor"],
  ["/kontakt/", "Kontakt"],
  ["/integritetspolicy/", "Integritetspolicy"],
];

function nav(label: string, footer = false): string {
  const all = footer ? [...links, ["/topplista/", "Topplista"]] : links;
  return '<nav aria-label="' + label + '">\n' +
    all.map(([href, text]) => '<a href="' + href + '"' + (href === "/uppdateringar/" ? ' aria-current="page"' : "") + ">" + text + "</a>").join("\n") +
    "\n</nav>";
}

function productTag(product: Entry["product"]): string {
  return '<span class="changelog-tag ' + (product === "Veckans Fall" ? "changelog-tag-vf" : "changelog-tag-sm") + '">' + esc(product) + "</span>";
}

const upcoming = data.upcoming.length
  ? '<section class="changelog-upcoming" aria-labelledby="upcoming-title"><h2 id="upcoming-title">Kommande</h2><ul>' +
    data.upcoming.map((u) => "<li>" + productTag(u.product) + "<span>" + esc(u.text) + "</span></li>").join("") +
    "</ul></section>"
  : "";

const articles = entries.map((e) => [
  '<article class="changelog-entry">',
  '<p class="meta changelog-meta"><time datetime="' + esc(e.date) + '">' + dateLabel(e.date) + "</time> · " +
    productTag(e.product) + "</p>",
  "<h2>" + esc(e.title) + "</h2>",
  "<p>" + esc(e.text) + "</p>",
  "</article>",
].join("\n")).join("\n");

const html = [
  "<!doctype html>",
  '<html lang="sv">',
  "<head>",
  '<meta charset="UTF-8" />',
  '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />',
  '<meta name="theme-color" content="#f3ecdf" />',
  "<title>" + title + "</title>",
  '<meta name="description" content="' + description + '" />',
  '<link rel="canonical" href="' + canonical + '" />',
  '<meta property="og:type" content="website" />',
  '<meta property="og:locale" content="sv_SE" />',
  '<meta property="og:site_name" content="Veckans Fall" />',
  '<meta property="og:url" content="' + canonical + '" />',
  '<meta property="og:title" content="' + title + '" />',
  '<meta property="og:description" content="' + description + '" />',
  '<meta property="og:image" content="https://veckansfall.se/og-image.png" />',
  '<meta name="google-adsense-account" content="ca-pub-3728781994519127" />',
  '<link rel="icon" href="/favicon.svg" type="image/svg+xml" />',
  '<link rel="stylesheet" href="/info.css" />',
  '<script defer src="/besok.js"></script>',
  "</head>",
  "<body>",
  '<div class="page">',
  "<header>",
  '<a class="brand" href="/">Veckans Fall</a>',
  nav("Huvudmeny"),
  "</header>",
  "<main>",
  "<h1>Uppdateringar</h1>",
  '<p class="lead" id="changelog-intro">Här samlar vi nyheter om <a href="/">Veckans Fall</a> och <a href="https://spela.veckansfall.se/">Stora Mysterier</a>. Båda spelen utvecklas löpande med nya funktioner, förbättringar och rättelser av fel som vi eller spelarna upptäcker. Det senaste står överst, och varje notis visar vilket spel den gäller. Vi skriver om förändringarna utan att avslöja ledtrådar eller lösningar. Om du hittar ett fel, något som inte fungerar eller en formulering som är otydlig får du gärna mejla till <a href="mailto:info@veckansfall.se">info@veckansfall.se</a>. Berätta vilket spel det gäller och vad som hände, så blir det lättare för oss att undersöka saken.</p>',
  upcoming,
  articles,
  "</main>",
  "<footer>",
  nav("Sidfot", true),
  '<p>Veckans Fall · Sven Janson · <a href="mailto:info@veckansfall.se">info@veckansfall.se</a></p>',
  "</footer>",
  "</div>",
  "</body>",
  "</html>",
  "",
].join("\n");

const out = resolve(root, "dist/uppdateringar");
mkdirSync(out, { recursive: true });
writeFileSync(resolve(out, "index.html"), html);
console.log("Uppdateringssidan byggd: " + entries.length + " notiser.");
