import { draftMode } from "next/headers";
import { KeepScroll } from "./KeepScroll";

/**
 * Shown only to someone reading the drafts: a corner badge saying so, and the small script that keeps the
 * scroll position across the reloads the admin panel triggers while an editor types.
 *
 * It reads Draft Mode inside `use cache` so an ordinary visit stays prerendered: for everyone else this is a
 * cached `null`, and Next re-runs it, uncached, for a reader in Draft Mode.
 */
export async function PreviewMarker() {
  "use cache";
  const { isEnabled } = await draftMode();
  if (!isEnabled) return null;

  return (
    <>
      <KeepScroll />
      <div
        role="status"
        className="pointer-events-none fixed bottom-3 left-3 z-[70] rounded-full bg-amber-400/90 px-3 py-1 text-xs font-semibold text-amber-950 shadow-soft"
      >
        Draft preview
      </div>
    </>
  );
}
