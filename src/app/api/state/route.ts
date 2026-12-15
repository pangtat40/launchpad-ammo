import { readState, writeState } from "@/lib/store";
import { blockedConfig } from "@/lib/config";
export const dynamic = "force-dynamic";
export async function GET() { return Response.json(await readState()); }
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return Response.json({ error: "invalid body" }, { status: 400 });
  const state = await readState();
  const { kind, value } = body as { kind?: string; value?: unknown };
  if (kind === "draft") {
    const d = value as { configId?: string; registry?: string; configHash?: string };
    if (d?.configId === blockedConfig.configId && d?.registry?.toLowerCase() === blockedConfig.registry.toLowerCase()) {
      return Response.json({ error: `Blocked incident Config #${blockedConfig.configId}: ${blockedConfig.reason}` }, { status: 422 });
    }
    state.drafts = [value, ...(state.drafts as unknown[])].slice(0, 50);
  } else if (kind === "saved") state.saved = value as string[];
  else if (kind === "receipt") state.receipts = [value, ...(state.receipts as unknown[])].slice(0, 100);
  else if (kind === "settings") state.settings = { ...state.settings, ...(value as object) };
  else return Response.json({ error: "unknown kind" }, { status: 400 });
  return Response.json(await writeState(state));
}
