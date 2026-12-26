"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { ARMENIA_OUTLINE } from "@/lib/armenia";
import { type CityKey as GeoCity, cityPoint, project } from "@/lib/geo";
import { mapViews } from "@/lib/routes";
import "./hero-animation.css";

/**
 * The opening film: hundreds of chat messages swirl into one clean load, which becomes the CargoRain board — filtered,
 * on the map, and pushed to a dispatcher's phone. One 14.6 s loop.
 *
 * It is drawn imperatively into a fixed 960x600 stage that is scaled to the container, because every frame moves
 * dozens of nodes: React state per frame would re-render the whole tree sixty times a second for nothing.
 *
 * It never plays while off screen, and never at all when the visitor asked for reduced motion — then a single still
 * frame is drawn. A visible pause button is required for anything that moves for more than five seconds (WCAG 2.2.2).
 */

const STAGE_W = 960;
const STAGE_H = 600;
/** Length of one loop, in seconds. Every time below is a point inside it. */
const LOOP = 14.6;
/** Where the bubbles swirl into, in stage coordinates. */
const CX = 480;
const CY = 322;
/** The frame shown when motion is reduced: the finished board with the push notification. */
const STILL_AT = 12.2;

/**
 * The chat noise. Deliberately mixed Armenian / Russian / English and left out of the dictionaries: this is what a
 * real freight group looks like in any language, and translating it would make it look staged. Senders are invented
 * first names, the posts carry no phone numbers and no real company.
 */
const MSGS = [
  "Груз Ереван → Тбилиси, 20т, тент, срочно",
  "Ազատ ֆուռա Գյումրիում, վաղը առավոտ",
  "Нужна машина Арарат → Поти 22т",
  "Կա՞ ազատ ռեֆ Վրաստանի ուղղությամբ",
  "Свободный тягач 13.6м, Ереван",
  "Load Yerevan → Batumi 18t, tent",
  "Բեռ Երևան → Մոսկվա 20տ, 2800$",
  "кто свободен завтра?",
  "Այս բեռը դեռ ակտուա՞լ է",
  "Реф 10т, Ереван → Верхний Ларс",
  "уже нашли, спасибо",
  "Повтор: груз Ереван → Тбилиси 20т",
  "Free truck Gyumri, 2 days",
  "Բեռ Արտաշատ → Փոթի, 22տ",
  "цена?",
  "Լրացված է",
  "Нужен тент на завтра, Армавир",
  "Մեքենա կա՞ Բաթումի",
  "Груз 5т, сборный, Ванадзор",
  "Ֆուռա ենք փնտրում, շտապ",
];
const NAMES = ["Արամ", "Сергей", "Լիլիթ", "Гор", "Anna", "Давид", "Նարեկ", "Ирина", "Տիգրան", "Armen"];
const GROUPS = ["Cargo · Group", "Ֆուռաներ ՀՀ", "Грузы Кавказ", "Logistics AM", "Բեռներ 24/7", "Перевозки ЕАЭС"];

type CityKey = "yer" | "tbs" | "gyu" | "bat" | "ara" | "pot";
/** The country the app prints after each city. */
const COUNTRY: Record<CityKey, string> = { yer: "AM", gyu: "AM", ara: "AM", tbs: "GE", bat: "GE", pot: "GE" };
/**
 * The board rows. They carry what the app's own card carries - when it went up and for which day, the route
 * with its countries, the price, the sizes, and whose load it is - because a visitor who has the app open
 * has to recognise this row as the one they already read.
 */
type Row = {
  from: CityKey; to: CityKey;
  /** Days since it went up, and the day it is wanted for */
  posted: number; date: string;
  volume: number; /** kilograms, as the app shows them */ weight: number;
  /** Index into the three body types */ body: number;
  load: "FTL" | "LTL"; distance: number; price: string; company: string;
  /** Whether it survives the filter */ match: boolean;
};
const CARDS: Row[] = [
  { from: "yer", to: "tbs", posted: 1, date: "28.12", volume: 86, weight: 20000, body: 0, load: "FTL", distance: 277, price: "$1,200", company: "Vector Trans", match: true },
  { from: "gyu", to: "bat", posted: 6, date: "26.12", volume: 45, weight: 12000, body: 1, load: "LTL", distance: 380, price: "$950", company: "Meridian Cargo", match: false },
  { from: "yer", to: "tbs", posted: 2, date: "27.12", volume: 72, weight: 18000, body: 0, load: "FTL", distance: 277, price: "$1,100", company: "Northline Logistics", match: true },
  { from: "yer", to: "tbs", posted: 3, date: "29.12", volume: 90, weight: 20000, body: 2, load: "FTL", distance: 277, price: "$1,250", company: "Delta Freight", match: true },
];
/*
 * The map panel, on real geography.
 *
 * It used to be a pale blob with six dots dropped on it by eye - a drawing of a map rather than a map, and
 * the one part of this film a dispatcher could tell was invented. The project already carries proper base
 * maps and a projection, so the panel now uses them: the same corridor map the filter and radius demos
 * stand on, with every city where it actually is.
 *
 * The window is framed on Armenia itself, and Armenia's own border is drawn over the base map, because the
 * base maps carry no country lines: without it a close view is just pale land and the country cannot be
 * told apart. The phone covers the right of the panel from x=226, so the country is centred in the strip
 * that stays visible. Batumi and Poti fall outside that frame and are left off the map - they still ride
 * the board rows, where they belong.
 */
const PANEL_W = 410;
const PANEL_H = 424;
/** The middle of Armenia, in projection units: the frame is hung on it. */
const ARMENIA_MID = { x: 396.95, y: 512.15 };
/** Panel pixels per projection unit. Equal in both axes, so nothing is stretched. */
const MAP_SCALE = 3.8;
/** The part of the panel the phone does not cover. */
const VISIBLE_W = 226;
/** The slice of the projection the panel shows, in projection units. */
const WINDOW = {
  x: ARMENIA_MID.x - VISIBLE_W / 2 / MAP_SCALE,
  y: ARMENIA_MID.y - PANEL_H / 2 / MAP_SCALE,
  w: PANEL_W / MAP_SCALE,
  h: PANEL_H / MAP_SCALE,
};
const SX = MAP_SCALE;
const SY = MAP_SCALE;
const onPanelXY = (x: number, y: number): [number, number] => [(x - WINDOW.x) * SX, (y - WINDOW.y) * SY];
const onPanel = (city: GeoCity): [number, number] => {
  const p = cityPoint(city);
  return onPanelXY(p.x, p.y);
};

const PTS: Record<CityKey, [number, number]> = {
  pot: onPanel('poti'), bat: onPanel('batumi'), tbs: onPanel('tbilisi'),
  gyu: onPanel('gyumri'), yer: onPanel('yerevan'), ara: onPanel('ararat'),
};
/** The cities that fall inside the frame, in the order they are drawn. */
const MAP_CITIES: CityKey[] = ['gyu', 'tbs', 'yer', 'ara'];

/** Armenia's border, projected onto the panel. */
const BORDER = `M${ARMENIA_OUTLINE.map(([lon, lat]) => {
  const p = project(lon, lat);
  return onPanelXY(p.x, p.y).map((n) => n.toFixed(1)).join(' ');
}).join(' L')}Z`;

/** The base map itself, placed so its own projection lines up with the points above. */
const MAP_VIEW = mapViews.corridor;
const BASEMAP = (() => {
  const [x, y] = onPanelXY(MAP_VIEW.x, MAP_VIEW.y);
  const w = MAP_VIEW.w * SX;
  const h = MAP_VIEW.h * SY;
  return (
    `<image href="/maps/corridor-light.svg" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none" class="dark:hidden"/>` +
    `<image href="/maps/corridor-dark.svg" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none" class="hidden dark:block"/>`
  );
})();

/**
 * The marks the row is drawn with: the same lucide icons the app's own card uses, and the ringed dot it
 * draws by hand for the place a load starts from.
 */
const stroke = (viewBox: string, d: string) =>
  `<svg viewBox="${viewBox}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const CLOCK_ICON = stroke("0 0 24 24", '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 1.8"/>');
const CAL_ICON = stroke("0 0 24 24", '<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M8 3v4M16 3v4M3 10h18"/>');
const DOT_ICON = stroke("0 0 16 16", '<circle cx="8" cy="8" r="3"/><path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2"/>');
const PIN_ICON = stroke("0 0 24 24", '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="2.8"/>');
/** Thousands split by a space, the way the app prints them. */
const fmt = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

/** The foot of the lock screen: the two buttons iOS keeps there, and the home bar. */
const DOCK =
  '<div class="dock">' +
  '<span>' + stroke("0 0 24 24", '<path d="M9 3h6v4l-1.5 2v12h-3V9L9 7z"/>') + '</span>' +
  '<span>' + stroke("0 0 24 24", '<path d="M3 8.5A1.5 1.5 0 0 1 4.5 7h2.3l1.4-2h7.6l1.4 2h2.3A1.5 1.5 0 0 1 21 8.5v9A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5z"/><circle cx="12" cy="13" r="3.4"/>') + '</span>' +
  '</div><div class="home"></div>';

/* ---------- maths ---------- */
const clamp = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
/** Progress of `t` between two moments of the loop, 0 → 1. */
const P = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
const back = (x: number) => {
  const c = 1.70158;
  return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2);
};
const lerp = (a: number, b: number, x: number) => a + (b - a) * x;
const esc = (s: string) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c] ?? c);

const REDUCED = "(prefers-reduced-motion: reduce)";
const watchMotion = (onChange: () => void) => {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
/** Whether this visitor asked their system for less motion. Server-side we assume they did not. */
const usePrefersReducedMotion = () =>
  useSyncExternalStore(
    watchMotion,
    () => window.matchMedia(REDUCED).matches,
    () => false,
  );

type Flyer = { e: HTMLElement; x: number; y: number; w: number; h: number; appear: number; start: number; chat: boolean };
type Card = { e: HTMLElement; match: boolean; tag: HTMLElement | null };

export function HeroAnimation({ t }: { t: Dictionary }) {
  const heroRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const hero = heroRef.current;
    const stage = stageRef.current;
    if (!hero || !stage) return;

    const a = t.heroAnim;
    const city: Record<CityKey, string> = {
      yer: t.cities.yerevan,
      tbs: t.cities.tbilisi,
      gyu: t.cities.gyumri,
      bat: t.cities.batumi,
      ara: t.cities.ararat,
      pot: t.cities.poti,
    };
    const body = [t.trucks.tent, t.trucks.reefer, t.trucks.box];
    const unit = t.common.t;

    /* A fixed pseudo-random sequence: the scene must look the same on the server-rendered reload and on every visit. */
    let seed = 7;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const add = (cls: string, html?: string, parent: HTMLElement = stage) => {
      const d = document.createElement("div");
      d.className = cls;
      if (html != null) d.innerHTML = html;
      parent.appendChild(d);
      return d;
    };

    /* ---------- build the scene ---------- */
    stage.replaceChildren();

    const glow = add("abs glow");
    const cap1 = add("abs caption", `${esc(a.cap1)}<small>${esc(a.cap1sub)}</small>`);
    const cap2 = add("abs caption", esc(a.cap2));
    const cap3 = add("abs caption", `${esc(a.cap3)}<small>${esc(a.cap3sub)}</small>`);

    const chat = add(
      "abs chat",
      `<div class="chat-head"><div class="avatar"></div><div><div class="chat-title">${esc(a.group)}</div>` +
        `<div class="chat-sub">${esc(a.members)}</div></div><div class="badge">0</div></div>` +
        `<div class="chat-body"><div class="chat-list"></div></div>`,
    );
    const badge = chat.querySelector<HTMLElement>(".badge")!;
    const list = chat.querySelector<HTMLElement>(".chat-list")!;
    const chatBody = chat.querySelector<HTMLElement>(".chat-body")!;
    for (let i = 0; i < 44; i++) {
      const mine = rnd() < 0.28;
      const w = 170 + Math.round(rnd() * 120);
      const m = add("msg" + (mine ? " me" : ""), `<b>${esc(NAMES[i % NAMES.length])}</b>${esc(MSGS[(i * 7) % MSGS.length])}`, list);
      m.style.width = `${w}px`;
      m.style.top = `${i * 48 + 10}px`;
      m.style.left = mine ? `${360 - 12 - w}px` : "12px";
    }

    // Notifications popping up around the chat, and bubbles rising out of it; both are then sucked into the centre
    const flyers: Flyer[] = [];
    for (let i = 0; i < 26; i++) {
      const w = 200;
      const x = rnd() < 0.5 ? 20 + rnd() * (315 - w) : 665 + rnd() * (275 - w);
      const y = 88 + rnd() * 470;
      const e = add("abs fly", `<b>${esc(GROUPS[i % GROUPS.length])}</b>${esc(MSGS[(i * 3 + 1) % MSGS.length])}`);
      e.style.width = `${w}px`;
      e.style.left = `${x}px`;
      e.style.top = `${y}px`;
      flyers.push({ e, x, y, w, h: 40, appear: 0.3 + i * 0.118, start: 3.55 + rnd() * 0.75, chat: false });
    }
    for (let i = 0; i < 12; i++) {
      const w = 160 + Math.round(rnd() * 100);
      const mine = rnd() < 0.3;
      const x = mine ? 300 + 360 - 12 - w : 312;
      const y = 150 + i * 34;
      const e = add("abs fly" + (mine ? " green" : ""), `<b>${esc(NAMES[(i + 3) % NAMES.length])}</b>${esc(MSGS[(i * 5 + 2) % MSGS.length])}`);
      e.style.width = `${w}px`;
      e.style.left = `${x}px`;
      e.style.top = `${y}px`;
      flyers.push({ e, x, y, w, h: 40, appear: 0, start: 3.5 + rnd() * 0.6, chat: true });
    }

    const chips = [`${city.yer} → ${city.tbs}`, `20 ${unit}`, body[0]];
    const app = add(
      "abs app",
      `<div class="app-top"><div class="logo"><img src="/brand-mark.png" alt="" width="22" height="22"/>CargoRain</div>` +
        `<div class="tabs">${a.tabs.map((x, i) => `<div class="tab${i === 0 ? " on" : ""}">${esc(x)}</div>`).join("")}</div>` +
        `<div class="docket">${esc(a.docket)}</div></div>` +
        `<div class="chips">${chips.map((c) => `<div class="chip">${esc(c)}</div>`).join("")}</div>` +
        `<div class="count"><strong>128</strong> ${esc(a.loads)}</div>`,
    );
    const chipEls = [...app.querySelectorAll<HTMLElement>(".chip")];
    const count = app.querySelector<HTMLElement>(".count")!;

    const place = (k: CityKey) => `${esc(city[k])}, ${COUNTRY[k]}`;
    const rowHtml = (r: Row) =>
      `<div class="rail"><span>${CLOCK_ICON}<i>${r.posted}${esc(t.common.days)}</i></span>` +
      `<span>${CAL_ICON}<i>${r.date}</i></span></div>` +
      `<div class="body"><div class="head"><div class="route">` +
      `<p>${DOT_ICON}<span>${place(r.from)}</span></p><span class="link"></span>` +
      `<p>${PIN_ICON}<span>${place(r.to)}</span></p></div>` +
      `<div class="pr"><div class="price">${esc(r.price)}</div></div></div>` +
      `<div class="meta">${r.volume}${esc(t.common.m3)} · ${fmt(r.weight)}${esc(t.common.kg)} · ` +
      `${esc(body[r.body])} · ${r.load} · ${fmt(r.distance)}${esc(t.common.km)}</div>` +
      `<div class="co">${esc(r.company)}</div></div>`;
    const cards: Card[] = CARDS.map((r, i) => {
      const e = add("abs card" + (i === 0 ? " hl" : ""), rowHtml(r), app);
      let tag: HTMLElement | null = null;
      if (r.match) {
        tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = a.match;
        e.querySelector(".pr")!.appendChild(tag);
      }
      return { e, match: r.match, tag };
    });

    const map = add(
      "abs map",
      `<svg viewBox="0 0 ${PANEL_W} ${PANEL_H}" aria-hidden="true">
        ${BASEMAP}
        <path d="${BORDER}" fill="color-mix(in srgb, var(--cr-blue) 9%, transparent)" stroke="var(--cr-blue)" stroke-width="2" stroke-opacity="0.75" stroke-linejoin="round"/>
        <path data-route d="M${PTS.yer[0]} ${PTS.yer[1]} Q ${(PTS.yer[0] + PTS.tbs[0]) / 2 + 14} ${(PTS.yer[1] + PTS.tbs[1]) / 2} ${PTS.tbs[0]} ${PTS.tbs[1]}" fill="none" stroke="var(--cr-blue)" stroke-width="4" stroke-linecap="round"/>
        ${MAP_CITIES.map((k) => {
          const [x, y] = PTS[k];
          const big = k === "yer" || k === "tbs";
          return (
            `<circle cx="${x}" cy="${y}" r="${big ? 6 : 4}" fill="${big ? "var(--cr-blue)" : "#94A3B8"}" stroke="#fff" stroke-width="2"/>` +
            `<text class="city" x="${x + 10}" y="${y + 4}">${esc(city[k])}</text>`
          );
        }).join("")}
        <g data-pin transform="translate(${PTS.tbs[0]},${PTS.tbs[1]})"><circle r="14" fill="color-mix(in srgb, var(--cr-blue) 18%, transparent)"/></g>
      </svg>`,
      app,
    );
    const route = map.querySelector<SVGPathElement>("[data-route]")!;
    const pin = map.querySelector<SVGGElement>("[data-pin]")!;
    const routeLen = route.getTotalLength();
    route.style.strokeDasharray = `${routeLen}`;

    const core = add("abs core", rowHtml(CARDS[0]));

    const phone = add(
      "abs phone",
      `<div class="screen"><div class="notch"></div>` +
        `<div class="date">${esc(a.date)}</div><div class="time">09:41</div>` +
        `<div class="push"><div class="push-app"><img src="/brand-mark.png" alt="" width="18" height="18"/>CargoRain<span>${esc(t.hero.now)}</span></div>` +
        `<div class="push-t">${esc(a.push)}</div>` +
        `<div class="push-b">${esc(city.yer)} → ${esc(city.tbs)} · $1,200</div></div>${DOCK}</div>`,
    );
    const push = phone.querySelector<HTMLElement>(".push")!;
    const cta = add("abs cta", `<span>${esc(t.common.getDocket)}</span>`);

    /* ---------- one frame ---------- */
    const set = (e: HTMLElement, opacity: number, transform = "") => {
      e.style.opacity = `${opacity}`;
      e.style.transform = transform;
      e.style.visibility = opacity <= 0.001 ? "hidden" : "visible";
    };

    const render = (time: number) => {
      const fadeAll = 1 - P(time, 13.7, 14.3);

      set(cap1, P(time, 0.2, 0.7) * (1 - P(time, 3.2, 3.6)), `translateY(${(1 - easeOut(P(time, 0.2, 0.7))) * -10}px)`);
      set(cap2, P(time, 3.7, 4.1) * (1 - P(time, 5.4, 5.8)));
      set(cap3, P(time, 9.9, 10.5) * fadeAll, `translateY(${(1 - easeOut(P(time, 9.9, 10.5))) * -10}px)`);

      // The chat scrolls faster and faster, the unread badge runs up, then the whole window blurs away
      const chatIn = easeOut(P(time, 0, 0.5));
      const chatOut = P(time, 3.45, 3.9);
      set(chat, chatIn * (1 - chatOut), `scale(${(0.94 + 0.06 * chatIn) * (1 - 0.08 * chatOut)})`);
      list.style.transform = `translateY(${-Math.pow(clamp(time / 3.5), 1.6) * 1500}px)`;
      chatBody.style.opacity = time < 3.5 ? "1" : "0";
      const unread = Math.floor(Math.pow(clamp(time / 3.1), 1.8) * 999);
      badge.textContent = unread >= 999 ? "999+" : `${unread}`;
      chat.style.filter = `blur(${chatOut * 3}px)`;

      // Every bubble spirals into the centre and disappears there
      for (const f of flyers) {
        const cx0 = f.x + f.w / 2;
        const cy0 = f.y + f.h / 2;
        const p = easeInOut(P(time, f.start, f.start + 1.05));
        const appear = f.chat ? (time >= 3.45 ? 1 : 0) : P(time, f.appear, f.appear + 0.28);
        const scale = f.chat ? 1 : 0.6 + 0.4 * back(P(time, f.appear, f.appear + 0.28));
        if (p <= 0) {
          set(f.e, appear, `scale(${scale})`);
          continue;
        }
        const dx = cx0 - CX;
        const dy = cy0 - CY;
        const r = Math.hypot(dx, dy) * (1 - p);
        const th = Math.atan2(dy, dx) + p * Math.PI * 1.6;
        set(
          f.e,
          appear * (1 - Math.pow(p, 2.2)),
          `translate(${CX + r * Math.cos(th) - cx0}px,${CY + r * Math.sin(th) - cy0}px) rotate(${p * 260}deg) scale(${scale * (1 - 0.9 * p)})`,
        );
      }

      // Out of the glow one clean load is born, and grows into the board's first row
      const g = P(time, 3.9, 4.9);
      const gOut = P(time, 5.4, 6);
      set(glow, (g > 0 ? 1 : 0) * (1 - gOut), `scale(${easeOut(g) * 46 + Math.sin(time * 9) * 2})`);
      const born = back(P(time, 4.75, 5.3));
      const mv = easeInOut(P(time, 5.75, 6.6));
      core.style.left = `${lerp(CX - 190, 50, mv)}px`;
      core.style.top = `${lerp(CY - 48, 188, mv)}px`;
      core.style.width = `${lerp(380, 430, mv)}px`;
      core.style.height = `${lerp(96, 86, mv)}px`;
      core.style.boxShadow =
        `0 0 0 ${3 - 1.5 * mv}px var(--cr-blue), 0 0 ${40 * (1 - mv)}px ${6 * (1 - mv)}px color-mix(in srgb, var(--cr-blue) 70%, transparent)`;
      set(core, P(time, 4.75, 4.9) * (time < 6.62 ? 1 : 0), `scale(${time < 5.3 ? born : 1})`);

      const appIn = easeOut(P(time, 5.5, 6.2));
      /* At the close the window pulls back, which frees the strip under it for the button: it used to be
         laid over the board and the map, as if the film had run out of room. */
      const pull = 1 - 0.12 * easeOut(P(time, 11, 11.6));
      set(app, appIn * fadeAll, `translateY(${(1 - appIn) * 24}px) scale(${(0.97 + 0.03 * appIn) * pull})`);
      chipEls.forEach((c, i) => c.classList.toggle("on", time >= 7 + i * 0.35));

      // The filter runs: 128 loads collapse into 3 matches
      const cm = P(time, 8, 8.6);
      count.innerHTML =
        cm <= 0
          ? `<strong>128</strong> ${esc(a.loads)}`
          : `<strong>${Math.round(lerp(128, 3, easeOut(cm)))}</strong> ${esc(cm >= 1 ? a.matches : a.loads)}`;
      const collapse = easeInOut(P(time, 8, 8.6));
      let y = 112;
      cards.forEach((c, i) => {
        const inP = i === 0 ? (time >= 6.6 ? 1 : 0) : easeOut(P(time, 6 + i * 0.12, 6.45 + i * 0.12));
        set(c.e, inP * (c.match ? 1 : 1 - collapse), `translateY(${(1 - inP) * 14}px) scaleY(${c.match ? 1 : Math.max(0.001, 1 - collapse)})`);
        c.e.style.top = `${y}px`;
        c.e.style.transformOrigin = "top";
        y += 94 * (c.match ? 1 : 1 - collapse);
        if (c.tag) c.tag.style.opacity = `${P(time, 8.6, 8.9)}`;
      });

      route.style.strokeDashoffset = `${routeLen * (1 - easeInOut(P(time, 8.5, 9.5)))}`;
      const pp = P(time, 9.4, 9.6);
      pin.style.opacity = `${pp}`;
      pin.setAttribute("transform", `translate(${PTS.tbs[0]},${PTS.tbs[1]}) scale(${0.5 + 0.5 * pp + 0.2 * Math.sin(time * 5) * pp})`);

      const ph = easeOut(P(time, 9.6, 10.3));
      set(phone, ph * fadeAll, `translate(${(1 - ph) * 260}px,${(1 - ph) * 40}px) rotate(${(1 - ph) * 8}deg)`);
      const pu = back(P(time, 10.5, 10.95));
      set(push, P(time, 10.5, 10.6), `translateY(${(1 - pu) * -40}px) scale(${0.9 + 0.1 * pu})`);
      set(cta, P(time, 11.2, 11.4) * fadeAll, `scale(${0.8 + 0.2 * back(P(time, 11.2, 11.7))})`);
    };

    /* ---------- fit, play, clean up ---------- */
    const fit = () => {
      const s = hero.clientWidth / STAGE_W;
      stage.style.transform = `scale(${s})`;
      hero.style.setProperty("--cr-s", `${s}`);
    };
    fit();
    const resize = new ResizeObserver(fit);
    resize.observe(hero);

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
    seen.observe(hero);

    let frameId = 0;
    let last = performance.now();
    let elapsed = 0;
    render(0);
    const frame = (now: number) => {
      const dt = now - last;
      last = now;
      // Off screen or paused: the clock stops too, so the story always resumes where the visitor left it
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
    <section aria-labelledby="film-intro-title" className="relative py-10 sm:py-14">
      <h2 id="film-intro-title" className="sr-only">
        {t.heroAnim.cap3}
      </h2>
      <div className="container-x">
        <div data-reveal className="mx-auto max-w-5xl">
          <div ref={heroRef} className="cr-hero" role="img" aria-label={t.heroAnim.aria}>
            <div ref={stageRef} className="cr-stage" style={{ width: STAGE_W, height: STAGE_H }} />
          </div>
          {!reduce && (
            <div className="mt-4 flex justify-center">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-surface px-4 text-sm font-semibold text-muted shadow-soft transition-colors hover:text-foreground"
                aria-pressed={paused}
              >
                {paused ? <Play className="size-4" fill="currentColor" aria-hidden /> : <Pause className="size-4" fill="currentColor" aria-hidden />}
                {paused ? t.film.play : t.film.pause}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
