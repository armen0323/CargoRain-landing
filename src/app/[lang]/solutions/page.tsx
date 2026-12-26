import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeading, PageShell } from "@/components/PageShell";
import { SolutionIcon } from "@/components/SolutionIcon";
import { hasLocale } from "@/i18n/config";
import { pageMetadata } from "@/lib/pageMeta";
import { getSiteContent } from "@/lib/siteContent";
import { solutionsOf } from "@/lib/solutions";

export async function generateMetadata({ params }: PageProps<"/[lang]/solutions">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { t } = await getSiteContent(lang);
  const s = t.solutions;
  return pageMetadata({ lang, path: "/solutions", title: s.metaTitle || s.title, description: s.metaDescription || s.subtitle });
}

/** The way into every solution, and the page the header's menu falls back to. */
export default async function SolutionsPage({ params }: PageProps<"/[lang]/solutions">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { t, sections } = await getSiteContent(lang);
  const solutions = solutionsOf(t);

  return (
    <PageShell t={t} lang={lang} sections={sections}>
      <section className="py-10 sm:py-14">
        <div className="container-x">
          <PageHeading title={t.solutions.title} subtitle={t.solutions.subtitle} />

          {/* An index, not a wall of cards: solutions are compared line by line, the way a tariff sheet is read. */}
          <ul className="mt-12 border-t border-border-strong">
            {solutions.map((solution, i) => (
              <li key={solution.slug}>
                <Link
                  href={`/${lang}/solutions/${solution.slug}`}
                  className="group grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-4 gap-y-2 border-b border-border py-5 transition-colors hover:bg-surface sm:grid-cols-[3rem_auto_minmax(0,1fr)_auto] sm:items-center sm:gap-x-5"
                >
                  <span className="data hidden text-[12px] tracking-[0.16em] text-signal sm:inline" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {/* The icon is an admin's choice; where none is set the slot stays empty rather than
                      repeating the number that is already in the left column. */}
                  <span className="grid size-10 shrink-0 place-items-center border border-border-strong text-foreground transition-colors group-hover:bg-foreground group-hover:text-background">
                    {solution.icon && <SolutionIcon name={solution.icon} className="size-5" />}
                  </span>
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="text-base font-semibold tracking-[-0.015em]">{solution.title}</span>
                      {solution.badge && (
                        <span className="data border border-border px-2 py-0.5 text-[11px] font-medium tracking-[0.1em] text-muted uppercase">{solution.badge}</span>
                      )}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted">{solution.body}</span>
                  </span>
                  <span className="data col-start-2 inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.12em] uppercase sm:col-start-auto">
                    {t.common.learnMore}
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

        </div>
      </section>
    </PageShell>
  );
}
