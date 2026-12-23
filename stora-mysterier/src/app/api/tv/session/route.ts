import { createTvSession } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function POST() {
  const session = await createTvSession();
  return Response.json(session);
}
