export async function onRequestGet({ env }) {
  try {
    const posters = Number(await env.STATS.get("posters_count"));
    return Response.json({ posters }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Failed to read poster count", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function onRequestPost({ env }) {
  try {
    const count = Number(await env.STATS.get("posters_count"));
    await env.STATS.put("posters_count", String(count + 1));
    return new Response(null, { status: 204 });
  } catch (error) {
    console.error("Failed to increment poster count", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
