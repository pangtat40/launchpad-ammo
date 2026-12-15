import { promises as fs } from "node:fs";
import path from "node:path";

// Durable local DEMO store (file-based, survives restart). Never live data.
const dir = path.join(process.cwd(), "data");
const file = path.join(dir, "state.json");
export interface AppState {
  drafts: unknown[]; saved: string[]; receipts: unknown[];
  settings: Record<string, unknown>; uploads: unknown[]; seededAt: string;
}
const seed: AppState = { drafts: [], saved: ["ammo"], receipts: [], settings: { displayName: "Launchpad Ammo" }, uploads: [], seededAt: new Date().toISOString() };
export async function readState(): Promise<AppState> {
  try { return { ...seed, ...JSON.parse(await fs.readFile(file, "utf8")) }; }
  catch { await fs.mkdir(dir, { recursive: true }); await fs.writeFile(file, JSON.stringify(seed, null, 2)); return seed; }
}
export async function writeState(next: AppState) {
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(file, JSON.stringify(next, null, 2));
  return next;
}
export const uploadDir = path.join(dir, "uploads");
