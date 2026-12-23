import { join } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as
    | { code?: string; name?: string; slot?: number; token?: string }
    | null;
  if (!body?.code) return Response.json({ error: "Fallkod saknas." }, { status: 400 });
  const result = await join({
    code: body.code,
    name: body.name ?? "",
    slot: body.slot,
    token: body.token,
  });
  if ("error" in result) {
    const status = result.code === "full" ? 409 : 400;
    return Response.json(result, { status });
  }
  return Response.json(result);
}
