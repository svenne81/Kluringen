import { tvView } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const pairingCode = url.searchParams.get("pairingCode") ?? "";
  const token = url.searchParams.get("token") ?? "";
  const state = await tvView(pairingCode, token);
  if ("error" in state) return Response.json(state, { status: 404 });
  return Response.json(state);
}
