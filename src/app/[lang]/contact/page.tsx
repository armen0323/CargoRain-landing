import { Mail, MapPin, Clock, Phone, Send } from "lucide-react";
import { notFound } from "next/navigation";
import { LeadForm } from "@/components/LeadForm";
import { PageHeading, PageShell } from "@/components/PageShell";
import { hasLocale } from "@/i18n/config";
import { getSiteContent } from "@/lib/siteContent";

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { t } = await getSiteContent(lang);
  const c = t.contactPage;

  /* Only the channels an admin actually filled in. An empty phone line is worse than none. */
  const channels = [
    c.phone && { icon: Phone, label: c.phoneLabel, value: c.phone, href: `tel:${c.phone.replace(/[^+\d]/g, "")}` },
    c.telegram && { icon: Send, label: c.telegramLabel, value: c.telegram.replace(/^https?:\/\//, ""), href: c.telegram },
    c.email && { icon: Mail, label: "Email", value: c.email, href: `mailto:${c.email}` },
    c.address && { icon: MapPin, label: "", value: c.address, href: null },
    c.hours && { icon: Clock, label: "", value: c.hours, href: null },
  ].filter(Boolean) as { icon: typeof Phone; label: string; value: string; href: string | null }[];

  return (
    <PageShell t={t} lang={lang}>
      <section className="py-14 sm:py-20">
        <div className="container-x">
          <PageHeading title={c.title} subtitle={c.subtitle} />

          <div className="mx-auto mt-12 grid max-w-4xl gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
            <div data-reveal className="rounded-2xl border border-border bg-surface p-6 shadow-soft sm:p-8">
              <LeadForm t={t} lang={lang} />
            </div>

            {channels.length > 0 && (
              <div data-reveal>
                <h2 className="text-lg font-semibold">{c.channelsTitle}</h2>
                <ul className="mt-5 flex flex-col gap-4">
                  {channels.map(({ icon: Icon, label, value, href }) => (
                    <li key={value} className="flex items-start gap-3">
                      <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl bg-surface-2 text-brand">
                        <Icon className="size-[18px]" aria-hidden />
                      </span>
                      <span className="min-w-0">
                        {label && <span className="block text-sm text-muted">{label}</span>}
                        {href
                          ? <a href={href} className="font-medium break-words hover:text-brand">{value}</a>
                          : <span className="font-medium break-words">{value}</span>}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
