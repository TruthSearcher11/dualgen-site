/**
 * Liveness only. Does not touch the database, inquiry store, or payments.
 * Railway uses GET /health. GET /healthz is the same check.
 */
interface HealthEvent {
  url: URL;
  req: { method?: string };
}

export default function healthMiddleware(
  event: HealthEvent,
  next: () => unknown,
): unknown {
  const path = event.url.pathname;
  if (path !== "/health" && path !== "/healthz") return next();
  const method = (event.req.method ?? "GET").toUpperCase();
  if (method !== "GET" && method !== "HEAD") {
    return new Response("Method Not Allowed", {
      status: 405,
      headers: { allow: "GET, HEAD" },
    });
  }
  return new Response(method === "HEAD" ? null : JSON.stringify({ ok: true }), {
    status: 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}
