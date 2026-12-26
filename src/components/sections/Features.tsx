import { ArrowDownUp, Ban, BellRing, Bookmark, Hash, LayoutGrid, MapPin, MessagesSquare, Phone, Search, SlidersHorizontal, Users } from "lucide-react";
import type { ReactNode } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { FeatureCard as ExtraFeature } from "@/lib/siteContent";
import { photos } from "@/lib/photos";
import { Photo } from "../ui/Photo";
import { cx, delay, SectionHeading } from "../ui/primitives";
import { FeatureDemo } from "./FeatureDemo";
import { FilterLens } from "./FilterLens";

/** The heading of a spotlight: icon, title, body — the same shape wherever it sits. */
function Lead({ icon, title, body, className }: { icon: ReactNode; title: string; body: string; className?: string }) {
  return (
    <div className={className}>
      <span className="grid size-10 place-items-center border border-border-strong text-foreground">{icon}</span>
      <h4 className="mt-5 text-lg font-semibold tracking-[-0.015em] text-balance sm:text-xl">{title}</h4>
      <p className="mt-2.5 max-w-prose text-[15px] leading-relaxed text-pretty text-muted">{body}</p>
    </div>
  );
}

function Tile({ icon, title, body, badge, children, className, d = 0 }: { icon: ReactNode; title: string; body: string; badge?: string; children?: ReactNode; className?: string; d?: number }) {
  return (
    <article data-reveal style={delay(d)} className={cx("card group relative flex flex-col overflow-hidden p-6 transition-colors duration-200 hover:border-border-strong sm:p-7", className)}>
      <div className="flex items-start justify-between gap-3">
        <span className="grid size-10 place-items-center border border-border-strong text-foreground transition-colors duration-200 group-hover:bg-foreground group-hover:text-background">{icon}</span>
        {badge && <span className="data border border-border px-2 py-1 text-[11px] font-medium tracking-[0.1em] text-muted uppercase">{badge}</span>}
      </div>
      <h4 className="mt-5 text-base font-semibold tracking-[-0.015em] sm:text-lg">{title}</h4>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{body}</p>
      {children && <div className="mt-6 flex-1">{children}</div>}
    </article>
  );
}

function Group({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="mt-12">
      <h3 data-reveal className="data flex items-center gap-2.5 border-t border-border-strong pt-4 text-[11px] font-medium tracking-[0.18em] uppercase">
        <span className="grid size-6 place-items-center bg-foreground text-background">{icon}</span>
        {label}
      </h3>
      <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-6">{children}</div>
    </div>
  );
}

/**
 * A card an admin added in the panel beyond the ones this page has a hand-built block for. It carries its own
 * photo, so a new feature can be shown without a release of the site.
 */
function ExtraCard({ card, index }: { card: ExtraFeature; index: number }) {
  return (
    <article data-reveal style={delay(index * 60)} className="card group flex flex-col overflow-hidden transition-colors duration-200 hover:border-border-strong md:col-span-1 lg:col-span-2">
      {card.image && (
        // Uploaded in the panel, so its size is not known at build time: a fixed frame keeps the page from jumping
        <div aria-hidden className="relative aspect-[16/10] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element -- the photo is uploaded in the panel and served
              from whichever host the API runs on, which next/image would need listed at build time */}
          <img src={card.image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover dark:brightness-[0.72] dark:saturate-[0.85]" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        {card.badge && <span className="data mb-3 w-fit border border-border px-2 py-1 text-[11px] font-medium tracking-[0.1em] text-muted uppercase">{card.badge}</span>}
        <h4 className="text-base font-semibold tracking-[-0.015em] sm:text-lg">{card.title}</h4>
        {card.body && <p className="mt-2 text-[15px] leading-relaxed text-muted">{card.body}</p>}
      </div>
    </article>
  );
}

export function Features({ t, extra = [] }: { t: Dictionary; extra?: ExtraFeature[] }) {
  const f = t.features;

  return (
    <section id="features" className="relative py-16 sm:py-20">
      <div className="container-x">
        <SectionHeading eyebrow={f.eyebrow} title={f.title} subtitle={f.subtitle} />

        {/* Pillar 1 — Board */}
        <Group icon={<LayoutGrid className="size-4" aria-hidden />} label={f.groups.board}>
          {/* The filter is the pillar's headline: the words on one side, the same thing to try by hand on the other */}
          <article data-reveal className="card overflow-hidden p-6 sm:p-8 md:col-span-2 lg:col-span-6">
            <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-10">
              {/* Every lane at once, seen from above — the view a filter gives a dispatcher; the words sit on it */}
              <div className="relative isolate flex min-h-80 overflow-hidden rounded-2xl border border-border">
                <Photo
                  src={photos.interchange}
                  sizes="(min-width: 1024px) 40vw, 92vw"
                  position="absolute"
                  className="inset-0 -z-10"
                  imgClassName="object-[50%_45%]"
                >
                  <span className="absolute inset-0 bg-[linear-gradient(to_top,oklch(0.14_0.03_262/0.94),oklch(0.14_0.03_262/0.72)_46%,oklch(0.14_0.03_262/0.2))]" />
                </Photo>
                <div className="relative flex flex-1 flex-col justify-end p-6 sm:p-8">
                  <span className="grid size-10 place-items-center bg-signal text-white">
                    <SlidersHorizontal className="size-5" aria-hidden />
                  </span>
                  <h4 className="mt-5 text-lg font-semibold tracking-[-0.015em] text-balance text-white sm:text-xl">{f.board.title}</h4>
                  <p className="mt-2.5 max-w-prose text-[15px] leading-relaxed text-pretty text-white/80">{f.board.body}</p>
                </div>
              </div>
              <FeatureDemo slug="board" t={t} />
            </div>
          </article>

          {/* Two things worth watching rather than reading, given equal room side by side */}
          <article data-reveal className="card overflow-hidden p-6 sm:p-8 md:col-span-2 lg:col-span-6">
            <div className="grid gap-10 lg:grid-cols-2">
              <div>
                <FilterLens t={t} />
                <Lead className="mt-6" icon={<Search className="size-5" aria-hidden />} title={t.filterLens.title} body={t.filterLens.body} />
              </div>
              <div>
                <FeatureDemo slug="map" t={t} />
                <Lead className="mt-6" icon={<MapPin className="size-5" aria-hidden />} title={f.map.title} body={f.map.body} />
              </div>
            </div>
          </article>

          <Tile icon={<BellRing className="size-5" />} title={f.matching.title} body={f.matching.body} className="lg:col-span-3" d={100}>
            <FeatureDemo slug="matching" t={t} />
          </Tile>

          <Tile icon={<ArrowDownUp className="size-5" />} title={f.sort.title} body={f.sort.body} className="lg:col-span-3" d={50}>
            <FeatureDemo slug="sort" t={t} />
          </Tile>

        </Group>

        {/* Pillar 2 — Docket */}
        <Group icon={<Hash className="size-4" aria-hidden />} label={f.groups.docket}>
          <Tile icon={<Hash className="size-5" />} title={f.docket.title} body={f.docket.body} className="lg:col-span-3">
            <FeatureDemo slug="docket" t={t} />
          </Tile>

          <Tile icon={<Bookmark className="size-5" />} title={f.workspace.title} body={f.workspace.body} className="lg:col-span-3" d={80}>
            <FeatureDemo slug="workspace" t={t} />
          </Tile>

          <Tile icon={<Ban className="size-5" />} title={f.block.title} body={f.block.body} className="lg:col-span-3">
            <FeatureDemo slug="block" t={t} />
          </Tile>

          <Tile icon={<Users className="size-5" />} title={f.teams.title} body={f.teams.body} className="lg:col-span-3" d={80}>
            <FeatureDemo slug="teams" t={t} />
          </Tile>
        </Group>

        {/* Pillar 3 — Community */}
        <Group icon={<Users className="size-4" aria-hidden />} label={f.groups.community}>
          <Tile icon={<Search className="size-5" />} title={f.search.title} body={f.search.body} className="lg:col-span-2">
            <FeatureDemo slug="search" t={t} />
          </Tile>

          <Tile icon={<Phone className="size-5" />} title={f.contact.title} body={f.contact.body} className="lg:col-span-2" d={60}>
            <FeatureDemo slug="contact" t={t} />
          </Tile>

          <Tile icon={<MessagesSquare className="size-5" />} title={f.forum.title} body={f.forum.body} badge={f.forum.badge} className="md:col-span-2 lg:col-span-2" d={120}>
            <FeatureDemo slug="forum" t={t} />
          </Tile>
        </Group>

        {extra.length > 0 && (
          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
            {extra.map((card, index) => (
              <ExtraCard key={card.slug} card={card} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
