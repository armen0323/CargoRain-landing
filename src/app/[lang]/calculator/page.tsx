import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { Calculator } from "@/components/sections/Calculator";
import { hasLocale } from "@/i18n/config";
import { pageMetadata } from "@/lib/pageMeta";
import { getSiteContent } from "@/lib/siteContent";

export async function generateMetadata({ params }: PageProps<"/[lang]/calculator">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { t } = await getSiteContent(lang);
  return pageMetadata({ lang, path: "/calculator", title: t.calculator.title, description: t.calculator.subtitle });
}

/**
 * The calculator on a page of its own, so it can be linked to from an ad or a post without sending someone
 * to the home page to scroll for it. Same block, same admin fields, no second copy of the sums.
 */
export default async function CalculatorPage({ params }: PageProps<"/[lang]/calculator">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { t, sections } = await getSiteContent(lang);

  return (
    <PageShell t={t} lang={lang} sections={sections}>
      <Calculator t={t} lang={lang} />
    </PageShell>
  );
}
