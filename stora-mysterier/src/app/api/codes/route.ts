import { createTestCode } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function POST() {
  try {
    const created = await createTestCode();
    return Response.json({ code: created.code, status: created.status });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Kunde inte skapa testkod.";
    return Response.json({ error: message }, { status: 429 });
  }
}
