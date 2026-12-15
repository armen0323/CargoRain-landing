"""Build the static base maps (public/maps/*.svg) and real road routes (src/lib/routes.ts).

Data (not committed, download once):
  Natural Earth GeoJSON (public domain) from github.com/nvkelso/natural-earth-vector/geojson:
    ne_10m_land, ne_50m_land, ne_10m_lakes, ne_50m_lakes, ne_10m_rivers_lake_centerlines,
    ne_50m_rivers_lake_centerlines, ne_10m_roads
  Road routes from the public OSRM demo (data (c) OpenStreetMap contributors, ODbL):
    https://router.project-osrm.org/route/v1/driving/<lon,lat;lon,lat>?overview=full&geometries=geojson
    saved as <osrm-dir>/<from>-<to>.json

Usage: python3 -I scripts/build-maps.py <natural-earth-dir> <osrm-dir>

Country borders are intentionally not drawn: the map shows land, water, rivers and roads only.
The projection matches src/lib/geo.ts so routes, cities and lanes line up with the base maps.
"""

import json
import math
import os
import sys

LON0, LON1, LAT0, LAT1, W, H = 22, 80, 37, 58, 1000, 600


def project(lon, lat):
    return ((lon - LON0) / (LON1 - LON0) * W, (LAT1 - lat) / (LAT1 - LAT0) * H)


# name: (crop x, y, w, h), units per CSS pixel at typical size, data resolution, road filter
VIEWS = {
    "region": ((20, 20, 980, 570), 0.9, "50m", lambda p: p["type"] == "Major Highway" and p["scalerank"] <= 4),
    "corridor": ((40, 0, 600, 600), 0.6, "10m", lambda p: p["type"] in ("Major Highway", "Secondary Highway") and p["scalerank"] <= 6),
    "caucasus": ((300, 430, 180, 110), 0.3, "10m", lambda p: p["type"] in ("Major Highway", "Secondary Highway", "Road")),
}

THEMES = {
    "light": dict(water="#cfe0f6", land="#fbfcfe", coast="#a8bfe2", river="#a9c6ec", road="#e5b75a", road2="#d3d9e4"),
    "dark": dict(water="#081020", land="#162033", coast="#2b3e5e", river="#22406a", road="#7a6634", road2="#2c3852"),
}

def load(nedir, name):
    with open(os.path.join(nedir, name + ".geojson")) as f:
        return json.load(f)["features"]


def rings_of(geom):
    t, c = geom["type"], geom["coordinates"]
    if t == "Polygon":
        return c
    if t == "MultiPolygon":
        return [r for poly in c for r in poly]
    return []


def lines_of(geom):
    t, c = geom["type"], geom["coordinates"]
    if t == "LineString":
        return [c]
    if t == "MultiLineString":
        return c
    return []


def clip_ring(pts, x0, y0, x1, y1):
    """Sutherland-Hodgman polygon clipping against a rectangle."""
    def clip(pts, inside, cross):
        out = []
        for i, cur in enumerate(pts):
            prev = pts[i - 1]
            if inside(cur):
                if not inside(prev):
                    out.append(cross(prev, cur))
                out.append(cur)
            elif inside(prev):
                out.append(cross(prev, cur))
        return out

    def ix(x):
        return lambda a, b: (x, a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]))

    def iy(y):
        return lambda a, b: (a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]), y)

    for inside, cross in (
        (lambda p: p[0] >= x0, ix(x0)),
        (lambda p: p[0] <= x1, ix(x1)),
        (lambda p: p[1] >= y0, iy(y0)),
        (lambda p: p[1] <= y1, iy(y1)),
    ):
        if not pts:
            break
        pts = clip(pts, inside, cross)
    return pts


def clip_line(pts, x0, y0, x1, y1):
    """Split a polyline into runs whose segments touch the rectangle (good enough under a clipping viewBox)."""
    runs, cur = [], []
    for a, b in zip(pts, pts[1:]):
        touches = not (max(a[0], b[0]) < x0 or min(a[0], b[0]) > x1 or max(a[1], b[1]) < y0 or min(a[1], b[1]) > y1)
        if touches:
            if not cur:
                cur.append(a)
            cur.append(b)
        elif cur:
            runs.append(cur)
            cur = []
    if cur:
        runs.append(cur)
    return runs


def simplify(pts, tol):
    """Douglas-Peucker (iterative)."""
    if len(pts) < 3:
        return pts
    keep = [False] * len(pts)
    keep[0] = keep[-1] = True
    stack = [(0, len(pts) - 1)]
    while stack:
        s, e = stack.pop()
        ax, ay = pts[s]
        bx, by = pts[e]
        dx, dy = bx - ax, by - ay
        n = math.hypot(dx, dy) or 1e-9
        best, idx = -1.0, -1
        for i in range(s + 1, e):
            px, py = pts[i]
            d = abs(dy * px - dx * py + bx * ay - by * ax) / n
            if d > best:
                best, idx = d, i
        if best > tol and idx > 0:
            keep[idx] = True
            stack.append((s, idx))
            stack.append((idx, e))
    return [p for p, k in zip(pts, keep) if k]


def simplify_ring(pts, tol):
    """Douglas-Peucker for a closed ring: split at the vertex farthest from the first one."""
    if len(pts) < 4:
        return pts
    x0, y0 = pts[0]
    k = max(range(len(pts)), key=lambda i: (pts[i][0] - x0) ** 2 + (pts[i][1] - y0) ** 2)
    return simplify(pts[: k + 1], tol)[:-1] + simplify(pts[k:] + pts[:1], tol)[:-1]


def fmt(v, dp):
    s = f"{v:.{dp}f}".rstrip("0").rstrip(".")
    return s if s not in ("-0", "") else "0"


def path_d(paths, closed, dp):
    out = []
    for pts in paths:
        out.append("M" + " ".join(f"{fmt(x, dp)} {fmt(y, dp)}" for x, y in pts) + ("Z" if closed else ""))
    return "".join(out)


def build_view(name, nedir, cache):
    (cx, cy, cw, ch), upp, res, road_ok = VIEWS[name]
    m = 8 * upp
    box = (cx - m, cy - m, cx + cw + m, cy + ch + m)
    tol = 0.5 * upp
    dp = 2 if upp < 0.5 else 1

    def get(n):
        if n not in cache:
            cache[n] = load(nedir, n)
        return cache[n]

    def polys(features):
        out = []
        for f in features:
            for ring in rings_of(f["geometry"]):
                pts = clip_ring([project(*p[:2]) for p in ring], *box)
                pts = simplify_ring(pts, tol)
                if len(pts) >= 3:
                    out.append(pts)
        return out

    def lines(features, keep=lambda p: True):
        out = []
        for f in features:
            if not keep(f["properties"]):
                continue
            for ln in lines_of(f["geometry"]):
                for run in clip_line([project(*p[:2]) for p in ln], *box):
                    run = simplify(run, tol)
                    if len(run) >= 2:
                        out.append(run)
        return out

    land = path_d(polys(get(f"ne_{res}_land")), True, dp)
    lakes = path_d(polys(get(f"ne_{res}_lakes")), True, dp)
    rivers = path_d(lines(get(f"ne_{res}_rivers_lake_centerlines")), False, dp)
    roads = get("ne_10m_roads")
    major = path_d(lines(roads, lambda p: road_ok(p) and p["type"] == "Major Highway"), False, dp)
    minor = path_d(lines(roads, lambda p: road_ok(p) and p["type"] != "Major Highway"), False, dp)

    px = lambda v: fmt(v * upp, 3)  # noqa: E731  css px -> map units
    for theme, c in THEMES.items():
        svg = (
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{cx} {cy} {cw} {ch}" width="{cw}" height="{ch}">'
            f'<rect x="{box[0]}" y="{box[1]}" width="{box[2] - box[0]}" height="{box[3] - box[1]}" fill="{c["water"]}"/>'
            f'<path d="{land}" fill="{c["land"]}" fill-rule="evenodd" stroke="{c["coast"]}" stroke-width="{px(0.8)}" stroke-linejoin="round"/>'
            f'<path d="{lakes}" fill="{c["water"]}" stroke="{c["coast"]}" stroke-width="{px(0.6)}"/>'
            f'<path d="{rivers}" fill="none" stroke="{c["river"]}" stroke-width="{px(1)}" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<path d="{minor}" fill="none" stroke="{c["road2"]}" stroke-width="{px(1.2)}" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<path d="{major}" fill="none" stroke="{c["road"]}" stroke-width="{px(1.8)}" stroke-linecap="round" stroke-linejoin="round"/>'
            "</svg>"
        )
        path = f"public/maps/{name}-{theme}.svg"
        with open(path, "w") as f:
            f.write(svg)
        print(path, f"{len(svg) / 1024:.0f} KB")


def build_routes(osrmdir):
    routes = {}
    for fn in sorted(os.listdir(osrmdir)):
        if not fn.endswith(".json"):
            continue
        with open(os.path.join(osrmdir, fn)) as f:
            r = json.load(f)["routes"][0]
        pts = simplify([project(*p) for p in r["geometry"]["coordinates"]], 0.08)
        a, b = fn[:-5].split("-")
        key = a + b[0].upper() + b[1:]
        routes[key] = dict(d=path_d([pts], False, 2), km=round(r["distance"] / 1000))
        print("route", key, routes[key]["km"], "km", len(pts), "pts")
    views = {k: dict(x=v[0][0], y=v[0][1], w=v[0][2], h=v[0][3]) for k, v in VIEWS.items()}
    with open("src/lib/routes.ts", "w") as f:
        f.write("/* Generated by scripts/build-maps.py: do not edit. Road geometry (c) OpenStreetMap contributors (ODbL), via OSRM. */\n")
        f.write(f"export const mapViews = {json.dumps(views)} as const;\n")
        f.write("export type MapView = keyof typeof mapViews;\n")
        f.write(f"export const routes = {json.dumps(routes)} as const;\n")
        f.write("export type RouteKey = keyof typeof routes;\n")


if __name__ == "__main__":
    nedir, osrmdir = sys.argv[1], sys.argv[2]
    os.makedirs("public/maps", exist_ok=True)
    cache = {}
    for v in VIEWS:
        build_view(v, nedir, cache)
    build_routes(osrmdir)
