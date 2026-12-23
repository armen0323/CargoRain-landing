import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { notFound } from "next/navigation";
import { LeadForm } from "@/components/LeadForm";
import { PageShell } from "@/components/PageShell";
import { hasLocale } from "@/i18n/config";
import { getSiteContent } from "@/lib/siteContent";

export default async function ContactPage({ params }: PageProps<"/[lang]/contact"> ) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { t } = await getSiteContent(lang);
  const c = t.contactPage;

  /* Only the channels an admin actually filled in. An empty phone row is worse than no phone row. */
  const channels = [
    c.phone && { icon: Phone, label: c.phoneLabel, value: c.phone, href: `tel:${c.phone.replace(/[^+\d]/g, "")}` },
    c.telegram && { icon: Send, label: c.telegramLabel, value: c.telegram.replace(/^https?:\/\//, ""), href: c.telegram },
    c.email && { icon: Mail, label: "Email", value: c.email, href: `mailto:${c.email}` },
    c.address && { icon: MapPin, label: "", value: c.address, href: null },
    c.hours && { icon: Clock, label: "", value: c.hours, href: null },
  ].filter(Boolean) as { icon: typeof Phone; label: string; value: string; href: string | null }[];

  return (
    <PageShell t={t} lang={lang}>
      <section className="pb-20 sm:pb-28">
        <div className="container-x">
          {/*
            One card, two halves. The page background and `surface` are both all but white, so a white card
            on it has no edges - the panel beside the form is what gives the page a shape, and the form sits
            against it rather than floating in the middle of nothing.

            Nothing here reveals on scroll. It is the first thing on the page and it is a form: animating it
            in would only delay the one action this page exists for.
          */}
          <div className="mx-auto max-w-5xl overflow-hidden rounded-[28px] border border-border bg-surface shadow-lift">
            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
              <div className="order-2 p-7 sm:p-10 lg:order-1">
                <h1 className="text-2xl leading-tight font-bold tracking-tight text-balance sm:text-3xl">{c.title}</h1>
                {c.subtitle && <p className="mt-3 text-base leading-relaxed text-muted">{c.subtitle}</p>}

                <div className="mt-7">
                  <LeadForm t={t} lang={lang} />
                </div>
              </div>

              {channels.length > 0 && (
                <aside className="relative order-1 overflow-hidden bg-[oklch(0.2_0.06_264)] p-7 text-white sm:p-10 lg:order-2 dark:bg-surface-2">
                  <div aria-hidden className="bg-grid absolute inset-0 opacity-40 [--grid-line:rgb(255_255_255/0.07)]" />
                  <div aria-hidden className="anim-aurora absolute -top-24 -right-24 size-[22rem] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--brand)_55%,transparent),transparent_65%)]" />

                  {/* Centred, so the space the form leaves over is split above and below rather than piling up underneath */}
                  <div className="relative flex h-full flex-col justify-center">
                    <h2 className="text-lg font-semibold">{c.channelsTitle}</h2>

                    <ul className="mt-7 flex flex-col gap-2">
                      {channels.map(({ icon: Icon, label, value, href }) => {
                        const inner = (
                          <>
                            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-[oklch(0.85_0.1_254)]">
                              <Icon className="size-[18px]" aria-hidden />
                            </span>
                            <span className="min-w-0">
                              {label && <span className="block text-xs text-white/55">{label}</span>}
                              <span className="block break-words font-medium">{value}</span>
                            </span>
                          </>
                        );

                        return (
                          <li key={value}>
                            {href ? (
                              <a href={href} className="-mx-3 flex items-center gap-3.5 rounded-2xl px-3 py-2.5 transition-colors hover:bg-white/10">
                                {inner}
                              </a>
                            ) : (
                              <span className="-mx-3 flex items-center gap-3.5 px-3 py-2.5 text-white/85">{inner}</span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </aside>
              )}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
