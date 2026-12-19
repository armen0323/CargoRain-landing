"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import "./filter-lens.css";

/**
 * What a filter really does: a magnifier travels over the mess of messages a dispatcher wades through, and whatever
 * it passes over turns into the three loads that actually match — sorted by price. One 7.3 s loop.
 *
 * Drawn imperatively into a fixed 560x440 stage scaled to its container: eighty nodes move every frame, which is no
 * work for React to redo. It never plays off screen, and with reduced motion only the finished frame is drawn.
 */

const STAGE_W = 560;
const STAGE_H = 440;
const LOOP = 7.3;
/** The frame shown when motion is reduced: the three matching loads, revealed and sorted. */
const STILL_AT = 6.2;
/** The three loads that survive the filter. */
const PRICES = [1250, 1100, 1180];

/**
 * The noise: deliberately mixed Armenian / Russian / English, and kept out of the dictionaries — this is what a
 * freight chat looks like in any language. Invented posts, no phone numbers, no real company.
 */
const SNIPS = [
  "Груз Ереван → Тбилиси 20т",
  "Ազատ ֆուռա Գյումրի",
  "Нужна машина Поти",
  "Կա՞ ռեֆ",
  "Тягач свободен",
  "Load Batumi 18t",
  "Բեռ Մոսկվա 20տ",
  "кто свободен?",
  "+",
  "цена?",
  "Լրացված է",
  "Повтор: груз",
];

/** The curve the magnifier sweeps along (Catmull-Rom through these points). */
const PATH: [number, number][] = [
  [90, 360],
  [120, 330],
  [430, 140],
  [330, 330],
  [280, 240],
  [280, 240],
];

/* ---------- maths ---------- */
const clamp = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const P = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
const lerp = (a: number, b: number, x: number) => a + (b - a) * x;
const esc = (s: string) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c] ?? c);

const spline = (p0: number[], p1: number[], p2: number[], p3: number[], t: number) => {
  const t2 = t * t;
  const t3 = t2 * t;
  return [0, 1].map((k) => 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3));
};
const lensAt = (u: number): [number, number] => {
  const n = PATH.length - 3;
  const s = Math.min(n - 1e-6, u * n);
  const i = Math.floor(s);
  const [x, y] = spline(PATH[i], PATH[i + 1], PATH[i + 2], PATH[i + 3], s - i);
  return [x, y];
};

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

type Speck = { e: HTMLElement; rot: number; phase: number; amp: number };

export function FilterLens({ t }: { t: Dictionary }) {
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

    const route = `${t.cities.yerevan} → ${t.cities.tbilisi}`;
    const weight = `20 ${t.common.t}`;
    const bodyType = t.trucks.tent;
    const loadsWord = t.heroAnim.loads;
    const resultsWord = t.film.results;

    let seed = 9;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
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

    const chaos = add("abs chaos", undefined, stage);
    const specks: Speck[] = [];
    for (let i = 0; i < 80; i++) {
      const kind = rnd();
      let e: HTMLElement;
      if (kind < 0.55) {
        e = add("abs bub", esc(SNIPS[i % SNIPS.length]), chaos);
        e.style.width = `${70 + rnd() * 70}px`;
      } else {
        e = add(kind < 0.78 ? "abs ico b" : "abs ico t", undefined, chaos);
      }
      e.style.left = `${-20 + rnd() * 560}px`;
      e.style.top = `${-10 + rnd() * 440}px`;
      specks.push({ e, rot: (rnd() - 0.5) * 36, phase: rnd() * 6.28, amp: 1 + rnd() * 2 });
    }

    const clean = add("abs clean", undefined, stage);
    const chips = add("abs chips", [route, weight, bodyType].map((c) => `<div class="chip">${esc(c)}</div>`).join(""), clean);
    const results = add("abs res", `<strong>3</strong> ${esc(resultsWord)}`, clean);
    const cards = PRICES.map((price) =>
      add(
        "abs lcard",
        `<div class="bx"></div><div><div class="r">${esc(route)}</div><div class="m">${esc(weight)} · ${esc(bodyType)}</div></div>` +
          `<div class="p">$${price.toLocaleString("en-US")}</div>`,
        clean,
      ),
    );
    const lens = add("abs lens", `<div class="handle"></div>`, stage);
    const counter = add("abs counter", "", stage);

    /* ---------- one frame ---------- */
    const render = (time: number) => {
      stage.style.opacity = `${(time < 0.25 ? P(time, 0, 0.25) : 1) * (1 - P(time, 6.7, 7.1))}`;

      // The noise breathes, then gives way once the lens has swept the whole board
      chaos.style.opacity = `${1 - easeInOut(P(time, 4.2, 4.9))}`;
      for (const s of specks) {
        s.e.style.transform = `translate(${Math.sin(time * 2.2 + s.phase) * s.amp}px,${Math.cos(time * 1.8 + s.phase) * s.amp}px) rotate(${s.rot}deg)`;
      }

      // The lens travels its curve, then opens up over the whole board
      const [lx, ly] = lensAt(easeInOut(P(time, 0.5, 3.6)));
      const r = lerp(105, 430, easeInOut(P(time, 4, 4.8)));
      clean.style.clipPath = `circle(${r - 4}px at ${lx}px ${ly}px)`;
      lens.style.width = `${r * 2}px`;
      lens.style.height = `${r * 2}px`;
      set(lens, P(time, 0.3, 0.55) * (1 - P(time, 4, 4.5)), `translate(${lx - r}px,${ly - r}px)`);

      // The three survivors sort themselves by price once they are fully in view
      const order = PRICES.map((_, i) => i);
      const byPrice = [...order].sort((a, b) => PRICES[a] - PRICES[b]);
      const sorting = easeInOut(P(time, 5.1, 5.8));
      cards.forEach((card, i) => {
        card.style.top = `${lerp(196 + order.indexOf(i) * 56, 196 + byPrice.indexOf(i) * 56, sorting)}px`;
        card.querySelector(".p")!.classList.toggle("hl", time >= 5.8);
      });

      const head = P(time, 4.4, 4.9);
      chips.style.opacity = `${0.35 + 0.65 * head}`;
      results.style.opacity = `${head}`;

      const n = Math.round(lerp(128, 3, easeOut(P(time, 1, 4.4))));
      counter.innerHTML = `<strong>${n}</strong>${esc(n === 3 ? resultsWord : loadsWord)}`;
      counter.style.opacity = `${1 - P(time, 4.6, 4.9)}`;
    };

    /* ---------- fit, play, clean up ---------- */
    const fit = () => {
      const s = root.clientWidth / STAGE_W;
      stage.style.transform = `scale(${s})`;
      root.style.setProperty("--cl-s", `${s}`);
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
      <div ref={rootRef} className="cr-lens" role="img" aria-label={t.filterLens.aria}>
        <div ref={stageRef} className="cr-stage-lens" style={{ width: STAGE_W, height: STAGE_H }} />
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
