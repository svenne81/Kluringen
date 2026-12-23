import type { RoomAction } from "@/game/engine";
import { act } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as
    | { code?: string; token?: string; action?: RoomAction }
    | null;
  if (!body?.code || !body.token || !body.action) {
    return Response.json({ error: "Ofullständig begäran." }, { status: 400 });
  }
  const result = await act({ code: body.code, token: body.token, action: body.action });
  if ("error" in result) return Response.json(result, { status: 400 });
  return Response.json(result);
}
