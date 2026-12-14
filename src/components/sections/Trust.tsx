import { Ban, Building2, Eye, Package, ShieldCheck, Truck, UserCheck } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { Mascot } from "../Mascot";
import { delay, Eyebrow } from "../ui/primitives";

const stepIcons = [Building2, UserCheck, Eye, Ban];

export function Trust({ t }: { t: Dictionary }) {
  const tr = t.trust;
  return (
    <section aria-labelledby="trust-title" className="relative py-20 sm:py-28">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[32px] bg-[oklch(0.2_0.06_264)] px-6 py-14 text-white sm:px-12 sm:py-20 dark:bg-surface">
          <div aria-hidden className="bg-grid absolute inset-0 opacity-40 [--grid-line:rgb(255_255_255/0.06)]" />
          <div aria-hidden className="anim-aurora absolute -top-32 -right-32 size-[30rem] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--brand)_55%,transparent),transparent_65%)]" />

          <div className="relative grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            <div data-reveal>
              <Eyebrow className="text-[oklch(0.8_0.12_254)]">{tr.eyebrow}</Eyebrow>
              <h2 id="trust-title" className="mt-4 text-3xl leading-[1.1] font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
                {tr.title}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-white/75 sm:text-lg">{tr.subtitle}</p>

              <div className="relative mx-auto mt-10 size-36 sm:mx-0 sm:mt-14 sm:size-44" aria-hidden>
                <span className="anim-halo absolute inset-0 rounded-full border border-white/25" />
                <span className="anim-halo absolute inset-0 rounded-full border border-white/20" style={{ animationDelay: "1.6s" }} />
                <span className="mascot-slot absolute inset-3 grid place-items-center rounded-full bg-[radial-gradient(circle_at_50%_35%,rgb(255_255_255/0.2),rgb(255_255_255/0.05)_70%)] text-white ring-1 ring-white/20">
                  <Mascot state="verified" size={100} className="h-auto w-20 translate-y-1 sm:w-auto drop-shadow-[0_6px_18px_rgb(80_130_255/0.55)]" />
                </span>
                <span className="mascot-alt absolute inset-6 grid place-items-center rounded-full bg-brand shadow-glow">
                  <ShieldCheck className="size-16" strokeWidth={1.5} />
                </span>
              </div>
            </div>

            <div>
              <ol className="relative space-y-3">
                {tr.steps.map((s, i) => {
                  const Icon = stepIcons[i];
                  return (
                    <li key={s.title} data-reveal style={delay(i * 110)} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur transition-colors hover:bg-white/[0.1]">
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10 text-[oklch(0.85_0.1_254)]">
                        <Icon className="size-5" aria-hidden />
                      </span>
                      <div>
                        <h3 className="font-semibold">
                          <span className="mr-2 text-white/50 tabular-nums">0{i + 1}</span>
                          {s.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-white/70">{s.body}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  { icon: Package, title: tr.shippersTitle, body: tr.shippersBody },
                  { icon: Truck, title: tr.carriersTitle, body: tr.carriersBody },
                ].map(({ icon: Icon, title, body }, i) => (
                  <div key={title} data-reveal style={delay(450 + i * 100)} className="rounded-2xl bg-white p-5 text-[oklch(0.2_0.03_262)] dark:bg-background dark:text-foreground">
                    <p className="flex items-center gap-2 font-semibold">
                      <Icon className="size-4 text-brand dark:text-accent" aria-hidden /> {title}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed opacity-75">{body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
