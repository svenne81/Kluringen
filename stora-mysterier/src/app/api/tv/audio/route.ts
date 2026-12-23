import { unlockTvAudio } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { pairingCode?: string; token?: string } | null;
  if (!body?.pairingCode || !body.token) {
    return Response.json({ error: "TV-session saknas." }, { status: 400 });
  }
  const result = await unlockTvAudio(body.pairingCode, body.token);
  if ("error" in result) return Response.json(result, { status: 404 });
  return Response.json(result);
}
