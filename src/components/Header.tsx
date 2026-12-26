"use client";

import { ArrowRight, Check, ChevronDown, Globe, Menu, Moon, Sun, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { localeNames, locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { loginUrl, signupHref } from "@/lib/config";
import { SolutionIcon } from "./SolutionIcon";
import { ButtonLink, cx, Logo } from "./ui/primitives";

type Props = { lang: Locale; nav: Dictionary["nav"]; common: Dictionary["common"]
  /** The thin strip above the menu; `show` off draws nothing at all */
  announce: { show: boolean; text: string; linkLabel: string; href: string };
  /** What the menu of solutions is called, and what is in it - grouped the way the index shows them */
  solutionsLabel: string;
  solutions: { key: string; label: string; items: { slug: string; title: string; icon: string; badge: string }[] }[];
  /** Whether the page opens with a photograph the header has to be legible over */
  onPhoto?: boolean;
  /** The blocks the home page shows, in order: a menu entry is offered only for a block that is there */
  sections: string[];
};

export function ThemeToggle({ common }: { common: Dictionary["common"] }) {
  const toggle = () => {
    const root = document.documentElement;
    const dark = !root.classList.contains("dark");
    root.classList.toggle("dark", dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {}
  };
  return (
    <button
      type="button"
      onClick={toggle}
      className="grid size-10 place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
    >
      <Sun className="hidden size-[18px] dark:block" aria-hidden />
      <Moon className="size-[18px] dark:hidden" aria-hidden />
      <span className="sr-only dark:hidden">{common.themeDark}</span>
      <span className="sr-only hidden dark:inline">{common.themeLight}</span>
    </button>
  );
}

function rememberLocale(l: Locale) {
  document.cookie = `NEXT_LOCALE=${l}; path=/; max-age=31536000; samesite=lax`;
}

export function LangSwitcher({ lang, label, className }: { lang: Locale; label: string; className?: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  /** The same page in another language, not the home page: switching language is not a reason to lose your place. */
  const hrefFor = (next: Locale) => {
    const rest = pathname.replace(/^\/[a-z]{2}(?=\/|$)/, "");
    return `/${next}${rest}`;
  };

  return (
    <div className={cx("relative", className)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={label}
        className="flex h-10 items-center gap-1.5 rounded-full px-2.5 text-sm font-semibold text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
      >
        <Globe className="size-[18px]" aria-hidden />
        <span className="hidden sm:inline">{localeNames[lang].short}</span>
        <ChevronDown className={cx("size-3.5 transition-transform", open && "rotate-180")} aria-hidden />
      </button>

      {open && (
        <nav aria-label={label} className="absolute top-full right-0 z-10 w-44 pt-2">
          <ul className="menu-panel anim-fade-up rounded-2xl border border-border bg-surface p-1.5 shadow-lift">
            {locales.map((l) => (
              <li key={l}>
                <a
                  href={hrefFor(l)}
                  hrefLang={l}
                  lang={l}
                  onClick={() => rememberLocale(l)}
                  data-track="language_switch"
                  data-track-location={l}
                  aria-current={l === lang ? "true" : undefined}
                  className={cx(
                    "flex items-center justify-between rounded-xl px-3 py-2 text-sm transition-colors hover:bg-surface-2",
                    l === lang ? "font-semibold text-foreground" : "text-muted",
                  )}
                >
                  {localeNames[l].native}
                  {l === lang && <Check className="size-4 text-brand" aria-hidden />}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}

export function Header({ lang, nav, common, announce, solutionsLabel, solutions, sections, onPhoto = false }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  /*
   * Absolute, not bare fragments: the header is on every page now, and "#how" from /contact goes nowhere.
   * The solutions are a menu of their own, between these two.
   *
   * A link is offered only when its block is on the home page. Hiding Pricing in the panel used to leave
   * its menu entry behind, pointing at an anchor that no longer existed.
   */
  const onPage = (key: string) => sections.includes(key);
  const before = onPage("how") ? [{ href: `/${lang}#how`, label: nav.howItWorks }] : [];
  const after = [
    ...(onPage("pricing") ? [{ href: `/${lang}#pricing`, label: nav.pricing }] : []),
    ...(onPage("faq") ? [{ href: `/${lang}#faq`, label: nav.faq }] : []),
    { href: `/${lang}/contact`, label: nav.contact },
  ];
  const [menu, setMenu] = useState(false);

  // Scroll-spy: highlight the section in view with a sliding pill
  const [active, setActive] = useState<string | null>(null);
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);
  const navRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const ids = ["how", "pricing", "faq"].filter((id) => sections.includes(id));
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (!els.length || !("IntersectionObserver" in window)) return;
    const visible = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting);
        setActive(ids.find((id) => visible.get(id)) ?? null);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sections]);
  useEffect(() => {
    const measure = () => {
      const el = active ? navRef.current?.querySelector<HTMLElement>(`a[href="/${lang}#${active}"]`) : null;
      setPill(el ? { x: el.offsetLeft, w: el.offsetWidth } : null);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active, lang]);

  const strip = announce.show && announce.text !== "";

  /* The strip is a row of the fixed header, so the page below has to start that much lower. A class on
     <html> does it in one place rather than in every component that sits under the header. */
  useEffect(() => {
    const root = document.documentElement;
    if (strip) root.dataset.announce = "on";
    else delete root.dataset.announce;
  }, [strip]);

  return (
    <header
      // While it is still transparent it has no surface of its own, and over a photograph its own ink would
      // vanish into the picture. The stylesheet relights it for exactly that pair of conditions.
      data-on-photo={onPhoto && !scrolled && !open ? "" : undefined}
      className={cx(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open ? "border-b border-border bg-background/80 backdrop-blur-xl" : "border-b border-transparent",
      )}
    >
      {strip && (
        <div className="flex h-9 items-center justify-center gap-2 bg-[oklch(0.18_0.05_264)] px-4 text-center text-[13px] text-white">
          <span className="truncate">{announce.text}</span>
          {announce.href && announce.linkLabel && (
            <a href={announce.href} className="inline-flex shrink-0 items-center gap-1 font-semibold whitespace-nowrap underline-offset-2 hover:underline">
              {announce.linkLabel}
              <ArrowRight className="size-3.5" aria-hidden />
            </a>
          )}
        </div>
      )}
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <a
          href={`/${lang}`}
          className="shrink-0"
          aria-label="CargoRain"
          onClick={(event) => {
            if (window.location.pathname.replace(/\/$/, "") !== `/${lang}`) return;
            event.preventDefault();
            setOpen(false);
            if (window.location.hash) history.replaceState(null, "", window.location.pathname + window.location.search);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <Logo priority />
        </a>

        <nav ref={navRef} aria-label="Main" className="relative hidden items-center gap-0.5 xl:flex">
          <span
            aria-hidden
            className="nav-spy absolute inset-y-0 left-0 rounded-full bg-surface-2"
            style={{ width: pill?.w ?? 0, transform: `translateX(${pill?.x ?? 0}px)`, opacity: pill ? 1 : 0 }}
          />
          {before.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={active === l.href.slice(1) ? "location" : undefined}
              className={cx(
                "relative rounded-full px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors hover:text-foreground",
                active === l.href.slice(1) ? "text-foreground" : "text-muted",
              )}
            >
              {l.label}
            </a>
          ))}

          {/* The solutions, one page each. Opens on hover and on focus, so a keyboard reaches it too. */}
          {solutions.length > 0 && (
            <div className="relative" onMouseEnter={() => setMenu(true)} onMouseLeave={() => setMenu(false)}>
              <a
                href={`/${lang}/solutions`}
                aria-expanded={menu}
                onFocus={() => setMenu(true)}
                className="relative flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium whitespace-nowrap text-muted transition-colors hover:text-foreground"
              >
                {solutionsLabel}
                <ChevronDown className={cx("size-4 transition-transform", menu && "rotate-180")} aria-hidden />
              </a>

              {menu && (
                /* Eleven in one column was a list to scroll; in their families it is a map of the product */
                <div className="absolute top-full left-1/2 w-[min(58rem,92vw)] -translate-x-1/2 pt-2">
                  <div className="menu-panel anim-fade-up max-h-[70vh] overflow-y-auto rounded-2xl border border-border bg-surface p-3 shadow-lift">
                    <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
                      {solutions.map((group) => (
                        <div key={group.key}>
                          <p className="data px-3 pb-1.5 text-[11px] font-medium tracking-[0.16em] text-muted uppercase">{group.label}</p>
                          <ul>
                            {group.items.map((item) => (
                              <li key={item.slug}>
                                <a
                                  href={`/${lang}/solutions/${item.slug}`}
                                  onClick={() => setMenu(false)}
                                  className="flex items-start gap-3 rounded-xl px-3 py-2 text-sm font-medium text-pretty transition-colors hover:bg-surface-2"
                                >
                                  {item.icon && (
                                    <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg bg-brand/10 text-brand">
                                      <SolutionIcon name={item.icon} className="size-4" />
                                    </span>
                                  )}
                                  <span className="min-w-0">
                                    {item.title}
                                    {item.badge && (
                                      <span className="data ml-2 align-middle border border-border px-1.5 py-0.5 text-[10px] font-medium tracking-[0.1em] text-muted uppercase">
                                        {item.badge}
                                      </span>
                                    )}
                                  </span>
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <a
                      href={`/${lang}/solutions`}
                      onClick={() => setMenu(false)}
                      className="data mt-3 flex items-center justify-center gap-1.5 border-t border-border px-3 pt-3 text-[11px] font-medium tracking-[0.12em] uppercase transition-colors hover:text-foreground"
                    >
                      {solutionsLabel}
                      <ChevronDown className="size-3.5 -rotate-90" aria-hidden />
                    </a>
                  </div>
                </div>
              )}
            </div>
          )}

          {after.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={active === l.href.slice(1) ? "location" : undefined}
              className={cx(
                "relative rounded-full px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors hover:text-foreground",
                active === l.href.slice(1) ? "text-foreground" : "text-muted",
              )}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <LangSwitcher lang={lang} label={common.language} className="hidden sm:block" />
          <ThemeToggle common={common} />
          <a href={loginUrl} className="hidden px-3 text-sm font-semibold text-foreground hover:text-accent-strong md:inline">
            {common.signIn}
          </a>
          <span className="hidden sm:block">
            <ButtonLink href={signupHref(lang)} data-track="get_docket" data-track-location="header">
              {common.getDocket}
            </ButtonLink>
          </span>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full hover:bg-surface-2 xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
            <span className="sr-only">{open ? common.closeMenu : common.openMenu}</span>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background xl:hidden">
          <nav aria-label="Mobile" className="container-x flex flex-col py-4">
            {before.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="anim-fade-up border-b border-border py-4 text-lg font-semibold"
                style={{ animationDelay: `${i * 40}ms` }}
              >
                {l.label}
              </a>
            ))}

            {solutions.length > 0 && (
              <div className="border-b border-border py-4">
                <a href={`/${lang}/solutions`} onClick={() => setOpen(false)} className="text-lg font-semibold">
                  {solutionsLabel}
                </a>
                {solutions.map((group) => (
                  <div key={group.key} className="mt-3">
                    <p className="data text-[11px] font-medium tracking-[0.16em] text-muted uppercase">{group.label}</p>
                    <ul className="mt-1 flex flex-col gap-1">
                      {group.items.map((item) => (
                        <li key={item.slug}>
                          <a
                            href={`/${lang}/solutions/${item.slug}`}
                            onClick={() => setOpen(false)}
                            className="block py-1.5 text-[15px] text-muted"
                          >
                            {item.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {after.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="anim-fade-up border-b border-border py-4 text-lg font-semibold"
                style={{ animationDelay: `${(i + 1) * 40}ms` }}
              >
                {l.label}
              </a>
            ))}
            <div className="mt-6 flex items-center justify-between">
              <LangSwitcher lang={lang} label={common.language} />
              <a href={loginUrl} className="text-sm font-semibold">
                {common.signIn}
              </a>
            </div>
            <ButtonLink href={signupHref(lang)} size="lg" className="mt-6 w-full" data-track="get_docket" data-track-location="mobile_menu">
              {common.getDocket}
            </ButtonLink>
          </nav>
        </div>
      )}
    </header>
  );
}
