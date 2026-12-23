import { previewCode } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const code = new URL(request.url).searchParams.get("code") ?? "";
  const preview = await previewCode(code);
  if ("error" in preview) return Response.json(preview, { status: 404 });
  return Response.json(preview);
}
