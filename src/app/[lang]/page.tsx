import { notFound } from "next/navigation";
import { Analytics } from "@/components/Analytics";
import { FloatingActions } from "@/components/FloatingActions";
import { Header } from "@/components/Header";
import { RevealObserver } from "@/components/RevealObserver";
import { Audience } from "@/components/sections/Audience";
import { EarlyAccess, Faq, Footer } from "@/components/sections/Closing";
import { Coverage } from "@/components/sections/Coverage";
import { Features } from "@/components/sections/Features";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Problem } from "@/components/sections/Problem";
import { Platforms } from "@/components/sections/Platforms";
import { ProductFilm } from "@/components/sections/ProductFilm";
import { Trust } from "@/components/sections/Trust";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { siteConfig } from "@/lib/config";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", name: siteConfig.name, url: siteConfig.siteUrl, logo: `${siteConfig.siteUrl}/brand-mark.png` },
      {
        "@type": "SoftwareApplication",
        name: siteConfig.name,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web, iOS, Android",
        description: t.meta.description,
        inLanguage: ["hy", "ru", "en"],
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD", description: t.hero.badge },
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
        <Hero t={t} />
        <Problem t={t} />
        <Audience t={t} />
        <HowItWorks t={t} />
        <ProductFilm t={t} />
        <Features t={t} />
        <Coverage t={t} />
        <Trust t={t} />
        <Platforms t={t} />
        <EarlyAccess t={t} />
        <Faq t={t} />
      </main>
      <Footer t={t} lang={lang} />
      <FloatingActions contact={t.contact} startFree={t.common.startFree} />
      <RevealObserver />
      <Analytics t={t.consent} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
