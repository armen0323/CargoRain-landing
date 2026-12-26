import { BadgeCheck, Ban, BellRing, Bookmark, Check, Clock, Mail, MessageCircle, Phone, Search, SlidersHorizontal, Star } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { cx } from "../ui/primitives";
import { BoardDemo } from "./BoardDemo";
import { CompassRadius } from "./CompassRadius";
import { FilterLens } from "./FilterLens";

/**
 * The small working picture that belongs to one feature.
 *
 * Every feature of the product is a solution with a page of its own, and the thing that makes the page worth
 * reading is the demo: the board you can filter, the alert rules, the roles, the forum ticker. They used to
 * live inside the home page's feature grid and nowhere else, so a solution page was words only. They are
 * here now, keyed by the slug the card and the page already share, and both sides draw the same one.
 *
 * A slug with nothing to show returns null - `hasFeatureDemo` says which those are, so a page can leave the
 * frame out rather than draw an empty one.
 */
const DEMOS = new Set([
  "board", "map", "matching", "sort",
  "docket", "workspace", "block", "teams",
  "search", "contact", "forum",
]);

export const hasFeatureDemo = (slug: string) => DEMOS.has(slug);

export function FeatureDemo({ slug, t }: { slug: string; t: Dictionary }) {
  const f = t.features;

  switch (slug) {
    case "board":
      return (
        <div className="flex flex-col gap-8">
          <BoardDemo t={t} />
          <div className="border-t border-border pt-8">
            <FilterLens t={t} />
            <p className="mt-6 text-base font-semibold tracking-[-0.015em]">{t.filterLens.title}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{t.filterLens.body}</p>
          </div>
        </div>
      );

    case "map":
      return <CompassRadius t={t} />;

    case "matching":
      return (
        <>
          <p className="text-xs font-semibold tracking-wide text-muted uppercase">{f.matching.rulesTitle}</p>
          <ul className="mt-3 space-y-2.5">
            {f.matching.rules.map((r, i) => (
              <li key={r} className="flex gap-2.5 text-sm">
                <span className="wait-reveal anim-check mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand text-white" style={{ animationDelay: `${300 + i * 180}ms` }}>
                  <Check className="size-3" strokeWidth={3} aria-hidden />
                </span>
                {r}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1.5 text-xs font-semibold">
              <Clock className="size-3.5 text-accent-strong" aria-hidden /> {f.matching.quiet}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1.5 text-xs font-semibold">
              <BellRing className="size-3.5 text-accent-strong" aria-hidden /> {f.matching.cap}
            </span>
          </div>
          <div className="relative mt-6 space-y-2" aria-hidden>
            {[0, 1].map((i) => (
              <div
                key={i}
                className="wait-reveal anim-pop flex items-center gap-2.5 rounded-2xl border border-border bg-surface p-3 shadow-soft"
                style={{ animationDelay: `${1100 + i * 500}ms`, opacity: i ? 0.7 : 1 }}
              >
                <span className="grid size-8 place-items-center rounded-xl bg-brand text-white">
                  <BellRing className="size-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold">{i ? t.platforms.pushTitle : f.matching.alertTitle}</p>
                  <p className="truncate text-[11px] text-muted">{i ? t.platforms.pushBody : f.matching.alertBody}</p>
                </div>
              </div>
            ))}
          </div>
        </>
      );

    case "sort":
      return (
        <ul className="space-y-1.5" aria-hidden>
          {f.sort.options.map((o, i) => (
            <li key={o} className={cx("flex items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold", i === 1 ? "bg-brand text-white" : "bg-surface-2")}>
              {o}
              {i === 1 && <Check className="size-4" strokeWidth={3} />}
            </li>
          ))}
        </ul>
      );

    case "docket":
      return (
        <div className="flex items-center gap-3 rounded-2xl border border-border bg-surface-2 p-3" aria-hidden>
          <span className="data grid size-11 place-items-center bg-foreground text-sm font-medium text-background">3PL</span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{f.docket.company}</p>
            <p className="data mt-0.5 text-sm font-medium tracking-[0.06em] text-signal">Rain ID № 702808</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-success-soft px-2.5 py-1 text-xs font-bold text-success">
            <BadgeCheck className="size-3.5" /> {f.docket.badge}
          </span>
        </div>
      );

    case "workspace":
      return (
        <ul className="grid grid-cols-2 gap-2" aria-hidden>
          {f.workspace.items.map((item, i) => (
            <li key={item} className="flex items-center gap-2 rounded-xl bg-surface-2 px-3 py-2 text-sm font-semibold">
              {i === 3 ? <SlidersHorizontal className="size-4 text-accent-strong" /> : <Bookmark className="size-4 text-accent-strong" />}
              <span className="truncate">{item}</span>
            </li>
          ))}
        </ul>
      );

    case "block":
      return (
        <ul className="space-y-2" aria-hidden>
          {[
            { name: "Rain ID № 418205", fav: true },
            { name: "Rain ID № 553017", fav: true },
            { name: "Rain ID № 290664", fav: false },
          ].map((c) => (
            <li key={c.name} className="flex items-center gap-2.5 rounded-xl bg-surface-2 px-3 py-2 text-sm">
              <span className="data font-medium">{c.name}</span>
              <span
                className={cx(
                  "ml-auto inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold",
                  c.fav ? "bg-warning/15 text-[color-mix(in_oklab,var(--warning)_70%,black)] dark:text-warning" : "bg-danger-soft text-danger",
                )}
              >
                {c.fav ? <Star className="size-3 fill-current" /> : <Ban className="size-3" />}
                {c.fav ? f.block.favorite : f.block.blocked}
              </span>
            </li>
          ))}
        </ul>
      );

    case "teams":
      return (
        <ul className="space-y-2" aria-hidden>
          {(["owner", "admin", "dispatcher"] as const).map((r, i) => (
            <li key={r} className="flex items-center gap-2.5 rounded-xl bg-surface-2 px-3 py-2">
              <span className={cx("grid size-7 place-items-center rounded-full text-[11px] font-bold text-white", ["bg-brand", "bg-accent", "bg-foreground/70"][i])}>
                {f.teams.roles[r].slice(0, 1)}
              </span>
              <span className="text-sm font-semibold">{f.teams.roles[r]}</span>
              <span className="ml-auto h-1.5 rounded-full bg-border" style={{ width: `${48 - i * 12}px` }} />
            </li>
          ))}
        </ul>
      );

    case "search":
      return (
        <div className="flex items-center gap-2 rounded-full border border-border bg-surface-2 px-4 py-2.5 text-sm text-muted" aria-hidden>
          <Search className="size-4" /> {f.search.placeholder}
        </div>
      );

    case "contact":
      return (
        <div className="flex flex-wrap gap-2" aria-hidden>
          {[Phone, MessageCircle, Mail].map((Icon, i) => (
            <span key={i} className={cx("inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold", i === 0 ? "bg-brand text-white" : "bg-surface-2")}>
              <Icon className="size-4" />
              {f.contact.channels[i]}
            </span>
          ))}
        </div>
      );

    case "forum":
      return (
        <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
          <div className="anim-marquee flex w-max gap-2.5">
            {[...f.forum.topics, ...f.forum.topics].map((topic, i) => (
              <span key={i} aria-hidden={i >= f.forum.topics.length} className="shrink-0 rounded-full border border-border bg-surface-2 px-4 py-2 text-sm font-semibold">
                # {topic}
              </span>
            ))}
          </div>
        </div>
      );

    default:
      return null;
  }
}
