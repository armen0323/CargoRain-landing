"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ARMENIA_OUTLINE } from "@/lib/armenia";
import { project } from "@/lib/geo";
import { mapViews } from "@/lib/routes";
import type { Dictionary } from "@/i18n/dictionaries/en";
import "./compass-radius.css";

/**
 * What "within 50 km" means: a compass stands on the dispatcher's truck, draws the circle, and every load inside it
 * lights up with its distance as the pencil passes. One 7.6 s loop.
 *
 * Drawn imperatively into a fixed 560x440 stage scaled to its container. It never plays off screen, and with reduced
 * motion only the finished frame is drawn.
 */

const STAGE_W = 560;
const STAGE_H = 440;
const LOOP = 7.6;
/** The frame shown when motion is reduced: the circle drawn, the loads inside it lit. */
const STILL_AT = 5.5;

/** The stage is a map of Armenia, whole country in frame: 1 km = 1.45 px, so 50 km is a 72 px circle. */
const VIEW = { lon: 45.02, lat: 40.075 };
const KM_PX = 1.45;
const KM_LON = 111.32 * Math.cos((VIEW.lat * Math.PI) / 180);
const KM_LAT = 110.95;
/** Degrees to stage pixels, flat around the centre of the frame — exact enough over 300 km. */
const place = (lon: number, lat: number): [number, number] => [
  STAGE_W / 2 + (lon - VIEW.lon) * KM_LON * KM_PX,
  STAGE_H / 2 - (lat - VIEW.lat) * KM_LAT * KM_PX,
];

/** The dispatcher's truck stands in Yerevan, so the circle sits in the middle of the country. */
const C0 = place(44.51, 40.18);
const RAD = 50 * KM_PX;
const CIRC = 2 * Math.PI * RAD;

type CityKey = "yer" | "ara" | "apa" | "art" | "gyu" | "spi" | "van" | "ash";
const CITIES: Record<CityKey, [number, number]> = {
  yer: C0,
  ara: place(44.7, 39.83),
  apa: place(44.36, 40.59),
  art: place(43.97, 40.61),
  gyu: place(43.85, 40.79),
  spi: place(44.27, 40.83),
  van: place(44.49, 40.81),
  ash: place(43.88, 41.02),
};
/** Spitak sits 19 km from Vanadzor and Artik 25 km from Gyumri: their labels go the other way. */
const LABEL_LEFT = new Set<CityKey>(["spi", "art"]);

/** Loads across the country; inside or outside the circle is worked out from the distance. */
const LOADS: [number, number][] = [
  place(44.3, 40.25),
  place(44.65, 40.33),
  place(44.72, 40.06),
  place(44.03, 40.15),
  place(44.77, 40.5),
  place(44.7, 39.85),
  place(43.85, 40.79),
  place(44.49, 40.81),
  place(44.95, 40.55),
  place(46.0, 39.75),
  place(46.4, 39.2),
  place(45.15, 40.88),
  place(45.35, 39.76),
  place(44.38, 41.01),
];

/** Armenia's border, drawn on top of the base map so the country reads at a glance. */
const BORDER = `M${ARMENIA_OUTLINE.map(([lon, lat]) => place(lon, lat).map((n) => n.toFixed(1)).join(" ")).join(" L")}Z`;

/**
 * The real base map (public/maps, Natural Earth) under it all, scaled and shifted so its land, water,
 * rivers and roads fall exactly where the towns and the border do.
 */
const VIEWBOX = mapViews.corridor;
const UNITS_PER_LON = project(23, 40).x - project(22, 40).x;
const UNITS_PER_LAT = project(43, 40).y - project(43, 41).y;
const SX = (KM_LON * KM_PX) / UNITS_PER_LON;
const SY = (KM_LAT * KM_PX) / UNITS_PER_LAT;
const VIEW_UNITS = project(VIEW.lon, VIEW.lat);
const MAP = {
  x: STAGE_W / 2 + (VIEWBOX.x - VIEW_UNITS.x) * SX,
  y: STAGE_H / 2 + (VIEWBOX.y - VIEW_UNITS.y) * SY,
  w: VIEWBOX.w * SX,
  h: VIEWBOX.h * SY,
};
const BASEMAP =
  `<image href="/maps/corridor-light.svg" x="${MAP.x}" y="${MAP.y}" width="${MAP.w}" height="${MAP.h}" preserveAspectRatio="none" class="dark:hidden"/>` +
  `<image href="/maps/corridor-dark.svg" x="${MAP.x}" y="${MAP.y}" width="${MAP.w}" height="${MAP.h}" preserveAspectRatio="none" class="hidden dark:block"/>`;

const TRUCK_SVG =
  '<svg width="24" height="20" viewBox="0 0 28 24" style="color:var(--cr-bg)"><path d="M1 5h16v12H1zM18 9h5l4 4v4h-9z" fill="currentColor"/>' +
  '<circle cx="6" cy="19" r="2.6" fill="currentColor"/><circle cx="22" cy="19" r="2.6" fill="currentColor"/></svg>';

/* ---------- maths ---------- */
const clamp = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const P = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
const easeIn = (x: number) => x * x;
const back = (x: number) => {
  const c = 1.70158;
  return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2);
};
const esc = (s: string) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c] ?? c);

const REDUCED = "(prefers-reduced-motion: reduce)";
const watchMotion = (onChange: () => void) => {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const usePrefersReducedMotion = () =>
  useSyncExternalStore(
    watchMotion,
    () => window.matchMedia(REDUCED).matches,
    () => false,
  );

type Load = { box: HTMLElement; km: HTMLElement | null; distance: number; inside: boolean; angle: number };

export function CompassRadius({ t }: { t: Dictionary }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return;

    const c = t.compass;
    const km = t.common.km;
    const name: Record<CityKey, string> = {
      yer: t.cities.yerevan,
      ara: t.cities.ararat,
      gyu: t.cities.gyumri,
      ash: t.cities.ashotsk,
      art: t.cities.artik,
      spi: t.cities.spitak,
      van: t.cities.vanadzor,
      apa: t.cities.aparan,
    };

    const add = (cls: string, html: string | undefined, parent: HTMLElement) => {
      const d = document.createElement("div");
      d.className = cls;
      if (html != null) d.innerHTML = html;
      parent.appendChild(d);
      return d;
    };
    const set = (e: HTMLElement, opacity: number, transform = "") => {
      e.style.opacity = `${opacity}`;
      e.style.transform = transform;
      e.style.visibility = opacity <= 0.001 ? "hidden" : "visible";
    };

    /* ---------- build ---------- */
    stage.replaceChildren();

    const road = (...keys: CityKey[]) => `<path d="M${keys.map((k) => CITIES[k].join(" ")).join(" L")}"/>`;
    stage.insertAdjacentHTML(
      "beforeend",
      `<svg class="abs map" width="560" height="440" viewBox="0 0 560 440">
        <defs>
          <clipPath id="crRadius"><circle cx="${C0[0]}" cy="${C0[1]}" r="${RAD}"/></clipPath>
          <radialGradient id="crVignette" cx="${C0[0] / STAGE_W}" cy="${C0[1] / STAGE_H}" r="0.8">
            <stop offset="42%" stop-color="var(--cr-bg)" stop-opacity="0"/>
            <stop offset="100%" stop-color="var(--cr-bg)" stop-opacity="0.94"/>
          </radialGradient>
        </defs>
        <g id="crBase" class="basemap">${BASEMAP}</g>
        <use href="#crBase" class="basemap-lit" clip-path="url(#crRadius)"/>
        <rect x="0" y="0" width="${STAGE_W}" height="${STAGE_H}" fill="url(#crVignette)"/>
        <path d="${BORDER}" fill="var(--cr-brand)" fill-opacity="0.09" stroke="var(--cr-brand)" stroke-width="2.4" stroke-opacity="0.8" stroke-linejoin="round"/>
        <g stroke="var(--cr-surface)" stroke-width="3.4" stroke-opacity="0.85" fill="none" stroke-linecap="round" stroke-linejoin="round">
          ${road("yer", "apa", "spi", "van")}${road("yer", "art", "gyu")}${road("yer", "ara")}${road("gyu", "ash")}
        </g>
        <circle data-fill cx="${C0[0]}" cy="${C0[1]}" r="${RAD}" fill="var(--cr-accent)" fill-opacity=".10"/>
        <circle data-arc cx="${C0[0]}" cy="${C0[1]}" r="${RAD}" fill="none" stroke="var(--cr-brand)" stroke-width="2.6" stroke-linecap="round"
                stroke-dasharray="${CIRC}" transform="rotate(-90 ${C0[0]} ${C0[1]})"/>
        ${(Object.keys(CITIES) as CityKey[])
          .filter((k) => k !== "yer")
          .map((k) => {
            const left = LABEL_LEFT.has(k);
            return (
              `<circle cx="${CITIES[k][0]}" cy="${CITIES[k][1]}" r="3.5" fill="var(--cr-border-strong)" stroke="var(--cr-surface)" stroke-width="1.5"/>` +
              `<text class="city" text-anchor="${left ? "end" : "start"}" x="${CITIES[k][0] + (left ? -7 : 7)}" y="${CITIES[k][1] - 6}">${esc(name[k])}</text>`
            );
          })
          .join("")}
        <text class="city" x="${C0[0] - 62}" y="${C0[1] + 32}" style="font-weight:800;fill:var(--cr-fg)">${esc(name.yer)}</text>
      </svg>`,
    );
    const arc = stage.querySelector<SVGCircleElement>("[data-arc]")!;
    const fill = stage.querySelector<SVGCircleElement>("[data-fill]")!;

    const loads: Load[] = LOADS.map(([x, y]) => {
      const distance = Math.hypot(x - C0[0], y - C0[1]);
      const inside = distance <= RAD - 6;
      const box = add("abs box", undefined, stage);
      box.style.left = `${x - 11}px`;
      box.style.top = `${y - 9}px`;
      let kmTag: HTMLElement | null = null;
      if (inside) {
        kmTag = add("abs km", `${Math.max(5, Math.round(distance / KM_PX / 5) * 5)} ${esc(km)}`, stage);
        kmTag.style.left = `${x - 16}px`;
        kmTag.style.top = `${y + 11}px`;
      }
      return { box, km: kmTag, distance, inside, angle: (Math.atan2(y - C0[1], x - C0[0]) + Math.PI / 2 + 2 * Math.PI) % (2 * Math.PI) };
    });

    const truck = add("abs truck", TRUCK_SVG, stage);
    truck.style.left = `${C0[0] - 20}px`;
    truck.style.top = `${C0[1] - 20}px`;
    const counter = add("abs counter", "", stage);

    // The compass itself, in its own layer above the map
    stage.insertAdjacentHTML(
      "beforeend",
      `<svg class="abs" data-compass style="left:0;top:0;z-index:8" width="560" height="440" viewBox="0 0 560 440">
        <line data-leg stroke="var(--cr-fg)" stroke-width="7" stroke-linecap="round"/>
        <line data-pencil stroke="var(--cr-muted)" stroke-width="7" stroke-linecap="round"/>
        <polygon data-tip fill="var(--cr-accent)" stroke="var(--cr-brand)" stroke-width="1"/>
        <circle data-needle r="3" fill="var(--cr-fg)"/>
        <rect data-knob width="12" height="22" rx="5" fill="var(--cr-fg)"/>
        <circle data-hinge r="9" fill="var(--cr-fg)"/><circle data-hinge-dot r="3.5" fill="var(--cr-bg)"/>
      </svg>`,
    );
    const pick = <T extends Element>(name: string) => stage.querySelector<T>(`[data-${name}]`)!;
    const compass = pick<SVGSVGElement>("compass");
    const leg = pick<SVGLineElement>("leg");
    const pencil = pick<SVGLineElement>("pencil");
    const tip = pick<SVGPolygonElement>("tip");
    const needle = pick<SVGCircleElement>("needle");
    const knob = pick<SVGRectElement>("knob");
    const hinge = pick<SVGCircleElement>("hinge");
    const hingeDot = pick<SVGCircleElement>("hinge-dot");
    const label = add("abs rlabel", `50 ${esc(km)}`, stage);

    /** Places the two legs: the needle stands on the truck, the pencil sits at `theta` on the circle. */
    const placeCompass = (theta: number, lift: number) => {
      const a = theta - Math.PI / 2;
      const pivot: [number, number] = [C0[0], C0[1] - lift];
      const pen: [number, number] = [C0[0] + RAD * Math.cos(a), C0[1] + RAD * Math.sin(a) - lift];
      const mid: [number, number] = [(pivot[0] + pen[0]) / 2, (pivot[1] + pen[1]) / 2];
      const dir = [pen[0] - pivot[0], pen[1] - pivot[1]];
      const len = Math.hypot(dir[0], dir[1]);
      const normal = [dir[1] / len, -dir[0] / len];
      const side = normal[1] > 0 ? -1 : 1; // the hinge always stays above the legs
      const h = 118;
      const hingeAt: [number, number] = [mid[0] + normal[0] * h * side, mid[1] + normal[1] * h * side];

      const line = (e: SVGLineElement, p: number[], q: number[]) => {
        e.setAttribute("x1", `${p[0]}`);
        e.setAttribute("y1", `${p[1]}`);
        e.setAttribute("x2", `${q[0]}`);
        e.setAttribute("y2", `${q[1]}`);
      };
      line(leg, hingeAt, pivot);

      // The pencil leg stops short and ends in a drawn tip
      const v = [pen[0] - hingeAt[0], pen[1] - hingeAt[1]];
      const vl = Math.hypot(v[0], v[1]);
      const u = [v[0] / vl, v[1] / vl];
      const end = [pen[0] - u[0] * 14, pen[1] - u[1] * 14];
      line(pencil, hingeAt, end);
      const across = [-u[1], u[0]];
      tip.setAttribute("points", `${end[0] + across[0] * 5},${end[1] + across[1] * 5} ${end[0] - across[0] * 5},${end[1] - across[1] * 5} ${pen[0]},${pen[1]}`);

      needle.setAttribute("cx", `${pivot[0]}`);
      needle.setAttribute("cy", `${pivot[1]}`);
      for (const e of [hinge, hingeDot]) {
        e.setAttribute("cx", `${hingeAt[0]}`);
        e.setAttribute("cy", `${hingeAt[1]}`);
      }
      knob.setAttribute("x", `${hingeAt[0] - 6}`);
      knob.setAttribute("y", `${hingeAt[1] - 28}`);
      knob.setAttribute("transform", `rotate(${(Math.atan2(hingeAt[1] - mid[1], hingeAt[0] - mid[0]) * 180) / Math.PI + 90} ${hingeAt[0]} ${hingeAt[1]})`);
    };

    /* ---------- one frame ---------- */
    const render = (time: number) => {
      stage.style.opacity = `${(time < 0.25 ? P(time, 0, 0.25) : 1) * (1 - P(time, 7, 7.4))}`;

      // The compass drops in, draws the full circle, then lifts away and leaves the area behind
      const enter = easeOut(P(time, 0.4, 1));
      const leave = easeIn(P(time, 3.8, 4.4));
      const sweep = easeInOut(P(time, 1.15, 3.6));
      const theta = sweep * 2 * Math.PI;
      placeCompass(theta, (1 - enter) * 60 + leave * 80);
      compass.style.opacity = `${P(time, 0.4, 0.7) * (1 - leave)}`;
      arc.style.strokeDashoffset = `${CIRC * (1 - sweep)}`;
      fill.setAttribute("opacity", `${easeOut(P(time, 3.6, 4.2))}`);

      // A load lights up the moment the pencil passes its bearing
      let inside = 0;
      for (const l of loads) {
        const on = l.inside && theta >= l.angle;
        if (on) inside++;
        const lit = Math.min(time, 1.15 + (l.angle / (2 * Math.PI)) * 2.45);
        l.box.classList.toggle("lit", on);
        l.box.style.transform = on ? `scale(${1 + 0.35 * Math.sin(Math.PI * P(time, lit, lit + 0.35))})` : "";
        if (l.km) set(l.km, on ? P(time, lit + 0.15, lit + 0.35) : 0, `translateY(${on ? (1 - back(P(time, lit, lit + 0.3))) * 6 : 0}px)`);
        if (!l.inside) l.box.style.opacity = time > 4.2 ? "0.45" : "1";
      }
      counter.innerHTML = `<strong>${inside}</strong>${esc(time > 3.7 ? c.within : c.near)}`;

      const pop = back(P(time, 4.2, 4.55));
      label.style.left = `${C0[0] + RAD * 0.71 - 20}px`;
      label.style.top = `${C0[1] - RAD * 0.71 - 24}px`;
      set(label, P(time, 4.2, 4.3), `scale(${0.6 + 0.4 * pop})`);
    };

    /* ---------- fit, play, clean up ---------- */
    const fit = () => {
      const s = root.clientWidth / STAGE_W;
      stage.style.transform = `scale(${s})`;
      root.style.setProperty("--cc-s", `${s}`);
    };
    fit();
    const resize = new ResizeObserver(fit);
    resize.observe(root);

    if (reduce) {
      render(STILL_AT);
      return () => {
        resize.disconnect();
        stage.replaceChildren();
      };
    }

    let onScreen = true;
    const seen = new IntersectionObserver((entries) => {
      onScreen = entries[0].isIntersecting;
    });
    seen.observe(root);

    let frameId = 0;
    let last = performance.now();
    let elapsed = 0;
    render(0);
    const frame = (now: number) => {
      const dt = now - last;
      last = now;
      if (!pausedRef.current && onScreen) {
        elapsed = (elapsed + dt / 1000) % LOOP;
        render(elapsed);
      }
      frameId = requestAnimationFrame(frame);
    };
    frameId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(frameId);
      resize.disconnect();
      seen.disconnect();
      stage.replaceChildren();
    };
  }, [t, reduce]);

  return (
    <div>
      <div ref={rootRef} className="cr-compass" role="img" aria-label={t.compass.aria}>
        <div ref={stageRef} className="cr-stage-compass" style={{ width: STAGE_W, height: STAGE_H }} />
      </div>
      {!reduce && (
        <div className="mt-3 flex justify-center">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex h-9 items-center gap-2 rounded-full border border-border bg-surface px-3.5 text-xs font-semibold text-muted shadow-soft transition-colors hover:text-foreground"
            aria-pressed={paused}
          >
            {paused ? <Play className="size-3.5" fill="currentColor" aria-hidden /> : <Pause className="size-3.5" fill="currentColor" aria-hidden />}
            {paused ? t.film.play : t.film.pause}
          </button>
        </div>
      )}
    </div>
  );
}
