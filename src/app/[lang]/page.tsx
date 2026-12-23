import { notFound } from "next/navigation";
import { Analytics } from "@/components/Analytics";
import { LiveEdits } from "@/components/LiveEdits";
import { SiteBody } from "@/components/SiteBody";
import { hasLocale } from "@/i18n/config";
import { siteConfig } from "@/lib/config";
import { getSiteContent } from "@/lib/siteContent";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { t, sections, extraFeatures } = await getSiteContent(lang);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", name: siteConfig.name, url: siteConfig.siteUrl, logo: `${siteConfig.siteUrl}/brand-mark.png` },
      {
        "@type": "SoftwareApplication",
        name: siteConfig.name,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description: t.meta.description,
        inLanguage: ["hy", "ru", "en"],
      },
      {
        "@type": "FAQPage",
        mainEntity: t.faq.items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
      },
    ],
  };

  return (
    <>
      {/* Ordinary visits render the body below on the server and LiveEdits never does anything. In the admin
          panel's preview pane it takes over, rebuilding the page from words that have not been saved. */}
      <LiveEdits lang={lang}>
        <SiteBody t={t} lang={lang} sections={sections} extraFeatures={extraFeatures} />
      </LiveEdits>
      <Analytics t={t.consent} lang={lang} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
