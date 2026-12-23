import { createTestCode } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function POST() {
  const created = await createTestCode();
  return Response.json({ code: created.code, status: created.status });
}
