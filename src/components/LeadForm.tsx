"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

/**
 * The only place on the site a visitor can hand over their details.
 *
 * Three required boxes and two optional ones. Email is not asked for at all: a 3PL in this market is reached
 * by phone, and every required field costs submissions. `website` is the honeypot - hidden from people, left
 * empty by them, and filled in by the kind of bot that reads the HTML.
 *
 * On success the browser goes to /thank-you, which is what analytics and ad platforms can count. On failure
 * the phone number above the form is still there, which is why a failed submit is a sentence and not a wall.
 */
export function LeadForm({ t, lang }: { t: Dictionary; lang: Locale }) {
  const c = t.contactPage;
  const router = useRouter();
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    setSending(true);
    setFailed(false);

    const data = new FormData(event.currentTarget);
    const params = new URLSearchParams(window.location.search);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          company: data.get("company"),
          phone: data.get("phone"),
          email: data.get("email") || undefined,
          volume: data.get("volume") || undefined,
          message: data.get("message") || undefined,
          website: data.get("website") || undefined,
          language: lang,
          source: {
            utmSource: params.get("utm_source") ?? undefined,
            utmMedium: params.get("utm_medium") ?? undefined,
            utmCampaign: params.get("utm_campaign") ?? undefined,
            page: window.location.pathname,
            referrer: document.referrer || undefined,
          },
        }),
      });
      if (!response.ok) throw new Error(String(response.status));
      router.push(`/${lang}/thank-you`);
    } catch {
      setFailed(true);
      setSending(false);
    }
  }

  /* The page is white and so is `surface`, so an input drawn on `surface` has no edges at all. These sit a
     shade down from the page and keep a border that is actually visible. */
  const field = "w-full rounded-xl border border-border-strong bg-surface-2 px-4 py-3 text-base outline-none transition placeholder:text-muted/70 focus:border-brand focus:bg-surface focus:ring-4 focus:ring-[color-mix(in_oklab,var(--brand)_14%,transparent)]";
  const label = "mb-1.5 block text-sm font-medium";
  const optional = <span className="ml-1 font-normal text-muted">({c.form.optional})</span>;

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col justify-end">
          <label className={label} htmlFor="lead-name">{c.form.name}</label>
          <input id="lead-name" name="name" required minLength={2} maxLength={120} autoComplete="name" className={field} />
        </div>

        <div className="flex flex-col justify-end">
          <label className={label} htmlFor="lead-company">{c.form.company}</label>
          <input id="lead-company" name="company" required minLength={2} maxLength={160} autoComplete="organization" className={field} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col justify-end">
          <label className={label} htmlFor="lead-phone">{c.form.phone}</label>
          <input id="lead-phone" name="phone" type="tel" required minLength={5} maxLength={40} autoComplete="tel" className={field} />
        </div>

        {/* Optional, and beside the phone rather than above it: the call is what happens first, the address is
            for sending something afterwards. */}
        <div className="flex flex-col justify-end">
          <label className={label} htmlFor="lead-email">{c.form.email}{optional}</label>
          <input id="lead-email" name="email" type="email" maxLength={160} autoComplete="email" className={field} />
        </div>
      </div>

      <div>
        <label className={label} htmlFor="lead-volume">{c.form.volume}{optional}</label>
        <input id="lead-volume" name="volume" maxLength={120} className={field} />
      </div>

      <div>
        <label className={label} htmlFor="lead-message">{c.form.message}{optional}</label>
        <textarea id="lead-message" name="message" rows={4} maxLength={2000} className={field} />
      </div>

      {/* Hidden from people and from screen readers; a bot filling the HTML in fills this too */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="lead-website">Website</label>
        <input id="lead-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        disabled={sending}
        className="mt-1 inline-flex h-12 items-center justify-center rounded-full bg-brand px-6 text-base font-semibold text-white shadow-glow transition-all duration-200 hover:bg-[color-mix(in_oklab,var(--brand)_88%,black)] disabled:opacity-60"
      >
        {sending ? c.form.sending : c.submit}
      </button>

      {failed && <p role="alert" className="text-sm font-medium text-red-600 dark:text-red-400">{c.form.error}</p>}

      <p className="text-sm leading-relaxed text-muted">{c.consent}</p>
    </form>
  );
}
