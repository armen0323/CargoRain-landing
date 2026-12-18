import { ArrowDownUp, BadgeCheck, Ban, Bookmark, Check, Hash, LayoutGrid, MessagesSquare, Search, SlidersHorizontal, Users } from "lucide-react";
import type { ReactNode } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { delay, SectionHeading } from "../ui/primitives";

/** The three pillars of the platform, each with a small piece of real-looking UI. */
export function Solution({ t }: { t: Dictionary }) {
  const s = t.solution;
  const visuals: ReactNode[] = [<BoardMini key="b" t={t} />, <DocketMini key="d" t={t} />, <CommunityMini key="c" t={t} />];
  const icons = [LayoutGrid, Hash, Users];

  return (
    <section id="solution" aria-labelledby="solution-title" className="relative py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading eyebrow={s.eyebrow} title={s.title} subtitle={s.subtitle} />
        <span id="solution-title" className="sr-only">
          {s.title}
        </span>
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {s.pillars.map((p, i) => {
            const Icon = icons[i];
            return (
              <article key={p.title} data-reveal style={delay(i * 110)} className="card group flex flex-col overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-2xl bg-brand text-white shadow-glow">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="text-4xl font-bold tabular-nums text-transparent [-webkit-text-stroke:1.5px_color-mix(in_oklab,var(--foreground)_30%,transparent)]" aria-hidden>
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-bold tracking-tight">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.body}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {p.points.map((pt, j) => (
                    <li key={pt} className="inline-flex items-center gap-1 rounded-full bg-surface-2 px-2.5 py-1 text-xs font-semibold">
                      <Check className="size-3 text-success" strokeWidth={3} aria-hidden />
                      {pt}
                      {i === 2 && j === p.points.length - 1 && <span className="text-muted">· {s.soon}</span>}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex-1" aria-hidden>
                  {visuals[i]}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Frame({ children }: { children: ReactNode }) {
  return <div className="h-full rounded-2xl border border-border bg-surface-2 p-3">{children}</div>;
}

function BoardMini({ t }: { t: Dictionary }) {
  const v = t.hero.visual;
  return (
    <Frame>
      <div className="flex gap-1.5">
        <span className="inline-flex items-center gap-1 rounded-full bg-accent-soft px-2 py-0.5 text-[11px] font-semibold text-accent-strong">
          <SlidersHorizontal className="size-3" /> {v.filter}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-surface px-2 py-0.5 text-[11px] font-semibold">
          <ArrowDownUp className="size-3" /> {v.sort}
        </span>
      </div>
      <div className="mt-2 space-y-1.5">
        {[
          [t.cities.gyumri, t.cities.tbilisi, "450"],
          [t.cities.yerevan, t.cities.krasnodar, "1 300"],
          [t.cities.yerevan, t.cities.moscow, "2 400"],
        ].map(([a, b, p]) => (
          <div key={a + b} className="flex items-center justify-between rounded-lg bg-surface px-2.5 py-1.5 text-[11px]">
            <span className="truncate font-semibold">
              {a} → {b}
            </span>
            <span className="font-bold tabular-nums">${p}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function DocketMini({ t }: { t: Dictionary }) {
  const f = t.features;
  return (
    <Frame>
      <div className="flex items-center gap-2.5 rounded-xl bg-surface p-2.5">
        <span className="grid size-9 place-items-center rounded-lg bg-gradient-to-br from-brand to-accent text-xs font-bold text-white">3PL</span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-bold">{f.docket.company}</p>
          <p className="text-[11px] text-muted tabular-nums">Docket № 702808</p>
        </div>
        <BadgeCheck className="size-4 text-success" />
      </div>
      <ul className="mt-2 flex flex-wrap gap-1.5 text-[11px] font-semibold">
        {f.workspace.items.slice(0, 3).map((item) => (
          <li key={item} className="flex items-center gap-1 rounded-lg bg-surface px-2 py-1.5">
            <Bookmark className="size-3 shrink-0 text-accent-strong" /> {item}
          </li>
        ))}
        <li className="flex items-center gap-1 rounded-lg bg-surface px-2 py-1.5">
          <Ban className="size-3 shrink-0 text-danger" /> {f.block.blocked}
        </li>
      </ul>
    </Frame>
  );
}

function CommunityMini({ t }: { t: Dictionary }) {
  const f = t.features;
  return (
    <Frame>
      <div className="flex items-center gap-2 rounded-full bg-surface px-3 py-1.5 text-[11px] text-muted">
        <Search className="size-3" /> {f.search.placeholder}
        <span className="ml-auto font-semibold text-foreground tabular-nums">702808</span>
      </div>
      <div className="mt-2 space-y-1.5">
        {f.forum.topics.slice(0, 3).map((topic) => (
          <div key={topic} className="flex items-center gap-2 rounded-lg bg-surface px-2.5 py-1.5 text-[11px] font-semibold">
            <MessagesSquare className="size-3 text-accent-strong" /> <span className="truncate"># {topic}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}
