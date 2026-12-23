import { ArrowRight, Check, Mail, MessageCircle, Plus } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { loginUrl, signupHref, siteConfig } from "@/lib/config";
import { photoCredits, photos } from "@/lib/photos";
import { Photo } from "../ui/Photo";
import { StoreBadges } from "../ui/StoreBadges";
import { ButtonLink, delay, Logo, SectionHeading } from "../ui/primitives";

export function EarlyAccess({ t, lang }: { t: Dictionary; lang: string }) {
  const e = t.early;
  return (
    /* Full width and deep navy, so the page ends in one dark block with the footer rather than on a card
       floating in white. The road stays underneath it: the page ends in motion, not on a button. */
    <section id="get-started" aria-labelledby="early-title" className="relative mt-20 sm:mt-28">
      <div>
        <div className="relative isolate overflow-hidden bg-[oklch(0.18_0.05_264)] px-6 py-20 text-center text-white sm:px-12 sm:py-28">
          <div aria-hidden className="absolute inset-0 -z-10">
            {/* The open road under the brand blue — the page ends in motion, not on a button */}
            <Photo src={photos.highwayTrucks} sizes="100vw" position="absolute" className="inset-0" imgClassName="object-[50%_58%]">
              <span className="absolute inset-0 bg-[linear-gradient(oklch(0.18_0.05_264/0.82),oklch(0.18_0.05_264/0.95))]" />
            </Photo>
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
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow={t.faq.eyebrow} title={t.faq.title} align="left" />

          {/* The question the FAQ does not answer goes straight to a person */}
          <div data-reveal className="card mt-8 overflow-hidden p-0">
            <Photo src={photos.supportDesk} sizes="(min-width: 1024px) 30vw, 92vw" className="h-44 w-full" imgClassName="object-[50%_62%]" />
            <div className="p-5">
              <p className="font-semibold">{t.contact.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{t.contact.subtitle}</p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  data-open-contact
                  data-track="contact_open"
                  data-track-location="faq"
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-brand px-4 text-sm font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5"
                >
                  <MessageCircle className="size-4" aria-hidden />
                  {t.contact.button}
                </button>
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-border px-4 text-sm font-semibold transition-colors hover:border-accent"
                >
                  <Mail className="size-4" aria-hidden />
                  {t.contact.email}
                </a>
              </div>
            </div>
          </div>
        </div>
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
    /* Always dark, in both themes: it is the end of the page, not a surface that follows the reader */
    <footer className="bg-[oklch(0.18_0.05_264)] text-white">
      <div className="container-x grid grid-cols-1 gap-10 py-14 min-[440px]:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="min-[440px]:col-span-2 md:col-span-1">
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">{f.blurb}</p>
          <p className="mt-4 text-sm font-semibold">{f.tagline}</p>
          <StoreBadges t={t.common} tone="light" className="mt-6" />
        </div>
        <FooterCol
          title={f.product}
          links={[
            { href: `/${lang}#how`, label: t.nav.howItWorks },
            { href: `/${lang}/solutions`, label: t.solutions.navLabel },
            { href: `/${lang}#pricing`, label: t.nav.pricing },
            { href: `/${lang}#faq`, label: t.nav.faq },
          ]}
        />
        <FooterCol
          title={f.company}
          links={[
            { href: signupHref(lang), label: t.common.getDocket },
            { href: loginUrl, label: t.common.signIn },
            { href: `/${lang}/contact`, label: f.contact },
          ]}
        />
        <FooterCol
          title={f.legal}
          links={[
            { href: `/${lang}/terms`, label: f.terms },
            { href: `/${lang}/privacy`, label: f.privacy },
            { href: `/${lang}/about`, label: f.about },
          ]}
        />
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-4 pt-6 pb-28 text-sm text-white/50 sm:flex-row sm:pb-24">
          <div>
            <p>
              © {year} CargoRain. {f.rights}
            </p>
            <p className="mt-1 text-xs">
              {f.mapCredit.split("OpenStreetMap")[0]}
              <a href="https://www.openstreetmap.org/copyright" className="underline-offset-2 hover:text-white hover:underline" rel="noopener">
                OpenStreetMap
              </a>
              {f.mapCredit.split("OpenStreetMap")[1]}
            </p>
            <p className="mt-1 text-xs">
              {f.photoCredit}{" "}
              <a href="https://unsplash.com" className="underline-offset-2 hover:text-white hover:underline" rel="noopener">
                Unsplash
              </a>{" "}
              — {photoCredits.join(", ")}.
            </p>
          </div>
          <a href={`mailto:${siteConfig.contactEmail}`} className="inline-flex items-center gap-1.5 hover:text-white">
            <Mail className="size-4" aria-hidden /> {siteConfig.contactEmail}
          </a>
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
            <a href={l.href} className="text-sm text-white/60 transition-colors hover:text-white">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
