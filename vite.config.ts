import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

const root = dirname(fileURLToPath(import.meta.url));

const INFO_PAGES = [
  {
    dir: "topplista",
    title: "Topplistan – Veckans Fall",
    canonical: "https://veckansfall.se/topplista/",
  },
] as const;

function githubPagesInfoPages(): Plugin {
  return {
    name: "github-pages-info-pages",
    configureServer(server) {
      const pages = new Set(["uppdateringar", "artiklar", "artiklar/sa-loser-du-en-deckargata", "artiklar/fem-typer-av-ledtradar", "artiklar/mysteriekvall-hemma", "artiklar/deckargator-for-barn", "artiklar/tidslinjen-som-verktyg", "artiklar/lasta-rummet-mysterier", "om", "sa-spelar-du", "faq", "kontakt", "integritetspolicy", "om-oss", "kontakta-oss"]);
      server.middlewares.use((req, _res, next) => {
        const [pathname, query] = (req.url ?? "").split("?", 2);
        const match = /^\/(artiklar(?:\/[^/]+)?|[^/]+)\/$/.exec(pathname);
        if (match && pages.has(match[1])) {
          req.url = pathname + "index.html" + (query !== undefined ? "?" + query : "");
        }
        next();
      });
    },
    closeBundle() {
      const dist = resolve(root, "dist");
      const source = readFileSync(resolve(dist, "index.html"), "utf8");
      for (const page of INFO_PAGES) {
        const targetDir = resolve(dist, page.dir);
        mkdirSync(targetDir, { recursive: true });
        const html = source
          .replace(/\b(href|src)="\.\//g, '$1="../')
          .replace(/<title>[^<]*<\/title>/, `<title>${page.title}</title>`)
          .replace(
            '<link rel="canonical" href="https://veckansfall.se/" />',
            `<link rel="canonical" href="${page.canonical}" />`,
          )
          .replace(
            '<meta property="og:url" content="https://veckansfall.se/" />',
            `<meta property="og:url" content="${page.canonical}" />`,
          );
        writeFileSync(resolve(targetDir, "index.html"), html);
      }
    },
  };
}

export default defineConfig({
  base: "./",
  plugins: [react(), githubPagesInfoPages()],
  server: { host: "127.0.0.1", port: 5173, strictPort: true },
  preview: { host: "127.0.0.1", port: 4173, strictPort: true },
});
