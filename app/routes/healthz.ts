/**
 * Readiness probe for Railway, Render, Docker and friends.
 *
 * A resource route: no default export, so Remix returns this Response directly
 * instead of rendering a document.
 */
export async function loader() {
  return new Response(
    JSON.stringify({
      status: "ok",
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    }),
    {
      status: 200,
      headers: { "content-type": "application/json", "cache-control": "no-store" },
    },
  );
}
