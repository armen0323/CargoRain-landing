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
  const { t } = await getSiteContent(lang);
  const solutions = solutionsOf(t);

  return (
    <PageShell t={t} lang={lang}>
      <section className="py-14 sm:py-20">
        <div className="container-x">
          <PageHeading title={t.solutions.title} subtitle={t.solutions.subtitle} />

          <ul className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((solution) => (
              <li key={solution.slug}>
                <Link
                  href={`/${lang}/solutions/${solution.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 shadow-soft transition-all hover:-translate-y-1 hover:border-accent hover:shadow-lift"
                >
                  {solution.icon && (
                    <span className="mb-4 grid size-11 place-items-center rounded-xl bg-brand/10 text-brand">
                      <SolutionIcon name={solution.icon} className="size-5" />
                    </span>
                  )}
                  {solution.badge && (
                    <span className="mb-3 inline-flex w-fit rounded-full bg-brand/10 px-2.5 py-1 text-xs font-semibold text-brand">{solution.badge}</span>
                  )}
                  <h2 className="text-lg font-bold tracking-tight text-balance">{solution.title}</h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{solution.body}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                    {t.common.learnMore}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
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
