# Aktivera köp, presentkort, mejl & admin i Stora Mysterier

All kod för köpflödet, presentkort, Resend-mejlutskick och `/admin` är färdigbyggd och vilande tills du lägger in nycklarna nedan i Cloudflare Workers. Fram till dess visas "Direktköp öppnar snart" på startsidan och `/admin` är helt låst.

## 1. Kör D1-migrationen (bakåtkompatibel)

Migrationen `migrations/002_checkout_and_admin.sql` lägger till tabellen `orders` och nya kolumner på `case_codes` utan att påverka befintliga koder eller rum.

```bash
npx wrangler d1 migrations apply DB --remote
```

## 2. Lägg in de 4 Worker-hemligheterna i Cloudflare

Kör följande kommandon i projektmappen (eller lägg in dem under *Workers & Pages → stora-mysterier → Settings → Variables and Secrets*):

```bash
# 1. Stripe hemlig API-nyckel (börjar med sk_live_... eller sk_test_...)
npx wrangler secret put STRIPE_SECRET_KEY

# 2. Stripe webhook-hemlighet (börjar med whsec_...)
npx wrangler secret put STRIPE_WEBHOOK_SECRET

# 3. Resend API-nyckel för utskick från info@veckansfall.se (börjar med re_...)
npx wrangler secret put RESEND_API_KEY

# 4. Eget långt slumpmässigt lösenord för /admin (t.ex. openssl rand -hex 32)
npx wrangler secret put ADMIN_TOKEN
```

Valfri miljövariabel om du vill ändra avsändaradress (standard är `Veckans Fall <info@veckansfall.se>`):
- `EMAIL_FROM`

*(Obs: `ALLOW_DEMO_CHECKOUT` ska **aldrig** sättas i produktion — den är enbart för lokal utveckling.)*

## 3. Konfigurera webhook i Stripe

1. Gå till **Stripe Dashboard → Developers → Webhooks → Add endpoint**.
2. **Endpoint URL:**
   `https://<din-worker-eller-domän>/api/webhooks/stripe`
   (t.ex. `https://stora-mysterier.svenjanson.workers.dev/api/webhooks/stripe`)
3. **Events to listen to:** välj endast:
   - `checkout.session.completed`
4. Kopiera webhookens **Signing secret** (`whsec_...`) och spara som `STRIPE_WEBHOOK_SECRET`.

## 4. Lägg ut workern & verifiera

```bash
npm run build
npx wrangler deploy
```

Kontrollera sedan:
- `GET /api/catalog` visar `checkoutEnabled: true`.
- `/admin` går att logga in på med `ADMIN_TOKEN`, och statuslisten visar grönt för Stripe, Webhook och Resend.
- Ett testköp (med Stripe testnycklar först om du vill) skapar en `FALL-XXXX-XXXX`-kod, landar på `/tack?session_id=...`, skickar mejl från `info@veckansfall.se` och låter spelaren starta ett rum direkt.
