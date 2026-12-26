import { ArrowDownUp, BadgeCheck, Ban, BellRing, Bookmark, Check, Clock, Hash, LayoutGrid, Mail, MapPin, MessageCircle, MessagesSquare, Phone, Search, SlidersHorizontal, Star, Users } from "lucide-react";
import type { ReactNode } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { FeatureCard as ExtraFeature } from "@/lib/siteContent";
import { photos } from "@/lib/photos";
import { Photo } from "../ui/Photo";
import { cx, delay, SectionHeading } from "../ui/primitives";
import { BoardDemo } from "./BoardDemo";
import { CompassRadius } from "./CompassRadius";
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
              <BoardDemo t={t} />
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
                <CompassRadius t={t} />
                <Lead className="mt-6" icon={<MapPin className="size-5" aria-hidden />} title={f.map.title} body={f.map.body} />
              </div>
            </div>
          </article>

          <Tile icon={<BellRing className="size-5" />} title={f.matching.title} body={f.matching.body} className="lg:col-span-3" d={100}>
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
                    <p className="truncate text-xs font-bold">{i ? t.platforms.pushTitle : t.features.matching.alertTitle}</p>
                    <p className="truncate text-[11px] text-muted">{i ? t.platforms.pushBody : t.features.matching.alertBody}</p>
                  </div>
                </div>
              ))}
            </div>
          </Tile>

          <Tile icon={<ArrowDownUp className="size-5" />} title={f.sort.title} body={f.sort.body} className="lg:col-span-3" d={50}>
            <ul className="space-y-1.5" aria-hidden>
              {f.sort.options.map((o, i) => (
                <li key={o} className={cx("flex items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold", i === 1 ? "bg-brand text-white" : "bg-surface-2")}>
                  {o}
                  {i === 1 && <Check className="size-4" strokeWidth={3} />}
                </li>
              ))}
            </ul>
          </Tile>

        </Group>

        {/* Pillar 2 — Docket */}
        <Group icon={<Hash className="size-4" aria-hidden />} label={f.groups.docket}>
          <Tile icon={<Hash className="size-5" />} title={f.docket.title} body={f.docket.body} className="lg:col-span-3">
            <div className="flex items-center gap-3 rounded-2xl border border-border bg-surface-2 p-3" aria-hidden>
              <span className="data grid size-11 place-items-center bg-foreground text-sm font-medium text-background">3PL</span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{f.docket.company}</p>
                <p className="data mt-0.5 text-sm font-medium tracking-[0.06em] text-signal">Docket № 702808</p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-success-soft px-2.5 py-1 text-xs font-bold text-success">
                <BadgeCheck className="size-3.5" /> {f.docket.badge}
              </span>
            </div>
          </Tile>

          <Tile icon={<Bookmark className="size-5" />} title={f.workspace.title} body={f.workspace.body} className="lg:col-span-3" d={80}>
            <ul className="grid grid-cols-2 gap-2" aria-hidden>
              {f.workspace.items.map((item, i) => (
                <li key={item} className="flex items-center gap-2 rounded-xl bg-surface-2 px-3 py-2 text-sm font-semibold">
                  {i === 3 ? <SlidersHorizontal className="size-4 text-accent-strong" /> : <Bookmark className="size-4 text-accent-strong" />}
                  <span className="truncate">{item}</span>
                </li>
              ))}
            </ul>
          </Tile>

          <Tile icon={<Ban className="size-5" />} title={f.block.title} body={f.block.body} className="lg:col-span-3">
            <ul className="space-y-2" aria-hidden>
              {[
                { name: "Docket № 418205", fav: true },
                { name: "Docket № 553017", fav: true },
                { name: "Docket № 290664", fav: false },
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
          </Tile>

          <Tile icon={<Users className="size-5" />} title={f.teams.title} body={f.teams.body} className="lg:col-span-3" d={80}>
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
          </Tile>
        </Group>

        {/* Pillar 3 — Community */}
        <Group icon={<Users className="size-4" aria-hidden />} label={f.groups.community}>
          <Tile icon={<Search className="size-5" />} title={f.search.title} body={f.search.body} className="lg:col-span-2">
            <div className="flex items-center gap-2 rounded-full border border-border bg-surface-2 px-4 py-2.5 text-sm text-muted" aria-hidden>
              <Search className="size-4" /> {f.search.placeholder}
            </div>
          </Tile>

          <Tile icon={<Phone className="size-5" />} title={f.contact.title} body={f.contact.body} className="lg:col-span-2" d={60}>
            <div className="flex flex-wrap gap-2" aria-hidden>
              {[Phone, MessageCircle, Mail].map((Icon, i) => (
                <span key={i} className={cx("inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold", i === 0 ? "bg-brand text-white" : "bg-surface-2")}>
                  <Icon className="size-4" />
                  {f.contact.channels[i]}
                </span>
              ))}
            </div>
          </Tile>

          <Tile icon={<MessagesSquare className="size-5" />} title={f.forum.title} body={f.forum.body} badge={f.forum.badge} className="md:col-span-2 lg:col-span-2" d={120}>
            <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
              <div className="anim-marquee flex w-max gap-2.5">
                {[...f.forum.topics, ...f.forum.topics].map((topic, i) => (
                  <span key={i} aria-hidden={i >= f.forum.topics.length} className="shrink-0 rounded-full border border-border bg-surface-2 px-4 py-2 text-sm font-semibold">
                    # {topic}
                  </span>
                ))}
              </div>
            </div>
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
