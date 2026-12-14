import Image from "next/image";
import type { ComponentProps, CSSProperties, ReactNode } from "react";

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");
export { cx };

type ButtonProps = ComponentProps<"a"> & { variant?: "primary" | "secondary" | "ghost" | "inverse"; size?: "md" | "lg" };

const variants = {
  primary: "bg-brand text-white shadow-glow hover:bg-[color-mix(in_oklab,var(--brand)_88%,black)] hover:-translate-y-0.5",
  secondary: "bg-surface text-foreground border border-border-strong hover:border-accent hover:-translate-y-0.5 shadow-soft",
  ghost: "text-foreground hover:bg-surface-2",
  inverse: "bg-white text-brand hover:-translate-y-0.5 shadow-lift",
};
const sizes = { md: "h-10 px-4 text-sm", lg: "h-12 px-6 text-base" };

export function ButtonLink({ variant = "primary", size = "md", className, children, ...rest }: ButtonProps) {
  return (
    <a
      className={cx(
        "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-all duration-200 will-change-transform",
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
      <Image src="/brand-mark.png" alt="" width={32} height={32} priority={priority} className="size-8 rounded-[9px]" />
      <span className="text-lg font-bold tracking-tight">CargoRain</span>
    </span>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cx("inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-accent-strong uppercase", className)}>
      <span className="h-px w-6 bg-accent" aria-hidden />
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
  return (
    <div data-reveal className={cx("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-4 text-3xl leading-[1.1] font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">{title}</h2>
      {subtitle && <p className="mt-5 text-base leading-relaxed text-pretty text-muted sm:text-lg">{subtitle}</p>}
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
