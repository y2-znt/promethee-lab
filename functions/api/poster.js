export async function onRequestPost({ env }) {
  const count = Number(await env.STATS.get("posters_count"));
  await env.STATS.put("posters_count", String(count + 1));
  return new Response(null, { status: 204 });
}
