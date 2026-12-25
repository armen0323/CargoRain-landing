import { ArrowDownUp, ArrowRight, Check, SlidersHorizontal } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { signupHref } from "@/lib/config";
import { heroLoads, LoadCard } from "../mock/LoadCard";
import { ButtonLink, cx, delay } from "../ui/primitives";

/**
 * The first screen: a photograph of the work, with the promise written over it.
 *
 * The board used to sit beside the words here, which made the first screen argue with itself - half of it
 * asking to be read, half asking to be studied. It now gets a band of its own below, at full width, where
 * there is room to actually look at it. What is left up here is one photograph, one sentence and two
 * buttons, which is what a visitor can take in before deciding whether to stay.
 *
 * The photograph is chosen in the admin panel and may be missing. Everything above it is written for that
 * case too: the type sits on an ink wash, not on the picture, so an empty slot reads as a dark first screen
 * rather than as a broken one.
 */
export function Hero({ t, lang }: { t: Dictionary; lang: string }) {
  const h = t.hero;

  return (
    <>
      <section id="product" className="hero-shot relative isolate overflow-hidden">
        <HeroPhoto image={h.image} alt="" />

        <div className="container-x relative z-10 pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-40 lg:pb-24">
          <div className="max-w-2xl">
            <p className="data anim-fade-up flex items-center gap-2.5 text-[11px] font-medium tracking-[0.18em] text-white/70 uppercase">
              <span className="inline-block h-1.5 w-1.5 bg-signal" aria-hidden />
              {h.category}
            </p>

            <h1
              className="anim-rise mt-6 text-[2.1rem] leading-[1.05] font-semibold tracking-[-0.03em] text-balance text-white sm:text-[2.9rem] lg:text-[3.4rem]"
              style={{ animationDelay: "80ms" }}
            >
              {h.titleTop}{" "}
              <span className="box-decoration-clone shadow-[inset_0_-0.11em_0_color-mix(in_oklab,var(--signal)_70%,transparent)]">
                {h.titleAccent}
              </span>
            </h1>

            <p
              className="anim-fade-up mt-6 max-w-xl text-[15px] leading-relaxed text-pretty text-white/80 sm:text-base"
              style={{ animationDelay: "160ms" }}
            >
              {h.subtitle}
            </p>

            <div
              className="anim-fade-up mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
              style={{ animationDelay: "240ms" }}
            >
              <ButtonLink href={signupHref(lang)} size="lg" className="group" data-track="get_docket" data-track-location="hero">
                {t.common.getDocket}
                <ArrowRight className="size-[18px] transition-transform group-hover:translate-x-0.5" aria-hidden />
              </ButtonLink>
              {/* The steps, because that is what the button says. It was pointed at the board for a while -
                  one screen away instead of ten - and the board is a fine thing to arrive at, but not under
                  a word that promises four steps. The board needs no button: it is already the next thing
                  anybody sees. The steps themselves moved up from ten screens down to five. */}
              <ButtonLink href="#how" variant="inverse" size="lg" data-track="see_how" data-track-location="hero">
                {t.common.seeHow}
              </ButtonLink>
            </div>

            <ul
              className="anim-fade-up mt-8 grid gap-2 border-t border-white/20 pt-5 text-[13px] text-white/75 sm:grid-flow-col sm:auto-cols-max sm:gap-x-7 sm:text-sm"
              style={{ animationDelay: "300ms" }}
            >
              {h.micro.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-signal" strokeWidth={2.5} aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FactsBand t={t} />
      <BoardBand t={t} />
    </>
  );
}

/**
 * The photograph, and the wash that makes the words on it readable.
 *
 * Plain `img` rather than `next/image`: the file is served by the API from an uploads folder an admin writes
 * to at runtime, so there is no build-time knowledge of it to optimise against.
 */
function HeroPhoto({ image, alt }: { image: string | null; alt: string }) {
  return (
    <div aria-hidden={alt === "" ? true : undefined} className="pointer-events-none absolute inset-0 -z-10">
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt={alt} className="size-full object-cover" />
      ) : (
        <div className="bg-grid size-full bg-[#15120e]" />
      )}
      {/*
        Ink where the words are, and almost none where they are not. The first attempt washed the whole frame
        and a bright photograph came out as mud - the picture was loaded, paid for and invisible. It is heavy
        down the left, where the headline needs a surface, and gone by two thirds across, so what an admin
        chose is still a photograph. The bottom fade only exists to meet the facts band without a seam.
      */}
      {/* An even veil first, so a pale photograph cannot leave the menu and the links floating on white */}
      <div className="absolute inset-0 bg-[rgba(18,16,13,0.24)]" />
      {/* Then the wash under the words themselves, gone by three quarters across */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(100deg,"
            + "rgba(18,16,13,var(--hero-shade-1,0.9)) 0%,"
            + "rgba(18,16,13,var(--hero-shade-2,0.74)) 40%,"
            + "rgba(18,16,13,var(--hero-shade-3,0.18)) 72%,"
            + "transparent 100%)",
        }}
      />
      {/* And a band for the header, which runs the full width whatever the picture does out on the right */}
      <div className="absolute inset-x-0 top-0 h-32 bg-[linear-gradient(to_bottom,rgba(18,16,13,0.55),transparent)]" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(to_top,rgba(18,16,13,0.5),transparent)]" />
    </div>
  );
}

/** Product facts only (no invented metrics), read as a strip of the sheet rather than a row of cards. */
function FactsBand({ t }: { t: Dictionary }) {
  const h = t.hero;
  const label = h.factsLabel.trim();

  return (
    <div className="container-x pt-10">
      {/* Shown, not hidden away for screen readers alone. A box in the panel that changes nothing an editor
          can see is a box they stop trusting: they type a heading, look at the page, and find their work
          nowhere. Left empty it draws nothing at all, which is the honest other half of the same bargain. */}
      {label !== "" && (
        <h2 className="data mb-4 text-[11px] font-medium tracking-[0.16em] text-muted uppercase">{label}</h2>
      )}
      <dl data-reveal className="grid grid-cols-2 border-t border-border-strong sm:grid-cols-3 lg:grid-cols-5">
        {h.facts.map((f, i) => (
          <div
            key={f.label}
            className={cx(
              "fact flex flex-col-reverse justify-end gap-2 border-b border-border py-6 pr-5 lg:border-b-0",
              i > 0 && "sm:border-l sm:border-border sm:pl-5",
              i === h.facts.length - 1 && "col-span-2 lg:col-span-1",
            )}
            style={delay(150 + i * 90)}
          >
            <dt className="text-[12px] leading-snug tracking-[0.03em] text-pretty text-muted uppercase">{f.label}</dt>
            <dd className="text-[1.15rem] leading-tight font-semibold tracking-[-0.02em] tabular-nums text-balance sm:text-[1.3rem]">
              {f.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** The board, at the width it deserves: the product itself, no longer competing with the headline. */
function BoardBand({ t }: { t: Dictionary }) {
  const v = t.hero.visual;
  const cardT = { cities: t.cities, trucks: t.trucks, common: t.common, newBadge: v.newBadge };

  return (
    <section id="board" className="container-x scroll-mt-24 py-12 sm:py-16">
      <div
        data-reveal
        className="border border-border-strong bg-surface"
        role="img"
        aria-label={`${v.boardTitle}: ${t.cities.yerevan} → ${t.cities.moscow}`}
      >
        <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
          <p className="data flex items-center gap-2.5 text-[11px] font-medium tracking-[0.16em] uppercase">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping bg-signal opacity-70" />
              <span className="relative inline-flex size-2 bg-signal" />
            </span>
            {v.boardTitle}
          </p>
          <div className="data flex text-[11px] font-medium tracking-[0.1em] uppercase">
            <span className="border border-border-strong bg-foreground px-2.5 py-1 text-background">{v.tabLoads}</span>
            <span className="border border-l-0 border-border px-2.5 py-1 text-muted">{v.tabTrucks}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
          <span className="data inline-flex items-center gap-1.5 border border-border-strong px-2 py-1 text-[11px] font-medium tracking-[0.08em] uppercase">
            <SlidersHorizontal className="size-3" aria-hidden /> {v.filter}
          </span>
          <span className="data inline-flex items-center gap-1.5 border border-border px-2 py-1 text-[11px] font-medium tracking-[0.08em] text-muted uppercase">
            <ArrowDownUp className="size-3" aria-hidden /> {v.sort}
          </span>
        </div>

        <div className="grid gap-2 p-3 sm:grid-cols-2 sm:p-4 xl:grid-cols-4">
          {heroLoads.slice(0, 4).map((load, i) => (
            <LoadCard
              key={i}
              load={load}
              t={cardT}
              highlight={i === 0}
              className="anim-slide-card"
              style={{ animationDelay: `${200 + i * 120}ms` }}
            />
          ))}
        </div>
      </div>

      <p className="data mt-3 text-[11px] tracking-[0.14em] text-muted uppercase">
        {t.cities.yerevan} → {t.cities.moscow}
      </p>
    </section>
  );
}
