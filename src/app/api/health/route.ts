export const dynamic = "force-dynamic";
export async function GET() {
  return Response.json(
    { status: "ok", startId: process.env.AMMORA_START_ID ?? null },
    { headers: { "Cache-Control": "no-store" } },
  );
}
