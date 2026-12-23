import { pairTv } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as
    | { code?: string; token?: string; pairingCode?: string }
    | null;
  if (!body?.code || !body.token || !body.pairingCode) {
    return Response.json({ error: "Ofullständig parkoppling." }, { status: 400 });
  }
  const result = await pairTv({
    roomCode: body.code,
    playerToken: body.token,
    pairingCode: body.pairingCode,
  });
  if ("error" in result) return Response.json(result, { status: 400 });
  return Response.json(result);
}
