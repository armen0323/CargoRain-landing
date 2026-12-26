import { ArrowRight, Check, Quote } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LongText, PageShell } from "@/components/PageShell";
import { SolutionIcon } from "@/components/SolutionIcon";
import { hasLocale, locales } from "@/i18n/config";
import { pageMetadata } from "@/lib/pageMeta";
import { FeatureDemo, hasFeatureDemo } from "@/components/sections/FeatureDemo";
import { getSiteContent } from "@/lib/siteContent";
import { SOLUTION_SLUGS, solutionOf, solutionsOf } from "@/lib/solutions";

/**
 * The eleven the site ships with are built ahead of time; a solution added in the panel is rendered the
 * first time somebody asks for it, which is what `dynamicParams` does by default. Listing it here would
 * mean a deploy for every card, which is the thing the panel exists to avoid.
 */
export function generateStaticParams() {
  return locales.flatMap((lang) => SOLUTION_SLUGS.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/solutions/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const { t } = await getSiteContent(lang);
  const solution = solutionOf(t, slug);
  if (!solution.title) return {};
  return pageMetadata({
    lang,
    path: `/solutions/${slug}`,
    title: solution.pageTitle || solution.title,
    description: solution.pageDescription || solution.body,
  });
}

/**
 * One solution, told as a story rather than listed as a feature.
 *
 * The page stands up on the card's own title, body and photo alone, so it is never blank: everything past
 * that - the day without it, how it works, what you get, what changes, a customer on it - appears only once
 * somebody has written it in the panel, and is left out otherwise. A heading with nothing under it is worse
 * than a shorter page.
 */
export default async function SolutionPage({ params }: PageProps<"/[lang]/solutions/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();

  const { t, sections } = await getSiteContent(lang);
  const s = t.solutions;
  const solution = solutionOf(t, slug);
  if (!solution.title) notFound();

  const others = solutionsOf(t).filter((item) => item.slug !== slug).slice(0, 3);

  return (
    <PageShell t={t} lang={lang} sections={sections}>
      <article>
        <header className="pb-10 sm:pb-14">
          <div className="container-x">
            <div className="flex flex-wrap items-center gap-3">
              <Link href={`/${lang}/solutions`} className="data text-[11px] font-medium tracking-[0.16em] text-muted uppercase hover:text-foreground">
                ← {s.navLabel}
              </Link>
              {solution.badge && (
                <span className="data border border-border px-2 py-0.5 text-[11px] font-medium tracking-[0.1em] text-muted uppercase">{solution.badge}</span>
              )}
            </div>
            <div className="mt-6 flex items-start gap-5">
              {solution.icon && (
                <span className="hidden size-12 shrink-0 place-items-center border border-border-strong text-foreground sm:grid">
                  <SolutionIcon name={solution.icon} className="size-6" />
                </span>
              )}
              <div className="max-w-3xl">
                <h1 className="text-[2rem] leading-[1.07] font-semibold tracking-[-0.03em] text-balance sm:text-[2.5rem] lg:text-[3rem]">{solution.title}</h1>
                <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-pretty text-muted sm:text-base">{solution.body}</p>
              </div>
            </div>

            {solution.image && (
              /* eslint-disable-next-line @next/next/no-img-element -- uploaded in the panel, served from the API host */
              <img src={solution.image} alt="" loading="lazy" className="mt-10 aspect-[16/9] w-full border border-border object-cover" />
            )}
          </div>
        </header>

        {/* The thing itself, before the words about it: the same demo the home page shows for this feature */}
        {hasFeatureDemo(slug) && (
          <div className="container-x">
            <div className="card p-6 sm:p-8">
              <FeatureDemo slug={slug} t={t} />
            </div>
          </div>
        )}

        {solution.problem && (
          <Block title={s.problemTitle} tone="problem">
            <LongText>{solution.problem}</LongText>
          </Block>
        )}

        {solution.how && (
          <Block title={s.howTitle}>
            <LongText>{solution.how}</LongText>
          </Block>
        )}

        {solution.points.length > 0 && (
          <Block title={s.pointsTitle}>
            <ul className="flex flex-col gap-3">
              {solution.points.map((point) => (
                <li key={point} className="flex gap-3 text-base leading-relaxed">
                  <Check className="mt-1 size-4 shrink-0 text-signal" strokeWidth={2.5} aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
          </Block>
        )}

        {solution.outcome && (
          <Block title={s.outcomeTitle}>
            <LongText>{solution.outcome}</LongText>
          </Block>
        )}

        {solution.quote && (
          <section className="py-10">
            <div className="container-x">
              <figure className="max-w-3xl border-l-2 border-signal pl-6">
                <Quote className="size-6 text-signal" aria-hidden />
                <blockquote className="mt-4 text-lg leading-relaxed text-pretty">{solution.quote}</blockquote>
                {solution.quoteBy && <figcaption className="data mt-5 text-[11px] font-medium tracking-[0.14em] text-muted uppercase">{solution.quoteBy}</figcaption>}
              </figure>
            </div>
          </section>
        )}

        <section className="py-14 sm:py-20">
          <div className="container-x">
            <div className="max-w-3xl border-t border-border-strong pt-8">
              <Link
                href={`/${lang}/contact`}
                className="inline-flex h-12 items-center justify-center rounded-sm bg-foreground px-7 text-[15px] font-semibold text-background transition-colors hover:bg-brand"
              >
                {s.cta}
              </Link>
            </div>

            {/* No page on this site is an orphan: every solution points at three others */}
            {others.length > 0 && (
              <div className="mt-16">
                <h2 className="data text-[11px] font-medium tracking-[0.18em] text-muted uppercase">{s.more}</h2>
                <ul className="mt-4 border-t border-border-strong">
                  {others.map((other) => (
                    <li key={other.slug}>
                      <Link
                        href={`/${lang}/solutions/${other.slug}`}
                        className="group flex items-center justify-between gap-4 border-b border-border py-4 transition-colors hover:bg-surface"
                      >
                        <span className="font-semibold text-balance">{other.title}</span>
                        <span className="data inline-flex shrink-0 items-center gap-1.5 text-[11px] font-medium tracking-[0.12em] uppercase">
                          {t.common.learnMore}
                          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      </article>
    </PageShell>
  );
}

/** One titled block of the story. `problem` tints it, so the day without the product reads as the sore one. */
function Block({ title, tone, children }: { title: string; tone?: "problem"; children: React.ReactNode }) {
  // The story runs down one margin, each step opened by a rule and its own number, so a long solution page
  // still reads as a sequence rather than as a stack of unrelated headings.
  return (
    <section className={tone === "problem" ? "bg-surface-2 py-10 sm:py-14" : "py-10 sm:py-14"}>
      <div className="container-x">
        <div className="max-w-3xl border-t border-border pt-6">
          <div className="flex items-baseline gap-3">
            <span className="sheet-num text-[11px] font-medium tracking-[0.18em]" aria-hidden />
            <h2 className="data text-[11px] font-medium tracking-[0.18em] text-muted uppercase">{title}</h2>
          </div>
          <div className="mt-5 text-[15px] leading-relaxed text-foreground sm:text-base">{children}</div>
        </div>
      </div>
    </section>
  );
}
