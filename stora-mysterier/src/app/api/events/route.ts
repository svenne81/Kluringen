import { sseStream } from "@/lib/realtime";
import { normalizeCode } from "@/game/engine";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const code = normalizeCode(new URL(request.url).searchParams.get("code") ?? "");
  if (!code) return Response.json({ error: "Fallkod saknas." }, { status: 400 });
  return new Response(sseStream(code, request.signal), {
    headers: {
      "content-type": "text/event-stream",
      "cache-control": "no-cache, no-transform",
      connection: "keep-alive",
    },
  });
}
