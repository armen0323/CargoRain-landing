import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Analytics } from "@/components/Analytics";
import { AttributionLinks } from "@/components/AttributionLinks";
import { FloatingActions } from "@/components/FloatingActions";
import { Header } from "@/components/Header";
import { RevealObserver } from "@/components/RevealObserver";
import { EarlyAccess, Faq, Footer } from "@/components/sections/Closing";
import { Features } from "@/components/sections/Features";
import { Hero } from "@/components/sections/Hero";
import { HeroAnimation } from "@/components/sections/HeroAnimation";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Problem } from "@/components/sections/Problem";
import { Solution } from "@/components/sections/Solution";
import { Platforms } from "@/components/sections/Platforms";
import { Pricing } from "@/components/sections/Pricing";
import { ProductFilm } from "@/components/sections/ProductFilm";
import { Trust } from "@/components/sections/Trust";
import { hasLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { siteConfig } from "@/lib/config";
import { getSiteContent, type FeatureCard } from "@/lib/siteContent";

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
      <a href="#main" className="sr-only z-[60] rounded-full bg-brand px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        {t.common.skip}
      </a>
      <Header lang={lang} nav={t.nav} common={t.common} />
      <main id="main">
        {sections.map((key) => (
          <Section key={key} name={key} t={t} lang={lang} extraFeatures={extraFeatures} />
        ))}
      </main>
      <Footer t={t} lang={lang} />
      <FloatingActions contact={t.contact} getDocket={t.common.getDocket} lang={lang} />
      <AttributionLinks />
      <RevealObserver />
      <Analytics t={t.consent} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}

/**
 * One section of the page, picked by the key the API gave. The order and which of them appear are an admin's
 * choice; a key this release has no component for is skipped rather than breaking the page, so the panel and
 * the site can be deployed in either order.
 */
function Section({ name, t, lang, extraFeatures }: {
  name: string;
  t: Dictionary;
  lang: Locale;
  extraFeatures: FeatureCard[];
}): ReactNode {
  switch (name) {
    case "hero":
      return (
        <>
          <Hero t={t} lang={lang} />
          <HeroAnimation t={t} />
        </>
      );
    case "problem":
      return <Problem t={t} />;
    case "solution":
      return <Solution t={t} />;
    case "features":
      return <Features t={t} extra={extraFeatures} />;
    case "film":
      return <ProductFilm t={t} />;
    case "how":
      return <HowItWorks t={t} />;
    case "platforms":
      return <Platforms t={t} />;
    case "trust":
      return <Trust t={t} />;
    case "pricing":
      return <Pricing t={t} lang={lang} />;
    case "faq":
      return <Faq t={t} />;
    case "early":
      return <EarlyAccess t={t} lang={lang} />;
    default:
      return null;
  }
}
