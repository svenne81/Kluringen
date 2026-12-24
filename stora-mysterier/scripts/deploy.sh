#!/usr/bin/env bash
# Säker utläggning av Stora Mysterier till Cloudflare Workers.
#
#   npm run deploy:dry            # standard: kör hela säkerhetskedjan + wrangler deploy --dry-run (lägger INTE ut något)
#   npm run deploy:live           # lägger ut live, men bara med uttrycklig --live-flagga
#   bash scripts/deploy.sh --live --migrate   # lägger dessutom ut D1-migreringarna mot fjärrdatabasen före deploy
#
# Utan --live gör skriptet ALDRIG någon riktig deploy.
set -euo pipefail

cd "$(dirname "$0")/.."

LIVE=0
MIGRATE=0
LIVE_URL="${LIVE_URL:-https://stora-mysterier.svenjanson.workers.dev}"
SITE_URL="${SITE_URL:-https://veckansfall.se/}"

for arg in "$@"; do
  case "$arg" in
    --dry-run) LIVE=0 ;;
    --live) LIVE=1 ;;
    --migrate) MIGRATE=1 ;;
    -h|--help)
      sed -n '2,8p' "$0"
      exit 0
      ;;
    *)
      echo "Okänd flagga: $arg (tillåtna: --dry-run, --live, --migrate)" >&2
      exit 2
      ;;
  esac
done

step() { printf '\n==> %s\n' "$1"; }

step "1/5 Validerar fall (npm run validate-cases)"
npm run validate-cases

step "2/5 Typkontroll (npm run typecheck)"
npm run typecheck

step "3/5 Enhetstester (npm test)"
npm test

step "4/5 Bygger appen (npm run build)"
npm run build

step "5/5 Kontrollerar paketeringen (npx wrangler deploy --dry-run)"
npx wrangler deploy --dry-run

if [ "$LIVE" -ne 1 ]; then
  printf '\nDRY-RUN KLAR: alla kontroller godkända. Inget har lagts ut.\n'
  printf 'Kör "npm run deploy:live" när du vill lägga ut på riktigt.\n'
  exit 0
fi

if [ "$MIGRATE" -eq 1 ]; then
  step "Applicerar D1-migreringar mot fjärrdatabasen (npx wrangler d1 migrations apply DB --remote)"
  npx wrangler d1 migrations apply DB --remote
else
  printf '\nOBS: D1-migreringar körs INTE automatiskt. Om nya filer finns i migrations/ som inte är applicerade:\n'
  printf '     npx wrangler d1 migrations apply DB --remote   (eller kör: bash scripts/deploy.sh --live --migrate)\n'
fi

step "Lägger ut live (npx wrangler deploy)"
npx wrangler deploy

step "Röktest mot $LIVE_URL + kontroll av $SITE_URL"
sleep 5
node scripts/smoke.mjs "$LIVE_URL" --check-site "$SITE_URL"

printf '\nLIVE-DEPLOY KLAR och verifierad.\n'
