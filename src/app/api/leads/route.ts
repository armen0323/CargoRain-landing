import { NextResponse } from "next/server";

/**
 * The contact form posts here, and this forwards it to the API.
 *
 * Going through the site's own server rather than straight at the API keeps `LANDING_API_URL` off the page,
 * needs no CORS, and lets the referrer be read here instead of being trusted from the browser. The visitor's
 * address is passed on so the API's own rate limit counts them, not this server.
 */
export async function POST(request: Request) {
  const base = process.env.LANDING_API_URL;
  if (!base) return NextResponse.json({ error: "Not configured" }, { status: 503 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }

  const forwardedFor = request.headers.get("x-forwarded-for");

  try {
    const response = await fetch(`${base.replace(/\/+$/, "")}/leads`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(forwardedFor ? { "X-Forwarded-For": forwardedFor } : {}),
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(10000),
    });

    return NextResponse.json(await response.json().catch(() => ({})), { status: response.status });
  } catch {
    // The API is down or slow. The page shows the phone number instead, which is the point of having one.
    return NextResponse.json({ error: "Upstream unavailable" }, { status: 502 });
  }
}
