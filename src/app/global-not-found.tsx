import type { Metadata } from "next";
import { Inter, Noto_Sans_Armenian } from "next/font/google";
import Link from "next/link";
import { defaultLocale } from "@/i18n/config";
import { getSiteContent } from "@/lib/siteContent";
import "./globals.css";

/**
 * The page behind every address this site does not have.
 *
 * It has to be `global-not-found` rather than `not-found`: the root layout lives under the `[lang]` segment,
 * so an unmatched URL has no language to render a layout with. Next skips rendering entirely and serves this,
 * which is why the document, the styles and the fonts are all set up again here.
 *
 * It is also deliberately plain - no header, no footer, no client components. Next ships a not-found file with
 * every route beneath it, and a visitor who is lost needs two links, not the whole site.
 */

const inter = Inter({ subsets: ["latin", "cyrillic"], variable: "--font-inter", display: "swap" });
const armenian = Noto_Sans_Armenian({ subsets: ["armenian"], variable: "--font-armenian", display: "swap" });

export const metadata: Metadata = { title: "404" };

/** Matches the theme script in the layout, which this page does not get to run through. */
const themeScript = `(function(){try{var d=document.documentElement;d.classList.add('js');var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))d.classList.add('dark');}catch(e){}})();`;

export default async function GlobalNotFound() {
  // The address told us nothing about who is reading, so the site answers in its own language
  const { t } = await getSiteContent(defaultLocale);
  const n = t.notFound;
  const button = "inline-flex h-12 items-center justify-center rounded-full px-6 text-base font-semibold transition-all";

  return (
    <html lang={defaultLocale} className={`${inter.variable} ${armenian.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh font-sans antialiased">
        <main className="grid min-h-dvh place-items-center px-6 py-20">
          <div className="mx-auto max-w-xl text-center">
            <p className="text-7xl font-bold tracking-tight text-brand/20 tabular-nums sm:text-8xl">404</p>
            <h1 className="mt-5 text-3xl leading-[1.1] font-bold tracking-tight text-balance sm:text-4xl">{n.title}</h1>
            <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{n.body}</p>

            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link href={`/${defaultLocale}`} className={`${button} bg-brand text-white shadow-glow hover:bg-[color-mix(in_oklab,var(--brand)_88%,black)]`}>
                {n.home}
              </Link>
              <Link href={`/${defaultLocale}/contact`} className={`${button} border border-border-strong bg-surface text-foreground hover:border-accent`}>
                {n.contact}
              </Link>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
