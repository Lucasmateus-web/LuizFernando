"""Vectorises the ORIGINAL CONS.TREIN raster logo into regularised vector outlines.

Letters/cross-square are traced from the original pixels (8x upscaled, smoothed, thresholded), then
cleaned: near-axis edges are snapped, shared cap-height/baseline are unified, corners get one consistent radius.
The S keeps its natural curves. Output: scripts/logo-geometry.json (consumed by build-brand.mjs).
"""
import cv2, json, math, re, sys
import numpy as np

SRC = "docs/archive/original-logo/logo.png"
UP = 8
im = cv2.imread(SRC, cv2.IMREAD_UNCHANGED)
h, w = im.shape[:2]
big = cv2.resize(im, (w * UP, h * UP), interpolation=cv2.INTER_CUBIC).astype(int)
B, G, R, A = big[..., 0], big[..., 1], big[..., 2], big[..., 3]
yy, xx = np.mgrid[0:h * UP, 0:w * UP]
X, Y = xx / UP, yy / UP
opaque = A > 128
gray = opaque & ((np.maximum(np.maximum(R, G), B) - np.minimum(np.minimum(R, G), B)) < 46)
warm = opaque & ((R - B) > 70)

def box(m, x0, x1, y0, y1):
    return m & (X >= x0) & (X < x1) & (Y >= y0) & (Y < y1)

def smooth(m):
    m = cv2.GaussianBlur(m.astype(np.uint8) * 255, (0, 0), UP * 0.45)
    return m > 127

def contours(m):
    cs, hier = cv2.findContours(m.astype(np.uint8), cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    return cs, hier[0]

def simplify(c, eps):
    a = cv2.approxPolyDP(c, eps * UP, True)[:, 0, :] / UP
    return a

def cluster_snap(vals, tol=0.9, extra=()):
    vals = sorted(vals)
    groups = []
    for v in vals:
        if groups and v - groups[-1][-1] <= tol:
            groups[-1].append(v)
        else:
            groups.append([v])
    mp = {}
    for g in groups:
        m = round(sum(g) / len(g) * 2) / 2
        for v in g:
            mp[v] = m
    return mp

CAP_TOP, BASE = 161.5, 257.5

def regularise(polys):
    """polys: list of Nx2 arrays. Snap x/y clusters per letter, pin cap/baseline."""
    allx = [p[0] for poly in polys for p in poly]
    ally = [p[1] for poly in polys for p in poly]
    mx, my = cluster_snap(allx), cluster_snap(ally)
    out = []
    for poly in polys:
        q = [[mx[p[0]], my[p[1]]] for p in poly]
        # pin cap height / baseline
        for p in q:
            if abs(p[1] - CAP_TOP) < 1.6: p[1] = CAP_TOP
            if abs(p[1] - BASE) < 1.6: p[1] = BASE
        # drop duplicates / collinear
        cleaned = []
        for p in q:
            if not cleaned or cleaned[-1] != p:
                cleaned.append(p)
        if cleaned[0] == cleaned[-1]: cleaned.pop()
        changed = True
        while changed and len(cleaned) > 3:
            changed = False
            for i in range(len(cleaned)):
                a, b, c = cleaned[i - 1], cleaned[i], cleaned[(i + 1) % len(cleaned)]
                cross = (b[0]-a[0])*(c[1]-b[1]) - (b[1]-a[1])*(c[0]-b[0])
                if abs(cross) < 0.01:
                    cleaned.pop(i); changed = True; break
        out.append(cleaned)
    return out

def rounded_path(poly, r=2.0):
    n = len(poly); d = []
    for i in range(n):
        p0, p1, p2 = poly[i - 1], poly[i], poly[(i + 1) % n]
        v1 = (p0[0]-p1[0], p0[1]-p1[1]); v2 = (p2[0]-p1[0], p2[1]-p1[1])
        l1, l2 = math.hypot(*v1), math.hypot(*v2)
        rr = min(r, l1 * 0.45, l2 * 0.45)
        a = (p1[0] + v1[0]/l1*rr, p1[1] + v1[1]/l1*rr)
        b = (p1[0] + v2[0]/l2*rr, p1[1] + v2[1]/l2*rr)
        d.append(("M" if i == 0 else "L") + f"{a[0]:.2f} {a[1]:.2f}")
        d.append(f"Q{p1[0]:.2f} {p1[1]:.2f} {b[0]:.2f} {b[1]:.2f}")
    return "".join(d) + "Z"

def glyph(mask, eps=0.32, r=2.0, smooth_it=True):
    m = smooth(mask) if smooth_it else mask
    cs, hier = contours(m)
    polys = []
    for c in cs:
        if cv2.contourArea(c) < 40 * UP * UP / 4: continue
        polys.append(simplify(c, eps))
    return regularise(polys), r

def path_of(polys, r):
    return "".join(rounded_path(p, r) for p in polys)

geo = {}
# gray letters
geo["C"] = path_of(*glyph(box(gray, 78, 166, 150, 265)))
geo["N"] = path_of(*glyph(box(gray, 264, 356, 150, 265)))
geo["dot"] = path_of(*glyph(box(gray, 438, 471, 228, 262), eps=0.25, r=2.0))
# red square with cross hole
geo["square"] = path_of(*glyph(box(warm, 168, 263, 150, 265)))
# TREIN
geo["T"] = path_of(*glyph(box(warm, 456, 531, 150, 265)))
geo["R"] = path_of(*glyph(box(warm, 531, 610, 150, 265)))
geo["I"] = path_of(*glyph(box(warm, 682, 716, 158, 265)))
# E + flame upper part (kept organic, clipped at y=201.5 in the builder)
m = smooth(box(warm, 611, 682, 120, 201.5))
cs, hier = contours(m)
flame = []
for c in cs:
    if cv2.contourArea(c) < 30 * UP * UP / 4: continue
    pts = simplify(c, 0.18)
    flame.append(pts.tolist())
geo["flame_pts"] = flame

# smooth S via potrace bezier already generated; fallback polygon
mS = smooth(box(gray, 358, 438, 150, 265))
cs, hier = contours(mS)
sp = []
for c in cs:
    if cv2.contourArea(c) < 40 * UP * UP / 4: continue
    sp.append(simplify(c, 0.10).tolist())
geo["S_pts"] = sp
json.dump(geo, open("scripts/logo-geometry.json", "w"))
print({k: (len(v) if isinstance(v, (str, list)) else 0) for k, v in geo.items()})
