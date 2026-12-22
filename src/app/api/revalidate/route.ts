import { revalidateTag } from "next/cache";
import { LANDING_TAG } from "@/lib/siteContent";

/**
 * Called by the API the moment an admin publishes, so the new text is on the site in seconds instead of when
 * the five-minute cache next expires.
 *
 * The secret is shared with the API (LANDING_REVALIDATE_SECRET). A request without it is answered 404 rather
 * than 403: an endpoint nobody is meant to find should not confirm that it exists. With no secret configured
 * the route is off entirely, so a misconfigured deploy cannot be poked from outside.
 */
export async function POST(request: Request): Promise<Response> {
  const secret = process.env.LANDING_REVALIDATE_SECRET;
  if (!secret || request.headers.get("x-revalidate-secret") !== secret) {
    return new Response("Not found", { status: 404 });
  }

  // 'max' serves the text already on the page while the new one renders behind it, so nobody waits
  revalidateTag(LANDING_TAG, "max");
  return Response.json({ revalidated: true });
}
