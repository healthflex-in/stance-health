export const dynamic = "force-dynamic";

export function GET() {
  return new Response(
    JSON.stringify({ johon: true, marker: "x-kilo: johon", ts: new Date().toISOString() }),
    { status: 200, headers: { "content-type": "application/json", "x-kilo": "johon", "cache-control": "no-store" } }
  );
}
