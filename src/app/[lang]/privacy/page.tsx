import { notFound } from "next/navigation";
import { LongText, PageShell } from "@/components/PageShell";
import { hasLocale } from "@/i18n/config";
import { pageMetadata } from "@/lib/pageMeta";
import { getSiteContent } from "@/lib/siteContent";

/** A legal page: one heading, one date, one long piece of text an admin pasted in. */

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { t } = await getSiteContent(lang);
  return pageMetadata({ lang, path: "/privacy", title: t.privacy.title });
}

export default async function LegalPage({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { t, sections } = await getSiteContent(lang);
  const doc = t.privacy;

  return (
    <PageShell t={t} lang={lang} sections={sections}>
      <section className="py-14 sm:py-20">
        <div className="container-x">
          <div data-reveal className="mx-auto max-w-2xl">
            <h1 className="text-3xl leading-[1.1] font-bold tracking-tight text-balance sm:text-4xl">{doc.title}</h1>
            {doc.updated && <p className="mt-3 text-sm text-muted">{doc.updated}</p>}
            <div className="mt-8">
              <LongText>{doc.body}</LongText>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
