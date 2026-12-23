import { ArrowRight, Check, Quote } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LongText, PageShell } from "@/components/PageShell";
import { SolutionIcon } from "@/components/SolutionIcon";
import { hasLocale, locales } from "@/i18n/config";
import { pageMetadata } from "@/lib/pageMeta";
import { getSiteContent } from "@/lib/siteContent";
import { isSolutionSlug, SOLUTION_SLUGS, solutionOf, solutionsOf } from "@/lib/solutions";

export function generateStaticParams() {
  return locales.flatMap((lang) => SOLUTION_SLUGS.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/solutions/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang) || !isSolutionSlug(slug)) return {};
  const { t } = await getSiteContent(lang);
  const solution = solutionOf(t, slug);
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
  if (!hasLocale(lang) || !isSolutionSlug(slug)) notFound();

  const { t } = await getSiteContent(lang);
  const s = t.solutions;
  const solution = solutionOf(t, slug);
  if (!solution.title) notFound();

  const others = solutionsOf(t).filter((item) => item.slug !== slug).slice(0, 3);

  return (
    <PageShell t={t} lang={lang}>
      <article>
        <header className="pb-12 sm:pb-16">
          <div className="container-x">
            <div className="mx-auto max-w-3xl">
              <Link href={`/${lang}/solutions`} className="text-sm font-semibold text-brand hover:text-accent-strong">
                {s.navLabel}
              </Link>
              {solution.badge && (
                <span className="ml-3 inline-flex rounded-full bg-brand/10 px-2.5 py-1 text-xs font-semibold text-brand">{solution.badge}</span>
              )}
              {solution.icon && (
                <span className="mt-6 grid size-14 place-items-center rounded-2xl bg-brand/10 text-brand">
                  <SolutionIcon name={solution.icon} className="size-7" />
                </span>
              )}
              <h1 className="mt-4 text-3xl leading-[1.1] font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">{solution.title}</h1>
              <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{solution.body}</p>
            </div>

            {solution.image && (
              /* eslint-disable-next-line @next/next/no-img-element -- uploaded in the panel, served from the API host */
              <img src={solution.image} alt="" loading="lazy" className="mx-auto mt-10 aspect-[16/9] w-full max-w-4xl rounded-2xl object-cover shadow-lift" />
            )}
          </div>
        </header>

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
                  <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
                    <Check className="size-3" strokeWidth={3} aria-hidden />
                  </span>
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
              <figure className="mx-auto max-w-3xl rounded-2xl border border-border bg-surface p-7 shadow-soft sm:p-9">
                <Quote className="size-7 text-brand/40" aria-hidden />
                <blockquote className="mt-4 text-lg leading-relaxed text-pretty">{solution.quote}</blockquote>
                {solution.quoteBy && <figcaption className="mt-5 text-sm font-semibold text-muted">{solution.quoteBy}</figcaption>}
              </figure>
            </div>
          </section>
        )}

        <section className="py-14 sm:py-20">
          <div className="container-x">
            <div className="mx-auto max-w-3xl text-center">
              <Link
                href={`/${lang}/contact`}
                className="inline-flex h-12 items-center justify-center rounded-full bg-brand px-7 text-base font-semibold text-white shadow-glow transition-all hover:bg-[color-mix(in_oklab,var(--brand)_88%,black)]"
              >
                {s.cta}
              </Link>
            </div>

            {/* No page on this site is an orphan: every solution points at three others */}
            {others.length > 0 && (
              <div className="mx-auto mt-16 max-w-5xl">
                <h2 className="text-center text-sm font-semibold tracking-wider text-muted uppercase">{s.more}</h2>
                <ul className="mt-6 grid gap-4 sm:grid-cols-3">
                  {others.map((other) => (
                    <li key={other.slug}>
                      <Link
                        href={`/${lang}/solutions/${other.slug}`}
                        className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-5 transition-all hover:-translate-y-1 hover:border-accent hover:shadow-lift"
                      >
                        <span className="font-semibold text-balance">{other.title}</span>
                        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                          {t.common.learnMore}
                          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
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
  return (
    <section className={tone === "problem" ? "bg-surface-2 py-12 sm:py-16" : "py-12 sm:py-16"}>
      <div className="container-x">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-xl font-bold tracking-tight sm:text-2xl">{title}</h2>
          <div className="mt-5 text-muted">{children}</div>
        </div>
      </div>
    </section>
  );
}
