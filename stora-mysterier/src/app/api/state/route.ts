import { playerView } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code") ?? "";
  const token = url.searchParams.get("token") ?? "";
  const view = await playerView(code, token);
  if (!view) return Response.json({ error: "Sessionen saknas." }, { status: 404 });
  return Response.json({ view });
}
