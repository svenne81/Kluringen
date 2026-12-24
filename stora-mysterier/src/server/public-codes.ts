/**
 * Publik skapning av gratis testkoder är avstängd.
 * Spelkoder skapas endast av administratör via /api/admin/codes (skyddad av ADMIN_TOKEN).
 */
export const PUBLIC_TEST_CODES_ENABLED = false;

export function handlePublicTestCodeRequest(): Response {
  return Response.json({ error: "Testkoder kan bara skapas av administratör." }, { status: 403 });
}
