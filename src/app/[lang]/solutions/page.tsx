import { notFound } from "next/navigation";
import { PageHeading, PageShell } from "@/components/PageShell";
import { SolutionIndex } from "@/components/SolutionIndex";
import { hasLocale } from "@/i18n/config";
import { pageMetadata } from "@/lib/pageMeta";
import { getSiteContent } from "@/lib/siteContent";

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
  const { t, sections, extraFeatures } = await getSiteContent(lang);

  return (
    <PageShell t={t} lang={lang} sections={sections}>
      <section className="py-10 sm:py-14">
        <div className="container-x">
          <PageHeading title={t.solutions.title} subtitle={t.solutions.subtitle} />

          {/* The families, and the door into each solution: the same index the home page used to carry */}
          <div className="mt-12">
            <SolutionIndex t={t} lang={lang} extra={extraFeatures} />
          </div>

        </div>
      </section>
    </PageShell>
  );
}
