import { Fragment, type ReactNode } from "react";
import { AttributionLinks } from "@/components/AttributionLinks";
import { FloatingActions } from "@/components/FloatingActions";
import { Header } from "@/components/Header";
import { MotionLevel } from "@/components/MotionLevel";
import { RevealObserver } from "@/components/RevealObserver";
import { EarlyAccess, Faq, Footer } from "@/components/sections/Closing";
import { Calculator } from "@/components/sections/Calculator";
import { Features } from "@/components/sections/Features";
import { Hero } from "@/components/sections/Hero";
import { HeroAnimation } from "@/components/sections/HeroAnimation";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Problem } from "@/components/sections/Problem";
import { Logos, Numbers, Voices } from "@/components/sections/Proof";
import { Solution } from "@/components/sections/Solution";
import { Platforms } from "@/components/sections/Platforms";
import { Pricing } from "@/components/sections/Pricing";
import { ProductFilm } from "@/components/sections/ProductFilm";
import { Trust } from "@/components/sections/Trust";
import type { Locale } from "@/i18n/config";
import { appearanceCss } from "@/lib/appearance";
import { SiteAppearance } from "@/components/SiteAppearance";
import { solutionsOf } from "@/lib/solutions";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { FeatureCard } from "@/lib/landingMerge";

/**
 * The page itself: the header, the sections an admin arranged, and the footer.
 *
 * It is a plain component with no data fetching of its own, so the same code renders the live site on the
 * server and the editor's preview in the browser. That is the point of it being here rather than in page.tsx:
 * a preview built from a second implementation would drift, and an editor would be shown a lie.
 */
export function SiteBody({ t, lang, sections, extraFeatures }: {
  t: Dictionary;
  lang: Locale;
  sections: string[];
  extraFeatures: FeatureCard[];
}) {
  return (
    <>
      {/* The look an admin chose, as properties the whole stylesheet already reads. In the markup rather
          than set from a script: the page is never painted in one shape and re-cut in another while
          somebody is looking at it, and the preview follows an edit because this renders with the body. */}
      <style>{`:root{${appearanceCss(t.appearance)}}`}</style>
      <a href="#main" className="sr-only z-[60] rounded-full bg-brand px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        {t.common.skip}
      </a>
      <Header
        lang={lang}
        nav={t.nav}
        common={t.common}
        announce={t.announce}
        solutionsLabel={t.solutions.navLabel}
        solutions={solutionsOf(t).map(({ slug, title, icon }) => ({ slug, title, icon }))}
        sections={sections}
        // The header lies over whatever the page opens with. When that is the hero it is a photograph, and
        // the header has to be lit for it; an admin who drags another section to the top turns this off by
        // doing so, with nothing else to remember.
        onPhoto={sections[0] === "hero"}
      />
      <main id="main">
        {sections.map((key) => (
          <Fragment key={key}>
            {/* A marker the panel can aim at, so choosing a section in the editor scrolls the preview to it.
                A marker rather than an id on the section itself: the sections are a dozen separate
                components, and a zero-height sibling costs them nothing and cannot disturb their layout. */}
            <span data-section={key} aria-hidden className="block h-0 scroll-mt-24" />
            <Section name={key} t={t} lang={lang} extraFeatures={extraFeatures} />
          </Fragment>
        ))}
      </main>
      <Footer t={t} lang={lang} />
      <FloatingActions contact={t.contact} getDocket={t.common.getDocket} lang={lang} />
      <AttributionLinks />
      <RevealObserver />
      <MotionLevel level={t.motion} />
      <SiteAppearance appearance={t.appearance} />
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
          {/* The scrolling story below the hero is the page's heaviest piece of motion, so anything short of
              "full" simply leaves it out rather than playing it more quietly. */}
          {t.motion === "full" && <HeroAnimation t={t} />}
        </>
      );
    case "logos":
      return <Logos t={t} />;
    case "problem":
      return <Problem t={t} />;
    case "solution":
      return <Solution t={t} />;
    case "features":
      return <Features t={t} lang={lang} extra={extraFeatures} />;
    case "film":
      return <ProductFilm t={t} />;
    case "how":
      return <HowItWorks t={t} />;
    case "numbers":
      return <Numbers t={t} />;
    case "voices":
      return <Voices t={t} />;
    case "platforms":
      return <Platforms t={t} />;
    case "trust":
      return <Trust t={t} />;
    case "calculator":
      return <Calculator t={t} lang={lang} />;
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
