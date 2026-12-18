import { ArrowRight, Check, Mail, Plus } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { loginUrl, signupHref, siteConfig } from "@/lib/config";
import { LangSwitcher } from "../Header";
import { StoreBadges } from "../ui/StoreBadges";
import { ButtonLink, delay, Logo, SectionHeading } from "../ui/primitives";

export function EarlyAccess({ t, lang }: { t: Dictionary; lang: string }) {
  const e = t.early;
  return (
    <section id="get-started" aria-labelledby="early-title" className="relative py-20 sm:py-28">
      <div className="container-x">
        <div data-reveal className="relative isolate overflow-hidden rounded-[32px] bg-brand px-6 py-16 text-center text-white sm:px-12 sm:py-24">
          <div aria-hidden className="absolute inset-0 -z-10">
            <div className="bg-grid absolute inset-0 [--grid-line:rgb(255_255_255/0.09)] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
            <div className="anim-aurora absolute -top-1/2 left-1/4 size-[36rem] rounded-full bg-[radial-gradient(circle,oklch(0.75_0.15_230/0.55),transparent_65%)]" />
            <svg className="absolute inset-0 size-full opacity-40" preserveAspectRatio="none" viewBox="0 0 800 400">
              <path d="M-20 320 C 200 300, 260 120, 460 140 S 760 60, 840 40" fill="none" stroke="white" strokeWidth="2" strokeDasharray="4 10" className="wait-reveal anim-draw" style={{ ["--len" as string]: 1000 }} />
              <path d="M-20 380 C 260 360, 360 260, 560 250 S 780 200, 840 180" fill="none" stroke="white" strokeWidth="1.5" strokeDasharray="2 8" />
            </svg>
          </div>
          <p className="text-xs font-semibold tracking-[0.16em] text-white/80 uppercase">{e.eyebrow}</p>
          <h2 id="early-title" className="mx-auto mt-4 max-w-3xl text-3xl leading-[1.08] font-bold tracking-tight text-balance sm:text-5xl">
            {e.title}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">{e.body}</p>
          <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold">
            {e.points.map((p) => (
              <li key={p} className="inline-flex items-center gap-1.5">
                <Check className="size-4" aria-hidden /> {p}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ButtonLink href={signupHref(lang)} size="lg" variant="inverse" className="group" data-track="get_docket" data-track-location="final_cta">
              {t.common.getDocket}
              <ArrowRight className="size-[18px] transition-transform group-hover:translate-x-0.5" aria-hidden />
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Faq({ t }: { t: Dictionary }) {
  return (
    <section id="faq" className="relative py-20 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading eyebrow={t.faq.eyebrow} title={t.faq.title} align="left" className="lg:sticky lg:top-28 lg:self-start" />
        <div className="space-y-3">
          {t.faq.items.map((item, i) => (
            <details key={item.q} data-reveal style={delay(i * 50)} className="group card overflow-hidden p-0 shadow-none open:shadow-soft" name="faq">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-left font-semibold sm:p-6 sm:text-lg [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-surface-2 transition-all duration-300 group-open:rotate-45 group-open:bg-brand group-open:text-white">
                  <Plus className="size-4" aria-hidden />
                </span>
              </summary>
              <p className="px-5 pb-6 leading-relaxed text-muted sm:px-6">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer({ t, lang }: { t: Dictionary; lang: Locale }) {
  const f = t.footer;
  const year = 2026;
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-x grid grid-cols-1 gap-10 py-14 min-[440px]:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="min-[440px]:col-span-2 md:col-span-1">
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{f.blurb}</p>
          <p className="mt-4 text-sm font-semibold">{f.tagline}</p>
          <StoreBadges t={t.common} className="mt-6" />
        </div>
        <FooterCol
          title={f.product}
          links={[
            { href: "#how", label: t.nav.howItWorks },
            { href: "#features", label: t.nav.features },
            { href: "#pricing", label: t.nav.pricing },
            { href: "#faq", label: t.nav.faq },
          ]}
        />
        <FooterCol
          title={f.company}
          links={[
            { href: signupHref(lang), label: t.common.getDocket },
            { href: loginUrl, label: t.common.signIn },
            { href: `mailto:${siteConfig.contactEmail}`, label: f.contact },
          ]}
        />
        <FooterCol
          title={f.legal}
          links={[
            { href: `${siteConfig.appUrl}/legal/terms`, label: f.terms },
            { href: `${siteConfig.appUrl}/legal/privacy`, label: f.privacy },
            { href: `${siteConfig.appUrl}/legal/about`, label: f.about },
          ]}
        />
      </div>
      <div className="border-t border-border">
        <div className="container-x flex flex-col items-center justify-between gap-4 pt-6 pb-28 text-sm text-muted sm:flex-row sm:pb-24">
          <div>
            <p>
              © {year} CargoRain. {f.rights}
            </p>
            <p className="mt-1 text-xs">
              {f.mapCredit.split("OpenStreetMap")[0]}
              <a href="https://www.openstreetmap.org/copyright" className="underline-offset-2 hover:text-foreground hover:underline" rel="noopener">
                OpenStreetMap
              </a>
              {f.mapCredit.split("OpenStreetMap")[1]}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <a href={`mailto:${siteConfig.contactEmail}`} className="inline-flex items-center gap-1.5 hover:text-foreground">
              <Mail className="size-4" aria-hidden /> {siteConfig.contactEmail}
            </a>
            <LangSwitcher lang={lang} label={t.common.language} />
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h3 className="text-sm font-semibold">{title}</h3>
      <ul className="mt-4 space-y-3">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} className="text-sm text-muted transition-colors hover:text-foreground">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
