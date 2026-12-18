"use client";

import { ArrowRight, Mail, MessageCircle, Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { contactChannels, signupHref, siteConfig } from "@/lib/config";
import { WhatsAppIcon } from "./ui/icons";
import { cx } from "./ui/primitives";

type Props = { contact: Dictionary["contact"]; getDocket: string; lang: string };

/** Contact popover (all sizes) + sticky "Get Your Docket" bar on phones once the hero is scrolled past. */
export function FloatingActions({ contact, getDocket, lang }: Props) {
  const [open, setOpen] = useState(false);
  const [showBar, setShowBar] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const nearBottom = window.innerHeight + window.scrollY > document.documentElement.scrollHeight - 520;
      setShowBar(window.scrollY > 640 && !nearBottom);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Any element with data-open-contact (e.g. the Individual plan) opens this panel
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("[data-open-contact]")) {
        e.stopPropagation();
        setOpen(true);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const channels = [
    contactChannels.whatsapp && {
      href: `https://wa.me/${contactChannels.whatsapp}`,
      label: contact.whatsapp,
      id: "whatsapp",
      icon: <WhatsAppIcon className="size-5" />,
      cls: "bg-[#25d366] text-white",
    },
    contactChannels.telegram && {
      href: `https://t.me/${contactChannels.telegram}`,
      label: contact.telegram,
      id: "telegram",
      icon: <Send className="size-5" />,
      cls: "bg-[#229ed9] text-white",
    },
    { href: `mailto:${siteConfig.contactEmail}`, id: "email", label: contact.email, icon: <Mail className="size-5" />, cls: "bg-surface-2 text-foreground" },
  ].filter(Boolean) as { href: string; id: string; label: string; icon: React.ReactNode; cls: string }[];

  return (
    <div ref={panelRef}>
      {/* Popover */}
      {open && (
        <div
          role="dialog"
          aria-label={contact.title}
          className="anim-pop fixed right-4 bottom-24 z-[70] w-[min(20rem,calc(100vw-2rem))] rounded-3xl border border-border bg-surface p-5 shadow-lift sm:right-6 sm:bottom-24"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <p className="font-bold">{contact.title}</p>
              <p className="mt-1 text-sm text-muted">{contact.subtitle}</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} className="grid size-8 shrink-0 place-items-center rounded-full hover:bg-surface-2" aria-label={contact.close}>
              <X className="size-4" aria-hidden />
            </button>
          </div>
          <ul className="mt-4 space-y-2">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  data-track={`contact_${c.id}`}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-2xl border border-border p-2.5 transition-colors hover:border-accent"
                >
                  <span className={cx("grid size-10 place-items-center rounded-xl", c.cls)}>{c.icon}</span>
                  <span className="flex-1 font-semibold">{c.label}</span>
                  <ArrowRight className="size-4 text-muted transition-transform group-hover:translate-x-0.5" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Desktop / tablet: round chat button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="dialog"
        data-track="contact_open"
        data-track-location="desktop"
        className="fixed right-6 bottom-6 z-[70] hidden h-14 items-center gap-2 rounded-full bg-brand pr-5 pl-4 font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5 sm:inline-flex"
      >
        {open ? <X className="size-5" aria-hidden /> : <MessageCircle className="size-5" aria-hidden />}
        {contact.button}
      </button>

      {/* Phone: sticky bottom bar */}
      <div
        data-floating
        className={cx(
          "fixed inset-x-0 bottom-0 z-[65] border-t border-border bg-background/90 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl transition-transform duration-300 sm:hidden",
          showBar || open ? "translate-y-0" : "translate-y-full",
        )}
        aria-hidden={!(showBar || open)}
        inert={!(showBar || open)}
      >
        <div className="flex gap-2">
          <a href={signupHref(lang)} data-track="get_docket" data-track-location="sticky_bar" className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-brand font-semibold text-white shadow-glow">
            {getDocket}
            <ArrowRight className="size-4" aria-hidden />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-haspopup="dialog"
            aria-label={contact.button}
            className="grid size-12 shrink-0 place-items-center rounded-full border border-border-strong bg-surface"
          >
            {open ? <X className="size-5" aria-hidden /> : <MessageCircle className="size-5" aria-hidden />}
          </button>
        </div>
      </div>
    </div>
  );
}
