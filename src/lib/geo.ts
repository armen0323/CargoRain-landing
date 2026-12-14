/** Tiny equirectangular projection for the stylised region map (viewBox 0 0 1000 600). */
const LON0 = 22;
const LON1 = 80;
const LAT0 = 37;
const LAT1 = 58;
export const MAP_W = 1000;
export const MAP_H = 600;

export const project = (lon: number, lat: number) => ({
  x: ((lon - LON0) / (LON1 - LON0)) * MAP_W,
  y: ((LAT1 - lat) / (LAT1 - LAT0)) * MAP_H,
});

export type CityKey = "yerevan" | "gyumri" | "tbilisi" | "moscow" | "minsk" | "kyiv" | "almaty" | "astana" | "bishkek" | "krasnodar";

export const cities: Record<CityKey, { lon: number; lat: number }> = {
  yerevan: { lon: 44.51, lat: 40.18 },
  gyumri: { lon: 43.85, lat: 40.79 },
  tbilisi: { lon: 44.79, lat: 41.72 },
  moscow: { lon: 37.62, lat: 55.75 },
  minsk: { lon: 27.56, lat: 53.9 },
  kyiv: { lon: 30.52, lat: 50.45 },
  almaty: { lon: 76.95, lat: 43.24 },
  astana: { lon: 71.43, lat: 51.17 },
  bishkek: { lon: 74.59, lat: 42.87 },
  krasnodar: { lon: 38.98, lat: 45.04 },
};

export const cityPoint = (c: CityKey) => project(cities[c].lon, cities[c].lat);

/** Curved lane between two cities; `bend` is the arc height relative to the distance. */
export function lanePath(from: CityKey, to: CityKey, bend = 0.18) {
  const a = cityPoint(from);
  const b = cityPoint(to);
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  const cx = mx - (dy / len) * len * bend;
  const cy = my + (dx / len) * len * bend;
  // Approximate quadratic bezier length for dash animations
  const approx = (len + Math.hypot(cx - a.x, cy - a.y) + Math.hypot(b.x - cx, b.y - cy)) / 2;
  return { d: `M${a.x.toFixed(1)} ${a.y.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`, length: Math.ceil(approx) + 4 };
}

/** Seas cut out of the dot-matrix land: Black Sea and Caspian Sea, as rough ellipses. */
export const seas = [
  { ...project(34.6, 43.4), rx: (6.6 / (LON1 - LON0)) * MAP_W, ry: (2.6 / (LAT1 - LAT0)) * MAP_H },
  { ...project(35.6, 46.1), rx: (1.6 / (LON1 - LON0)) * MAP_W, ry: (0.9 / (LAT1 - LAT0)) * MAP_H },
  { ...project(50.6, 41.6), rx: (2.6 / (LON1 - LON0)) * MAP_W, ry: (4.2 / (LAT1 - LAT0)) * MAP_H },
  { ...project(50.2, 45.6), rx: (3.4 / (LON1 - LON0)) * MAP_W, ry: (1.6 / (LAT1 - LAT0)) * MAP_H },
  { ...project(52.2, 38.6), rx: (1.6 / (LON1 - LON0)) * MAP_W, ry: (1.6 / (LAT1 - LAT0)) * MAP_H },
];
