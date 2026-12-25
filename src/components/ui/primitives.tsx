import Image from "next/image";
import type { ComponentProps, CSSProperties, ReactNode } from "react";

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");
export { cx };

type ButtonProps = ComponentProps<"a"> & { variant?: "primary" | "secondary" | "ghost" | "inverse"; size?: "md" | "lg" };

/*
 * Buttons are cut from the sheet: a hard edge and no lift — the page does not float. How round the corner is,
 * and what colour the main one takes, are an admin's to choose; both arrive as properties set on :root, with
 * the page's own ink as the fallback for a site that has never been configured.
 *
 * `rounded-sm`, never `rounded-[2px]`. An arbitrary value is a number written into the component, where no
 * setting can reach it: the panel offered a choice of corners and the buttons went on ignoring it. The token
 * is 2px today, so this changes nothing on screen until somebody chooses otherwise.
 */
const variants = {
  primary: "bg-[var(--button-primary,var(--foreground))] text-[var(--button-primary-ink,var(--color-background))] hover:opacity-90",
  secondary: "bg-transparent text-foreground border border-border-strong hover:bg-foreground hover:text-background",
  ghost: "text-foreground hover:bg-surface-2",
  inverse: "bg-background text-foreground hover:bg-signal hover:text-white",
};
const sizes = { md: "h-10 px-4 text-sm", lg: "h-12 px-6 text-[15px]" };

export function ButtonLink({ variant = "primary", size = "md", className, children, ...rest }: ButtonProps) {
  return (
    <a
      className={cx(
        "inline-flex items-center justify-center gap-2 rounded-sm font-semibold whitespace-nowrap transition-colors duration-150",
        variants[variant],
        sizes[size],
        className,
      )}
      {...rest}
    >
      {children}
    </a>
  );
}

export function Logo({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <span className={cx("inline-flex items-center gap-2.5", className)}>
      <Image src="/brand-mark.png" alt="" width={32} height={32} priority={priority} className="size-8 rounded-sm" />
      <span className="text-lg font-bold tracking-tight">CargoRain</span>
    </span>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cx("data inline-flex items-center gap-2.5 text-[11px] font-medium tracking-[0.18em] text-muted uppercase", className)}>
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
}) {
  // A section opens the way a line on a sheet does: a rule across the page, the section's number, its label,
  // then the sentence itself. `align` is kept so callers still type-check, but a sheet has one margin and
  // every heading hangs off it; centring them again would undo the thing that makes the page read as a sheet.
  void align;
  return (
    <div data-reveal className={cx("sheet-rule pt-6", className)}>
      <div className="flex items-baseline gap-3">
        <span className="sheet-num text-[11px] font-medium tracking-[0.18em]" aria-hidden />
        <Eyebrow>{eyebrow}</Eyebrow>
      </div>
      <h2 className="mt-5 max-w-3xl text-[1.75rem] leading-[1.08] font-semibold tracking-[-0.025em] text-balance sm:text-[2.25rem] lg:text-[2.75rem]">{title}</h2>
      {subtitle && <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-pretty text-muted sm:text-base">{subtitle}</p>}
    </div>
  );
}

export function Section({ id, children, className, labelledBy }: { id?: string; children: ReactNode; className?: string; labelledBy?: string }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cx("relative py-20 sm:py-28", className)}>
      {children}
    </section>
  );
}

export const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;
