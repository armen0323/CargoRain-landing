import { ArrowDownUp, BadgeCheck, BellRing, Check, Clock, Mail, MapPin, MessagesSquare, Phone, Search, SlidersHorizontal, Star, Users } from "lucide-react";
import type { ReactNode } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { Mascot } from "../Mascot";
import { LoadCard } from "../mock/LoadCard";
import { ViberIcon, WhatsAppIcon } from "../ui/icons";
import { cx, delay, SectionHeading } from "../ui/primitives";

function Tile({ icon, title, body, children, className, d = 0 }: { icon: ReactNode; title: string; body: string; children?: ReactNode; className?: string; d?: number }) {
  return (
    <article data-reveal style={delay(d)} className={cx("card group relative flex flex-col overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-7", className)}>
      <span className="grid size-11 place-items-center rounded-2xl bg-accent-soft text-accent-strong transition-colors duration-300 group-hover:bg-brand group-hover:text-white">{icon}</span>
      <h3 className="mt-5 text-lg font-bold tracking-tight sm:text-xl">{title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{body}</p>
      {children && <div className="mt-6 flex-1">{children}</div>}
    </article>
  );
}

export function Features({ t }: { t: Dictionary }) {
  const f = t.features;
  const cardT = { cities: t.cities, trucks: t.trucks, common: t.common, newBadge: t.hero.visual.newBadge };

  return (
    <section id="features" className="relative py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading eyebrow={f.eyebrow} title={f.title} subtitle={f.subtitle} />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {/* Board */}
          <Tile icon={<SlidersHorizontal className="size-5" />} title={f.board.title} body={f.board.body} className="md:col-span-2 lg:col-span-4">
            <div className="wait-reveal rounded-2xl border border-border bg-surface-2 p-3 sm:p-4" aria-hidden>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex h-9 flex-1 items-center gap-2 rounded-full border border-border bg-surface px-3 text-xs text-muted">
                  <Search className="size-3.5" /> {t.cities.yerevan} → {t.cities.moscow}
                </span>
                <span className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-surface px-3 text-xs font-semibold">
                  <ArrowDownUp className="size-3.5" /> $
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {t.film.chips.map((c, i) => (
                  <span key={c} className={cx("shrink-0 rounded-full px-3 py-1 text-xs font-semibold", i === 0 ? "bg-brand text-white" : "border border-border bg-surface")}>
                    {c}
                  </span>
                ))}
              </div>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                <LoadCard load={{ from: "yerevan", to: "moscow", truck: "tent", weight: 20, volume: 86, distance: 2000, price: 2400 }} t={cardT} />
                <LoadCard load={{ from: "yerevan", to: "minsk", truck: "reefer", weight: 15, volume: 70, distance: 2700 }} t={cardT} className="hidden sm:block" />
              </div>
            </div>
          </Tile>

          {/* Matching */}
          <Tile icon={<BellRing className="size-5" />} title={f.matching.title} body={f.matching.body} className="lg:col-span-2 lg:row-span-2" d={100}>
            <p className="text-xs font-semibold tracking-wide text-muted uppercase">{f.matching.rulesTitle}</p>
            <ul className="mt-3 space-y-2.5">
              {f.matching.rules.map((r) => (
                <li key={r} className="flex gap-2.5 text-sm">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand text-white">
                    <Check className="size-3" strokeWidth={3} aria-hidden />
                  </span>
                  {r}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="mascot-slot -my-3 text-foreground">
                <Mascot state="sleep" size={40} />
              </span>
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
                  style={{ animationDelay: `${600 + i * 500}ms`, opacity: i ? 0.7 : 1 }}
                >
                  <span className="grid size-8 place-items-center rounded-xl bg-brand text-white">
                    <BellRing className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold">{t.hero.visual.matchTitle}</p>
                    <p className="truncate text-[11px] text-muted">{i ? t.platforms.pushBody : t.hero.visual.matchBody}</p>
                  </div>
                </div>
              ))}
            </div>
          </Tile>

          {/* Map */}
          <Tile icon={<MapPin className="size-5" />} title={f.map.title} body={f.map.body} className="lg:col-span-2" d={50}>
            <svg viewBox="0 0 300 130" className="w-full rounded-2xl bg-surface-2" aria-hidden>
              <defs>
                <pattern id="f-dots" width="10" height="10" patternUnits="userSpaceOnUse">
                  <circle cx="1.5" cy="1.5" r="1" fill="var(--border-strong)" />
                </pattern>
              </defs>
              <rect width="300" height="130" fill="url(#f-dots)" />
              <path d="M30 100 C 90 110, 120 30, 180 50 S 250 40, 270 25" fill="none" stroke="var(--brand)" strokeWidth="4" strokeLinecap="round" className="wait-reveal anim-draw" style={{ ["--len" as string]: 300, animationDelay: "300ms" }} />
              <circle cx="30" cy="100" r="6" fill="var(--brand)" stroke="var(--surface)" strokeWidth="2.5" />
              <circle cx="270" cy="25" r="6" fill="var(--accent)" stroke="var(--surface)" strokeWidth="2.5" />
              <rect x="105" y="86" width="96" height="26" rx="13" fill="var(--surface)" stroke="var(--border)" />
              <text x="153" y="103" textAnchor="middle" className="fill-foreground text-[11px] font-semibold">
                ≈ 280 {t.common.km}
              </text>
            </svg>
          </Tile>

          {/* Verified */}
          <Tile icon={<BadgeCheck className="size-5" />} title={f.verified.title} body={f.verified.body} className="lg:col-span-2" d={100}>
            <div className="flex items-center gap-3 rounded-2xl border border-border bg-surface-2 p-3" aria-hidden>
              <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-brand to-accent text-sm font-bold text-white">CR</span>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1 text-sm font-semibold">
                  <MapPin className="size-3 text-muted" /> {t.cities.yerevan}
                </p>
                <p className="mt-0.5 flex gap-0.5">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="size-3 fill-warning text-warning" />
                  ))}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-success-soft px-2.5 py-1 text-xs font-bold text-success">
                <BadgeCheck className="size-3.5" /> {f.verified.badge}
              </span>
            </div>
          </Tile>

          {/* Teams */}
          <Tile icon={<Users className="size-5" />} title={f.teams.title} body={f.teams.body} className="lg:col-span-2" d={50}>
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

          {/* Forum */}
          <Tile icon={<MessagesSquare className="size-5" />} title={f.forum.title} body={f.forum.body} className="lg:col-span-3" d={50}>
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

          {/* Direct contact */}
          <Tile icon={<Phone className="size-5" />} title={f.contact.title} body={f.contact.body} className="lg:col-span-3" d={100}>
            <div className="flex flex-wrap gap-2.5" aria-hidden>
              <Channel className="bg-brand text-white" icon={<Phone className="size-4" />} label={t.film.contact.call} />
              <Channel className="bg-whatsapp/15" icon={<WhatsAppIcon className="size-4 text-[#128c4a] dark:text-whatsapp" />} label="WhatsApp" />
              <Channel className="bg-viber/15" icon={<ViberIcon className="size-4 text-viber" />} label="Viber" />
              <Channel className="bg-surface-2" icon={<Mail className="size-4" />} label={t.film.contact.email} />
            </div>
          </Tile>
        </div>
      </div>
    </section>
  );
}

function Channel({ icon, label, className }: { icon: ReactNode; label: string; className?: string }) {
  return (
    <span className={cx("inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-transform hover:-translate-y-0.5", className)}>
      {icon}
      {label}
    </span>
  );
}
