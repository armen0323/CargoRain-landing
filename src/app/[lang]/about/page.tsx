import { notFound } from "next/navigation";
import { LongText, PageHeading, PageShell } from "@/components/PageShell";
import { hasLocale } from "@/i18n/config";
import { pageMetadata } from "@/lib/pageMeta";
import { getSiteContent } from "@/lib/siteContent";


export async function generateMetadata({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { t } = await getSiteContent(lang);
  const a = t.about;
  return pageMetadata({ lang, path: "/about", title: a.metaTitle || a.title, description: a.metaDescription || a.subtitle });
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { t, sections } = await getSiteContent(lang);
  const a = t.about;

  return (
    <PageShell t={t} lang={lang} sections={sections}>
      <section className="py-14 sm:py-20">
        <div className="container-x">
          <PageHeading title={a.title} subtitle={a.subtitle || undefined} />

          {a.image && (
            /* eslint-disable-next-line @next/next/no-img-element -- uploaded in the panel, served from the API host */
            <img src={a.image} alt="" loading="lazy" data-reveal className="mx-auto mt-12 aspect-[16/9] w-full max-w-4xl rounded-2xl object-cover shadow-lift" />
          )}

          {a.body && (
            <div data-reveal className="mx-auto mt-12 max-w-2xl">
              <LongText>{a.body}</LongText>
            </div>
          )}

          {a.team.length > 0 && (
            <div className="mx-auto mt-16 max-w-4xl">
              <h2 data-reveal className="text-center text-2xl font-bold tracking-tight">{a.teamTitle}</h2>
              <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {a.team.map((person) => (
                  <li key={person.slug ?? person.name} data-reveal className="rounded-2xl border border-border bg-surface p-6 text-center shadow-soft">
                    {person.image && (
                      /* eslint-disable-next-line @next/next/no-img-element -- uploaded in the panel, as above */
                      <img src={person.image} alt="" loading="lazy" className="mx-auto size-20 rounded-full object-cover" />
                    )}
                    <p className="mt-4 font-semibold">{person.name}</p>
                    <p className="mt-1 text-sm text-muted">{person.role}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {a.legalBody && (
            <div data-reveal className="mx-auto mt-16 max-w-2xl rounded-2xl border border-border bg-surface-2 p-6 sm:p-8">
              <h2 className="text-lg font-semibold">{a.legalTitle}</h2>
              <div className="mt-4 text-sm text-muted">
                <LongText>{a.legalBody}</LongText>
              </div>
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
