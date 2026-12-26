import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { hasLocale } from "@/i18n/config";
import { pageMetadata } from "@/lib/pageMeta";
import { getSiteContent } from "@/lib/siteContent";

/** Where the form lands. Thin on purpose: it exists so a submission is a page view something can count. */

export async function generateMetadata({ params }: PageProps<"/[lang]/thank-you">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { t } = await getSiteContent(lang);
  // Reachable only by filling the form, so it is kept out of search results
  return pageMetadata({ lang, path: "/thank-you", title: t.thanks.title, noindex: true });
}

export default async function ThankYouPage({ params }: PageProps<"/[lang]/thank-you">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { t, sections } = await getSiteContent(lang);

  return (
    <PageShell t={t} lang={lang} sections={sections}>
      <section className="py-20 sm:py-28">
        <div className="container-x">
          <div data-reveal className="mx-auto max-w-xl text-center">
            <span className="mx-auto grid size-16 place-items-center rounded-full bg-brand/10 text-brand">
              <CheckCircle2 className="size-9" strokeWidth={1.5} aria-hidden />
            </span>
            <h1 className="mt-7 text-3xl leading-[1.1] font-bold tracking-tight text-balance sm:text-4xl">{t.thanks.title}</h1>
            <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{t.thanks.body}</p>
            <Link
              href={`/${lang}`}
              className="mt-9 inline-flex h-12 items-center justify-center rounded-full bg-brand px-6 text-base font-semibold text-white shadow-glow transition-all hover:bg-[color-mix(in_oklab,var(--brand)_88%,black)]"
            >
              {t.thanks.back}
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
