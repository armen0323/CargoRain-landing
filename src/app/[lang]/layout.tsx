import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Armenian } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, localeNames, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { mascotAbTest, siteConfig } from "@/lib/config";
import "../globals.css";

const inter = Inter({ subsets: ["latin", "cyrillic"], variable: "--font-inter", display: "swap" });
const armenian = Noto_Sans_Armenian({ subsets: ["armenian"], variable: "--font-armenian", display: "swap" });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfcfe" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1220" },
  ],
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  const languages = Object.fromEntries(locales.map((l) => [l, `/${l}`]));

  return {
    metadataBase: new URL(siteConfig.siteUrl),
    title: dict.meta.title,
    description: dict.meta.description,
    keywords: dict.meta.keywords,
    applicationName: siteConfig.name,
    alternates: { canonical: `/${lang}`, languages: { ...languages, "x-default": "/hy" } },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: dict.meta.title,
      description: dict.meta.description,
      url: `/${lang}`,
      locale: localeNames[lang].og,
      alternateLocale: locales.filter((l) => l !== lang).map((l) => localeNames[l].og),
    },
    twitter: { card: "summary_large_image", title: dict.meta.title, description: dict.meta.description },
    robots: { index: true, follow: true },
  };
}

/** Sets the theme class before first paint so there is no light/dark flash. */
const themeScript = `(function(){try{var d=document.documentElement;d.classList.add('js');var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))d.classList.add('dark');if(${mascotAbTest}){var v=localStorage.getItem('cr_mascot');if(v!=='mascot'&&v!=='no_mascot'){v=Math.random()<0.5?'mascot':'no_mascot';localStorage.setItem('cr_mascot',v);}d.dataset.mascot=v;if(v==='no_mascot')d.classList.add('no-mascot');}}catch(e){}})();`;

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html lang={lang} className={`${inter.variable} ${armenian.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh font-sans antialiased">{children}</body>
    </html>
  );
}
