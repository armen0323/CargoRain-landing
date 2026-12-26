import type { ReactNode } from "react";
import { Footer } from "@/components/sections/Closing";
import { Header } from "@/components/Header";
import { RevealObserver } from "@/components/RevealObserver";
import type { Locale } from "@/i18n/config";
import { solutionMenuOf } from "@/lib/solutions";
import type { Dictionary } from "@/i18n/get-dictionary";

/**
 * The frame every page that is not the home page sits in: the same header and footer, and nothing else.
 *
 * The floating contact widget is deliberately left out. On /contact it would offer a second way to do the
 * thing the page is already asking for, and two asks in one screen weaken each other.
 */
export function PageShell({ t, lang, sections, children }: { t: Dictionary; lang: Locale; sections: string[]; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only z-[60] rounded-sm bg-brand px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        {t.common.skip}
      </a>
      <Header
        lang={lang}
        nav={t.nav}
        common={t.common}
        announce={t.announce}
        solutionsLabel={t.solutions.navLabel}
        solutions={solutionMenuOf(t).map(({ key, label, items }) => ({
          key,
          label,
          items: items.map(({ slug, title, icon, badge }) => ({ slug, title, icon, badge })),
        }))}
        sections={sections}
      />
      <main id="main" className="pt-24 sm:pt-28">{children}</main>
      <Footer t={t} lang={lang} />
      <RevealObserver />
    </>
  );
}

/** A page's opening block: the heading and, when there is one, the line under it. */
export function PageHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  // Hung off the same left margin as every section heading on the home page: one sheet, one edge.
  return (
    <div data-reveal className="max-w-3xl">
      <h1 className="text-[2rem] leading-[1.07] font-semibold tracking-[-0.03em] text-balance sm:text-[2.5rem] lg:text-[3rem]">{title}</h1>
      {subtitle && <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-pretty text-muted sm:text-base">{subtitle}</p>}
    </div>
  );
}

/**
 * A long piece of text an admin wrote in one box, with its blank lines kept.
 *
 * `whitespace-pre-line` rather than any kind of markup: the panel gives a plain textarea, so what an admin
 * typed is what the page shows, and nothing a lawyer pasted can turn into HTML here.
 */
export function LongText({ children }: { children: string }) {
  return <div className="whitespace-pre-line text-base leading-relaxed text-pretty">{children}</div>;
}
