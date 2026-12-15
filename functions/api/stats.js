export async function onRequestGet({ env }) {
  try {
    const posters = Number(await env.STATS.get("posters_count"));
    return Response.json({ posters }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Failed to read poster count", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
