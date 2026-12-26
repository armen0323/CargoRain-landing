import { ArrowRight, Hash, LayoutGrid, Users } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { FeatureCard as ExtraFeature } from "@/lib/siteContent";
import { solutionOf, SOLUTION_GROUPS } from "@/lib/solutions";
import { SolutionIcon } from "../SolutionIcon";
import { delay, SectionHeading } from "../ui/primitives";

/**
 * What the product does, as an index of its solutions.
 *
 * Every feature of CargoRain is a solution with a page of its own, and each of those pages opens with the
 * working thing - the board you can filter, the alert rules, the roles. This block used to carry all of
 * that inline: eleven spotlights with their demos, the home page's longest stretch by far, saying
 * everything twice. It is a list of doors now, in the three families the product is sold in, and each demo
 * waits behind the door it belongs to.
 */
const GROUP_ICONS: Record<string, ReactNode> = {
  board: <LayoutGrid className="size-4" aria-hidden />,
  docket: <Hash className="size-4" aria-hidden />,
  community: <Users className="size-4" aria-hidden />,
};

function Group({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <section className="mt-12 first:mt-10">
      <h3 data-reveal className="flex items-center gap-2.5 border-b border-border-strong pb-3">
        <span className="grid size-7 place-items-center bg-foreground text-background">{icon}</span>
        <span className="data text-[12px] font-medium tracking-[0.16em] uppercase">{label}</span>
      </h3>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-4">{children}</ul>
    </section>
  );
}

/** One door: what it is called, what it is for, and the way in. */
function Door({ lang, slug, title, body, badge, icon, more, i }: {
  lang: Locale; slug: string; title: string; body: string; badge: string; icon: string; more: string; i: number;
}) {
  return (
    <li data-reveal style={delay(i * 60)} className="border-b border-border sm:odd:border-r lg:[&:not(:nth-child(4n))]:border-r">
      <Link href={`/${lang}/solutions/${slug}`} className="group flex h-full flex-col gap-3 p-5 transition-colors hover:bg-surface sm:p-6">
        <span className="flex items-center justify-between gap-2">
          <span className="grid size-10 shrink-0 place-items-center border border-border-strong text-foreground transition-colors group-hover:bg-foreground group-hover:text-background">
            {icon && <SolutionIcon name={icon} className="size-5" />}
          </span>
          {badge && (
            <span className="data border border-border px-2 py-0.5 text-[11px] font-medium tracking-[0.1em] text-muted uppercase">{badge}</span>
          )}
        </span>
        <h4 className="text-[15px] leading-snug font-semibold tracking-[-0.015em] text-balance">{title}</h4>
        <p className="line-clamp-3 text-[13px] leading-relaxed text-muted">{body}</p>
        <span className="data mt-auto inline-flex items-center gap-1.5 pt-1 text-[11px] font-medium tracking-[0.12em] uppercase">
          {more}
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </span>
      </Link>
    </li>
  );
}

export function Features({ t, lang, extra = [] }: { t: Dictionary; lang: Locale; extra?: ExtraFeature[] }) {
  const f = t.features;

  return (
    <section id="features" className="relative py-16 sm:py-20">
      <div className="container-x">
        <SectionHeading eyebrow={f.eyebrow} title={f.title} subtitle={f.subtitle} />

        {SOLUTION_GROUPS.map((group) => {
          const doors = group.slugs.map((slug) => solutionOf(t, slug)).filter((one) => one.title !== "");
          if (doors.length === 0) return null;

          return (
            <Group key={group.key} icon={GROUP_ICONS[group.key]} label={f.groups[group.key]}>
              {doors.map((one, i) => (
                <Door
                  key={one.slug}
                  lang={lang}
                  slug={one.slug}
                  title={one.title}
                  body={one.body}
                  badge={one.badge}
                  icon={one.icon}
                  more={t.common.learnMore}
                  i={i}
                />
              ))}
            </Group>
          );
        })}

        {/* Cards added in the panel. They have no page of their own yet, so they are read where they stand. */}
        {extra.length > 0 && (
          <ul className="mt-12 grid border-t border-border-strong sm:grid-cols-2 lg:grid-cols-4">
            {extra.map((card, i) => (
              <li
                key={card.slug}
                data-reveal
                style={delay(i * 60)}
                className="flex flex-col gap-3 border-b border-border p-5 sm:p-6 sm:odd:border-r lg:[&:not(:nth-child(4n))]:border-r"
              >
                {card.image && (
                  /* eslint-disable-next-line @next/next/no-img-element -- uploaded in the panel, served from the API host */
                  <img src={card.image} alt="" loading="lazy" className="h-28 w-full border border-border object-cover dark:brightness-[0.8]" />
                )}
                <span className="flex items-center justify-between gap-2">
                  <h4 className="text-[15px] leading-snug font-semibold tracking-[-0.015em] text-balance">{card.title}</h4>
                  {card.badge && (
                    <span className="data shrink-0 border border-border px-2 py-0.5 text-[11px] font-medium tracking-[0.1em] text-muted uppercase">{card.badge}</span>
                  )}
                </span>
                <p className="text-[13px] leading-relaxed text-muted">{card.body}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
