import type { ReactNode } from "react";
import { Footer } from "@/components/sections/Closing";
import { Header } from "@/components/Header";
import { RevealObserver } from "@/components/RevealObserver";
import type { Locale } from "@/i18n/config";
import { solutionsOf } from "@/lib/solutions";
import type { Dictionary } from "@/i18n/get-dictionary";

/**
 * The frame every page that is not the home page sits in: the same header and footer, and nothing else.
 *
 * The floating contact widget is deliberately left out. On /contact it would offer a second way to do the
 * thing the page is already asking for, and two asks in one screen weaken each other.
 */
export function PageShell({ t, lang, children }: { t: Dictionary; lang: Locale; children: ReactNode }) {
  return (
    <>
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
      />
      <main id="main" className="pt-24 sm:pt-28">{children}</main>
      <Footer t={t} lang={lang} />
      <RevealObserver />
    </>
  );
}

/** A page's opening block: the heading and, when there is one, the line under it. */
export function PageHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div data-reveal className="mx-auto max-w-2xl text-center">
      <h1 className="text-3xl leading-[1.1] font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">{title}</h1>
      {subtitle && <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{subtitle}</p>}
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
