import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { defaultLocale, hasLocale } from "@/i18n/config";
import { verifyPreviewToken } from "@/lib/previewToken";

/**
 * Turns Draft Mode on, so the admin panel's preview pane shows the drafts instead of what visitors see.
 *
 * The panel asks the API for a signed, quarter-hour token and opens this URL in its iframe; we check the
 * signature against the secret the two services share and then set Next's own Draft Mode cookie. From that
 * point every render in this browser reads the drafts and skips the cache, which is exactly what an editor
 * wants and exactly what no visitor should get.
 *
 * `?exit=1` turns it back off, so an admin who previewed does not keep seeing drafts on the real site.
 * A request without a good token is answered 404: an endpoint nobody is meant to find should not announce
 * itself. With no secret configured the route is off entirely.
 */
export async function GET(request: Request): Promise<Response> {
  const { searchParams } = new URL(request.url);
  const secret = process.env.LANDING_PREVIEW_SECRET;
  if (!secret || !verifyPreviewToken(searchParams.get("token"), secret)) {
    return new Response("Not found", { status: 404 });
  }

  const draft = await draftMode();
  if (searchParams.get("exit") === "1") {
    draft.disable();
    return Response.json({ draft: false });
  }
  draft.enable();

  // Built here from a known list, never from the query string, so this cannot redirect anywhere else
  const lang = searchParams.get("lang");
  redirect(`/${hasLocale(lang ?? "") ? lang : defaultLocale}`);
}
