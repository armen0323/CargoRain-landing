import { useId } from "react";
import { cx } from "./ui/primitives";

export type MascotState = "greeting" | "found" | "verified" | "sleep";

type MascotProps = {
  state?: MascotState;
  size?: number;
  className?: string;
  /** Pass when the mascot carries meaning; without it the mascot is decorative and hidden from screen readers. */
  title?: string;
};

/** The brand's map-pin silhouette (viewBox 0 0 120 140). */
const PIN = "M60 126 C47 110 20 90 20 60 A40 40 0 1 1 100 60 C100 90 73 110 60 126 Z";

const BRAND = "#0041ff";
const MATCH = "#22d3ee"; // electric cyan, used only for the "match found" accent
const VERIFIED = "#12a150";

/**
 * CargoRain mascot: a calm, precise dispatcher built on the map-pin mark.
 * One state per product moment:
 * - greeting: ready on the board (radar arcs, attentive pill eyes)
 * - found: smart match within the radius (cyan match ring + route, focused eyes)
 * - verified: company checked by the CargoRain team (emerald badge)
 * - sleep: quiet hours / alert cap (resting eyes, soft "z")
 * Pure SVG + CSS (see `.mascot*` in globals.css); motion is disabled under prefers-reduced-motion.
 */
export function Mascot({ state = "greeting", size = 96, className, title }: MascotProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const ids = {
    body: `mascot-body-${uid}`,
    glass: `mascot-glass-${uid}`,
    rim: `mascot-rim-${uid}`,
    visor: `mascot-visor-${uid}`,
    glow: `mascot-glow-${uid}`,
  };
  const asleep = state === "sleep";
  const found = state === "found";

  return (
    <svg
      viewBox="0 0 120 140"
      width={size}
      height={(size * 140) / 120}
      className={cx("mascot shrink-0 overflow-visible", `mascot--${state}`, className)}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <defs>
        <linearGradient id={ids.body} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="#3b7bff" />
          <stop offset="0.5" stopColor={BRAND} />
          <stop offset="1" stopColor="#002fb8" />
        </linearGradient>
        {/* glass highlight: a soft sheen on the upper-left of the pin */}
        <radialGradient id={ids.glass} cx="0.3" cy="0.18" r="0.55">
          <stop offset="0" stopColor="#fff" stopOpacity="0.42" />
          <stop offset="0.6" stopColor="#fff" stopOpacity="0.06" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={ids.rim} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.08" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={ids.visor} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#001466" stopOpacity="0.55" />
          <stop offset="1" stopColor="#001466" stopOpacity="0.3" />
        </linearGradient>
        <filter id={ids.glow} x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="2.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* ground shadow */}
      <ellipse className="mascot-shadow" cx="60" cy="133" rx="19" ry="3.6" fill="currentColor" opacity="0.14" />

      {/* found: dashed match radius + route to the matched load (behind the pin) */}
      {found && (
        <g className="mascot-match" fill="none" strokeLinecap="round">
          <path className="mascot-route" d="M86 38 C94 30 98 26 101 22" stroke={MATCH} strokeWidth="3" strokeDasharray="2 6" />
          <circle className="mascot-ring" cx="104" cy="17" r="11" stroke={MATCH} strokeWidth="1.6" strokeDasharray="3 4" opacity="0.6" />
          {/* radar ping from the matched load */}
          <circle className="mascot-ping" cx="104" cy="17" r="4.5" stroke={MATCH} strokeWidth="1.5" />
          <circle className="mascot-ping mascot-ping--2" cx="104" cy="17" r="4.5" stroke={MATCH} strokeWidth="1.5" />
          <circle cx="104" cy="17" r="4.2" fill={MATCH} />
          <circle cx="104" cy="17" r="1.8" fill="#fff" />
        </g>
      )}

      <g className="mascot-body">
        {/* greeting: radar signal arcs */}
        {state === "greeting" && (
          <g fill="none" stroke={BRAND} strokeLinecap="round">
            <path className="mascot-wave" d="M50 11 A14 14 0 0 1 70 11" strokeWidth="3" />
            <path className="mascot-wave mascot-wave--2" d="M43 4 A24 24 0 0 1 77 4" strokeWidth="2.5" opacity="0.55" />
          </g>
        )}

        {/* pin: body, glass sheen, crisp rim light */}
        <path d={PIN} fill={`url(#${ids.body})`} />
        <path d={PIN} fill={`url(#${ids.glass})`} opacity={asleep ? 0.45 : 1} />
        <path d={PIN} fill="none" stroke={`url(#${ids.rim})`} strokeWidth="1.4" />

        {/* visor: a tinted glass band that frames the eyes */}
        <rect x="33" y="42" width="54" height="30" rx="15" fill={`url(#${ids.visor})`} opacity={asleep ? 0.6 : 1} />

        {/* eyes */}
        {asleep ? (
          <g fill="#fff" opacity="0.8">
            <rect x="42" y="57.5" width="12" height="3" rx="1.5" />
            <rect x="66" y="57.5" width="12" height="3" rx="1.5" />
          </g>
        ) : (
          <g className="mascot-eyes" fill={found ? MATCH : "#fff"} filter={`url(#${ids.glow})`}>
            {found ? (
              // focused: shorter bars, locked on
              <>
                <rect x="46" y="52" width="6" height="11" rx="3" />
                <rect x="68" y="52" width="6" height="11" rx="3" />
              </>
            ) : (
              <>
                <rect x="46" y="49" width="6" height="16" rx="3" />
                <rect x="68" y="49" width="6" height="16" rx="3" />
              </>
            )}
          </g>
        )}

        {/* mouth: a fine route arc, like a short lane on the map; almost flat and dimmer while resting */}
        <path
          className="mascot-mouth"
          d={asleep ? "M55.5 84 Q60 85.6 64.5 84" : found ? "M53 82.5 Q60 86.8 67 82.5" : "M54 83 Q60 86 66 83"}
          fill="none"
          stroke="#fff"
          strokeWidth={asleep ? 1.8 : 2.2}
          strokeLinecap="round"
          opacity={asleep ? 0.45 : 0.85}
        />

        {/* verified: emerald badge on the lower right */}
        {state === "verified" && (
          <g className="mascot-badge">
            <circle cx="91" cy="101" r="14" fill="#fff" />
            <circle cx="91" cy="101" r="10.5" fill={VERIFIED} />
            <path d="M86.2 101.4 L89.6 104.8 L96 98" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
      </g>

      {/* sleep: one quiet "z" */}
      {asleep && (
        <text className="mascot-z" x="90" y="28" fontSize="15" fontWeight="600" fill="currentColor" fontFamily="inherit">
          z
        </text>
      )}
    </svg>
  );
}
