export interface Env {
  DB: D1Database;
  CASE_ROOM: DurableObjectNamespace;
  ASSETS: Fetcher;
  STRIPE_SECRET_KEY?: string;
  STRIPE_WEBHOOK_SECRET?: string;
  RESEND_API_KEY?: string;
  EMAIL_FROM?: string;
  ADMIN_TOKEN?: string;
  ALLOW_DEMO_CHECKOUT?: string;
  /** Valfri standardadress för spelarlänkar i mejl (standard: https://spela.veckansfall.se). */
  PUBLIC_APP_URL?: string;
}
