import { promises as fs } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { uploadDir, readState, writeState } from "@/lib/store";
export const dynamic = "force-dynamic";
// Local DEMO storage only. Real provider (Cloudinary) requires operator connection; secrets server-side.
const MAX = 2 * 1024 * 1024;
const TYPES: Record<string, string> = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp", "image/gif": "gif" };
export async function POST(req: Request) {
  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return Response.json({ error: "No file received." }, { status: 400 });
  if (!TYPES[file.type]) return Response.json({ error: `Unsupported type ${file.type || "unknown"}. Use PNG, JPEG, WebP or GIF (SVG/HTML rejected).` }, { status: 415 });
  if (file.size > MAX) return Response.json({ error: "File too large. Limit is 2 MB." }, { status: 413 });
  const bytes = Buffer.from(await file.arrayBuffer());
  const digest = crypto.createHash("sha256").update(bytes).digest("hex");
  const id = `${digest.slice(0, 16)}.${TYPES[file.type]}`;
  await fs.mkdir(uploadDir, { recursive: true });
  await fs.writeFile(path.join(uploadDir, id), bytes);
  const record = { id, name: file.name, mime: file.type, size: file.size, digest, mode: "local-demo", url: `/api/upload?id=${id}`, at: new Date().toISOString() };
  const state = await readState();
  state.uploads = [record, ...(state.uploads as unknown[])].slice(0, 100);
  await writeState(state);
  return Response.json(record);
}
export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get("id") ?? "";
  if (!/^[a-f0-9]{16}\.(png|jpg|webp|gif)$/.test(id)) return Response.json({ error: "bad id" }, { status: 400 });
  try {
    const bytes = await fs.readFile(path.join(uploadDir, id));
    const ext = id.split(".")[1];
    const mime = ext === "jpg" ? "image/jpeg" : `image/${ext}`;
    return new Response(bytes, { headers: { "Content-Type": mime, "Cache-Control": "no-store" } });
  } catch { return Response.json({ error: "not found" }, { status: 404 }); }
}
