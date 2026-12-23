import { unpairTv } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { code?: string; token?: string } | null;
  if (!body?.code || !body.token) {
    return Response.json({ error: "Ofullständig frånkoppling." }, { status: 400 });
  }
  const result = await unpairTv({ roomCode: body.code, playerToken: body.token });
  if ("error" in result) return Response.json(result, { status: 400 });
  return Response.json(result);
}
