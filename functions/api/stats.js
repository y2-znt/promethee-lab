export async function onRequestGet({ env }) {
  const posters = Number(await env.STATS.get("posters_count"));
  return Response.json({ posters }, { headers: { "Cache-Control": "no-store" } });
}
