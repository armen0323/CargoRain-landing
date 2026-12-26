import { Check, X } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { photos } from "@/lib/photos";
import { Photo } from "../ui/Photo";
import { SectionHeading } from "../ui/primitives";

/**
 * The problem, on CargoRain's own poster.
 *
 * It used to be two rounded cards side by side - the before/after block every SaaS page ships, drawn with
 * 24px corners on a site whose own corner is 2px - and it stood 1455px tall, so nobody could hold the
 * before and the after in one look.
 *
 * The poster carries the scene now: the dispatcher buried in his chat groups, the tablet beside him. The
 * board rows are not laid over the picture - they sit inside the tablet's own screen, in the frame the
 * poster leaves for them, so they read as what that tablet is showing. The numbers below hold that
 * placement: percentages of the poster, measured off the file, so the rows keep their seat at every width.
 */
const SCREEN = {
  /** The card list inside the tablet: x 1005-1585, y 505-830 of the 1672x941 poster. */
  left: "59.6%",
  right: "3.2%",
  top: "52.9%",
  bottom: "10.6%",
  /** The tablet is held at a slight angle, and the cards on it run with it. */
  tilt: "1.05deg",
};

/**
 * The message line inside each of the five notification cards the poster draws, measured off the file the
 * same way. The cards keep their app icons, their group names and their unread badges; what they are
 * saying is ours, and stays editable.
 */
/**
 * The unread badges. The poster paints five that add up to 236, which is not what a dispatcher's morning
 * looks like; ours sit on top of them and add up past a thousand, which is what the count below says.
 */
const BADGES = [
  { x: "22.91%", y: "20.46%", n: "412" },
  { x: "19.89%", y: "33.32%", n: "287" },
  { x: "17.76%", y: "44.95%", n: "164" },
  { x: "55.50%", y: "20.40%", n: "93" },
  { x: "57.78%", y: "32.31%", n: "58" },
];

const CHATS = [
  { left: "9.5%", top: "24.5%", width: "11.3%" },
  { left: "6.2%", top: "36.5%", width: "13.9%" },
  { left: "2.3%", top: "49.2%", width: "13.3%" },
  { left: "42.6%", top: "23.9%", width: "12.9%" },
  { left: "45.8%", top: "36.7%", width: "12.4%" },
];

export function Problem({ t }: { t: Dictionary }) {
  const p = t.problem;
  const rows: [string, string, string, string][] = [
    [t.cities.yerevan, t.cities.moscow, `20 ${t.common.t} · ${t.trucks.tent}`, "$2 400"],
    [t.cities.gyumri, t.cities.tbilisi, `12 ${t.common.t} · ${t.trucks.reefer}`, "$450"],
    [t.cities.yerevan, t.cities.krasnodar, `22 ${t.common.t} · ${t.trucks.flatbed}`, "$1 300"],
  ];

  return (
    <section aria-labelledby="problem-title" className="relative py-12">
      <div className="container-x">
        <SectionHeading eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} />
        <span id="problem-title" className="sr-only">
          {p.title}
        </span>

        <div data-reveal className="relative mt-6 aspect-[1672/941] w-full [container-type:inline-size]">
          <Photo
            src={photos.problemPoster}
            sizes="(min-width: 1024px) 1100px, 100vw"
            position="absolute"
            className="inset-0 rounded-card border border-border"
            dim="dark:brightness-[0.92]"
          />

          {/* What those chat groups are saying */}
          {p.chats.slice(0, CHATS.length).map((msg, i) => (
            <span
              key={msg}
              aria-hidden
              className="absolute flex items-center overflow-hidden bg-white/82 text-[clamp(7px,0.98cqw,15px)] leading-none text-[#4b5563] backdrop-blur-[3px] [filter:blur(0.3px)]"
              style={{ ...CHATS[i], height: "2.7%" }}
            >
              <span className="truncate">{msg}</span>
            </span>
          ))}

          {/* How many are waiting in each */}
          {BADGES.map((b) => (
            <span
              key={b.n}
              aria-hidden
              className="absolute flex h-[3.2%] min-w-[2.3%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#e8394a] px-[0.45cqw] text-[clamp(6px,0.8cqw,13px)] leading-none font-bold text-white shadow-[0_0.1cqw_0.35cqw_rgba(130,20,32,0.4)] [filter:blur(0.25px)]"
              style={{ left: b.x, top: b.y }}
            >
              {b.n}
            </span>
          ))}

          {/* How much of it is waiting */}
          <p
            aria-hidden
            className="absolute flex items-baseline gap-[0.6cqw] text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.55)]"
            style={{ left: "8.3%", top: "55%" }}
          >
            <span className="data text-[clamp(13px,2.2cqw,34px)] leading-none font-bold tabular-nums">999+</span>
            <span className="text-[clamp(7px,0.95cqw,15px)] leading-none">{p.unread}</span>
          </p>

          {/* What that tablet is showing: our own board, in the poster's own frame */}
          <div
            aria-hidden
            className="absolute flex flex-col justify-between [filter:blur(0.35px)_saturate(0.98)]"
            style={{
              left: SCREEN.left,
              right: SCREEN.right,
              top: SCREEN.top,
              bottom: SCREEN.bottom,
              transform: `perspective(900px) rotateY(1.6deg) rotate(${SCREEN.tilt})`,
              transformOrigin: "left center",
            }}
          >
            {rows.map(([from, to, meta, price], i) => (
              <div
                key={i}
                className={`wait-reveal anim-pop relative flex h-[30%] items-center gap-[3%] overflow-hidden rounded-[1cqw] bg-[linear-gradient(168deg,#ffffff_0%,#f3f7ff_62%,#e9f0fc_100%)] px-[3.5%] ${i === 0 ? "shadow-[0_0_0_0.17cqw_#3b7bff,0_0.2cqw_0.8cqw_rgba(26,58,120,0.16)]" : "shadow-[0_0.2cqw_0.8cqw_rgba(26,58,120,0.16)]"}`}
                style={{ animationDelay: `${300 + i * 180}ms` }}
              >
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[clamp(9px,1.15cqw,17px)] leading-tight font-bold text-[#13203a]">
                    {from} → {to}
                  </span>
                  <span className="mt-[0.3cqw] block truncate text-[clamp(7px,0.85cqw,13px)] leading-tight text-[#5d6c86]">
                    {meta}
                  </span>
                </span>
                <span className="data shrink-0 rounded-full bg-[linear-gradient(180deg,#2c6bff,#1046e0)] px-[0.9cqw] py-[0.35cqw] text-[clamp(8px,0.95cqw,14px)] font-bold text-white tabular-nums shadow-[0_0.15cqw_0.5cqw_rgba(16,70,224,0.35)]">
                  {price}
                </span>
                <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(112deg,rgba(255,255,255,0.5)_0%,rgba(255,255,255,0)_26%,rgba(140,178,255,0.1)_72%,rgba(255,255,255,0.32)_100%)]" />
              </div>
            ))}
          </div>
        </div>

        {/* The two readings of that day, facing each other across one rule */}
        <div className="mt-5 grid gap-x-10 border-t border-border pt-4 sm:grid-cols-2">
          <div>
            <p className="mb-1.5 text-[11px] font-bold tracking-wider text-danger uppercase">{p.beforeLabel}</p>
            <ul>
            {p.before.map((item) => (
              <li key={item} className="flex gap-2.5 py-1 text-[13px] text-muted">
                <X className="mt-0.5 size-3.5 shrink-0 text-danger" strokeWidth={3} aria-hidden />
                <span className="line-through decoration-border-strong/40">{item}</span>
              </li>
            ))}
            </ul>
          </div>
          <div className="mt-4 sm:mt-0 sm:border-l sm:border-border sm:pl-10">
            <p className="mb-1.5 text-[11px] font-bold tracking-wider uppercase">{p.afterLabel}</p>
            <ul>
            {p.after.map((item) => (
              <li key={item} className="flex gap-2.5 py-1 text-[13px]">
                <Check className="mt-0.5 size-3.5 shrink-0 text-accent" strokeWidth={3} aria-hidden />
                {item}
              </li>
            ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
