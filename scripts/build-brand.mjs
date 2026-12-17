// Builds the refined CONS.TREIN vector logo set from scripts/logo-geometry.json
// (outlines traced from the ORIGINAL raster by scripts/vectorize-logo.py) + hand-built extinguisher.
// Run: python3 scripts/vectorize-logo.py && node scripts/build-brand.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs"

const geo = JSON.parse(readFileSync(new URL("./logo-geometry.json", import.meta.url), "utf8"))
const out = new URL("../public/branding/", import.meta.url)
mkdirSync(out, { recursive: true })

const f = (n) => (Math.round(n * 100) / 100).toString()
const poly = (pts) => "M" + pts.map((p) => `${f(p[0])} ${f(p[1])}`).join("L") + "Z"
const flamePath = geo.flame_pts.map(poly).join("")
const sPath = geo.S_pts.map(poly).join("")

/* ---------- palettes ---------- */
const palettes = {
  // Colours sampled from the original, with the graphite lifted so it reads on black (original bottom was ~#1b232a).
  primary: { g1: "#6b727d", g2: "#3b424a", r1: "#f3201b", r2: "#8c0509", o1: "#ff6a00", o2: "#e5350a", o3: "#a30608", f1: "#ff9a1f", f2: "#f2570a" },
  dark: { g1: "#7a828d", g2: "#434b54", r1: "#f3201b", r2: "#920609", o1: "#ff6f05", o2: "#e93a0b", o3: "#ac0709", f1: "#ffa02a", f2: "#f45c0b" },
  light: { g1: "#4a515b", g2: "#262c33", r1: "#e41e1a", r2: "#800408", o1: "#f26000", o2: "#d52f08", o3: "#96060a", f1: "#f58a12", f2: "#df4f08" },
}

const defs = (p, id) => `
<linearGradient id="${id}g" gradientUnits="userSpaceOnUse" x1="0" y1="161" x2="0" y2="258"><stop offset="0" stop-color="${p.g1}"/><stop offset="1" stop-color="${p.g2}"/></linearGradient>
<linearGradient id="${id}r" gradientUnits="userSpaceOnUse" x1="0" y1="161" x2="0" y2="258"><stop offset="0" stop-color="${p.r1}"/><stop offset="1" stop-color="${p.r2}"/></linearGradient>
<linearGradient id="${id}o" gradientUnits="userSpaceOnUse" x1="0" y1="161" x2="0" y2="258"><stop offset="0" stop-color="${p.o1}"/><stop offset=".55" stop-color="${p.o2}"/><stop offset="1" stop-color="${p.o3}"/></linearGradient>
<linearGradient id="${id}f" gradientUnits="userSpaceOnUse" x1="0" y1="128" x2="0" y2="201"><stop offset="0" stop-color="${p.f1}"/><stop offset="1" stop-color="${p.f2}"/></linearGradient>`

/* ---------- pieces ---------- */
const N2 = `translate(719.2 0) scale(${85.4 / 87.2} 1) translate(-264.4 0)`
// E: stem + arms below the flame; upper part comes from the traced silhouette (clipped at y 201.5).
const EArms = `M614 190h24v67.5h-24Z M636 201.5h37.5v17.5H636Z M636 239.5h40.5v18H636Z`

// The extinguisher replaces the letter "I": body scaled to sit between E and N on the baseline.
const EXT = "translate(144.7 50.9) scale(.74 .9)"
const TOP = "translate(99 63.3) scale(.8)"
const HOSE = "M714 147C724 112 792 98 826 124"
const NOZZLE = "translate(168 18.8) scale(.78)"
const nozzlePath = "M838 133h18.5l-6.5 12 9 .5-14 31.5-6-3.5-3 2-8.5-4z"
const extinguisher = (c) => `
<g id="extinguisher">
  <path d="${HOSE}" fill="none" stroke="${c.hose}" stroke-width="8.5" stroke-linecap="round"/>
  <path transform="${NOZZLE}" d="${nozzlePath}" fill="${c.noz}"/>
  <g transform="${EXT}">
    <path d="M722 140.5c0-9.6 7.7-17 17.5-17h21c9.8 0 15.5 7.4 15.5 17V222c0 4-1 6-4 7.6h-46.5c-3 0-3.5-3-3.5-7z" fill="url(#xr)"/>
    <path d="M726.5 142v76" stroke="${c.hi}" stroke-width="3.2" stroke-linecap="round" opacity=".55"/>
    <rect x="733.8" y="147.5" width="32.4" height="43" rx="3" fill="${c.label}"/>
    <path d="M736.5 156.8h27M736.5 186.2h27" stroke="${c.labelLine}" stroke-width="1.5"/>
    <path d="M722 211.5h54v8.5h-54z" fill="${c.band}"/>
  </g>
  <g transform="${TOP}">
    <path d="M724 84l33 6.9-1.7 7.4-29-5.9-2.2 29.6-8.6-1.4z" fill="${c.hose}"/>
    <path d="M758 99.5l8-1.8 5.4 7.6-5.8 3.9z" fill="${c.brass}"/>
    <path d="M741.5 112h17v14h-17z" fill="${c.red2}"/>
    <circle cx="750" cy="105.5" r="9.2" fill="${c.red2}"/>
    <circle cx="750" cy="105.5" r="9.2" fill="none" stroke="${c.ring}" stroke-width="3.2"/>
    <path d="M750 105.5l3.4-3.4" stroke="${c.band}" stroke-width="1.4" stroke-linecap="round"/>
  </g>
</g>`
const extColors = {
  hose: "#3a3f46", noz: "#2c3036", brass: "#f2b327", red2: "#d41d17", hi: "#ff6a5c",
  label: "#f4b92a", labelLine: "#4a2a08", band: "#17191c", ring: "#f26a1b",
}
const ticks = Array.from({ length: 10 }, (_, i) => `M267.6 ${f(207 + i * 4.6)}h${i % 2 ? 2.4 : 4.4}v1.1h-${i % 2 ? 2.4 : 4.4}z`).join("")
const rulerTicks = `<path d="${ticks}" fill="#cfd5db" opacity=".5"/>`
const flameInner = `<path d="M640.5 192c-3.5-5-4.2-10.5-1.2-15.5 2.2-3.6 4.2-6 3.8-11 3.2 3 6 5.8 6.2 10.5.3 5.5-2.8 10.5-8.8 16z" fill="#ffb84a"/>`

const letters = (id) => `
<path fill="url(#${id}g)" fill-rule="evenodd" d="${geo.C}"/>
<path fill="url(#${id}r)" fill-rule="evenodd" d="${geo.square}"/>
<path fill="url(#${id}g)" fill-rule="evenodd" d="${geo.N}"/>
${rulerTicks}
<path fill="url(#${id}g)" d="${sPath}"/>
<path fill="url(#${id}g)" fill-rule="evenodd" d="${geo.dot}"/>
<g fill="url(#${id}o)" fill-rule="evenodd">
  <path d="${geo.T}"/><path d="${geo.R}"/>
  <path fill-rule="nonzero" d="${EArms}"/>
  <path transform="${N2}" d="${geo.N}"/>
</g>
<path fill="url(#${id}f)" clip-path="url(#${id}clip)" d="${flamePath}"/>
${flameInner}
${extinguisher(extColors).replace('url(#xr)', `url(#${id}x)`)}`

const extGrad = (id) => `<linearGradient id="${id}x" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#ef2a20"/><stop offset=".5" stop-color="#d51a15"/><stop offset="1" stop-color="#9a0a0c"/></linearGradient>
<clipPath id="${id}clip"><rect x="600" y="100" width="90" height="103"/></clipPath>`

// artwork bounding box in source pixels
const BOX = { x: 82, y: 82, w: 775, h: 176 }
const svg = (inner, vb, title) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-labelledby="t"><title id="t">${title}</title>${inner}</svg>\n`
const PAD = 24
const fullVB = `${BOX.x - PAD} ${BOX.y - PAD} ${BOX.w + PAD * 2} ${BOX.h + PAD * 2}`
const tightVB = `${BOX.x} ${BOX.y} ${BOX.w} ${BOX.h}`

const color = (name, p, id, vb) =>
  writeFileSync(new URL(name, out), svg(`<defs>${defs(p, id)}${extGrad(id)}</defs>${letters(id)}`, vb, "CONS.TREIN"))

color("logo-primary.svg", palettes.primary, "p", fullVB)
color("logo-dark.svg", palettes.dark, "d", fullVB)
color("logo-light.svg", palettes.light, "l", fullVB)
color("logo-compact.svg", palettes.dark, "c", tightVB)

/* ---------- monochrome: silhouettes, details knocked out through a mask ---------- */
const mono = (name, fill) => {
  const cut = `<mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="900" height="300"><rect width="900" height="300" fill="#fff"/>
  <g transform="${EXT}"><rect x="733.8" y="147.5" width="32.4" height="43" rx="3" fill="#000"/>
  <path d="M722 211.5h54v8.5h-54z" fill="#000"/></g><g transform="${TOP}"><circle cx="750" cy="105.5" r="5.6" fill="#000"/></g>
  <path d="M740 192c-3-6-3-10.6-.4-15 2-3.4 3.6-6 3.6-10.6 3 2.8 5.4 5.6 5.6 10 .2 5-2.6 10-8.8 15.6z" fill="#000" transform="translate(-.2 0)"/>
</mask>`
  const body = `<g fill="${fill}" fill-rule="evenodd" mask="url(#m)">
  <path d="${geo.C}"/><path d="${geo.square}"/><path d="${geo.N}"/><path d="${sPath}"/><path d="${geo.dot}"/>
  <path d="${geo.T}"/><path d="${geo.R}"/><path fill-rule="nonzero" d="${EArms}"/><path clip-path="url(#mclip)" d="${flamePath}"/>
  <path transform="${N2}" d="${geo.N}"/>
  <path d="${HOSE}" fill="none" stroke="${fill}" stroke-width="8.5" stroke-linecap="round"/>
  <path transform="${NOZZLE}" d="${nozzlePath}"/>
  <g transform="${EXT}"><path d="M722 140.5c0-9.6 7.7-17 17.5-17h21c9.8 0 15.5 7.4 15.5 17V222c0 4-1 6-4 7.6h-46.5c-3 0-3.5-3-3.5-7z"/></g>
  <g transform="${TOP}"><path d="M724 84l33 6.9-1.7 7.4-29-5.9-2.2 29.6-8.6-1.4z"/><path d="M758 99.5l8-1.8 5.4 7.6-5.8 3.9z"/><path d="M741.5 112h17v14h-17z"/><circle cx="750" cy="105.5" r="9.2"/></g></g>`
  writeFileSync(new URL(name, out), svg(`<defs>${cut}<clipPath id="mclip"><rect x="600" y="100" width="90" height="103"/></clipPath></defs>${body}`, fullVB, "CONS.TREIN"))
}
mono("logo-mono-white.svg", "#ffffff")
mono("logo-mono-black.svg", "#0b0e10")

/* ---------- symbol: the original red "O" with the cross, standalone ---------- */
const symbolBody = (p, id) =>
  `<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="161" x2="0" y2="258"><stop offset="0" stop-color="${p.r1}"/><stop offset="1" stop-color="${p.r2}"/></linearGradient></defs><path fill="url(#${id})" fill-rule="evenodd" d="${geo.square}"/>`
writeFileSync(new URL("logo-symbol.svg", out), svg(symbolBody(palettes.dark, "s"), "159 150 104 120", "CONS.TREIN — símbolo"))
writeFileSync(
  new URL("favicon.svg", out),
  svg(`<rect x="132" y="132" width="156" height="156" rx="34" fill="#0b1114"/><g transform="translate(212.5 209.5) scale(1.12) translate(-215 -209.5)">${symbolBody(palettes.dark, "f").replace(/<\/?defs>/g, (m) => m)}</g>`, "132 132 156 156", "CONS.TREIN"),
)
writeFileSync(
  new URL("social-avatar.svg", out),
  svg(`<rect x="0" y="0" width="400" height="400" fill="#0b1114"/><g transform="translate(200 200) scale(2.2) translate(-215 -209.5)">${symbolBody(palettes.dark, "a")}</g>`, "0 0 400 400", "CONS.TREIN"),
)
console.log("branding SVGs written")
