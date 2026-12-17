// Rasterises the vector brand set: transparent PNGs, favicon/ICO, touch icons, social avatar and the OG image.
import sharp from "sharp"
import { writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"

const dir = new URL("../public/branding/", import.meta.url)
const pub = new URL("../public/", import.meta.url)
const svg = (name, width) => sharp(fileURLToPath(new URL(name, dir)), { density: 600 }).resize({ width }).png()

for (const [name, width] of [
  ["logo-primary", 3000], ["logo-dark", 3000], ["logo-light", 3000],
  ["logo-compact", 2400], ["logo-mono-white", 3000], ["logo-mono-black", 3000], ["logo-symbol", 1024],
]) {
  await svg(`${name}.svg`, width).toFile(fileURLToPath(new URL(`${name}.png`, dir)))
}
await svg("social-avatar.svg", 1024).toFile(fileURLToPath(new URL("social-avatar.png", dir)))

const favicons = { "favicon-16.png": 16, "favicon-32.png": 32, "favicon-48.png": 48, "apple-touch-icon.png": 180, "icon-192.png": 192, "icon-512.png": 512 }
for (const [file, size] of Object.entries(favicons)) await svg("favicon.svg", size).toFile(fileURLToPath(new URL(file, dir)))

// favicon.ico with PNG-compressed 16/32/48 frames
const frames = await Promise.all([16, 32, 48].map((s) => svg("favicon.svg", s).toBuffer()))
const head = Buffer.alloc(6); head.writeUInt16LE(1, 2); head.writeUInt16LE(frames.length, 4)
let offset = 6 + 16 * frames.length
const entries = frames.map((buf, i) => {
  const s = [16, 32, 48][i]; const e = Buffer.alloc(16)
  e[0] = s; e[1] = s; e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6); e.writeUInt32LE(buf.length, 8); e.writeUInt32LE(offset, 12)
  offset += buf.length; return e
})
writeFileSync(new URL("../src/app/favicon.ico", import.meta.url), Buffer.concat([head, ...entries, ...frames]))

// Open Graph 1200x630: real field photo, dark fade, logo on the left.
const photo = await sharp(fileURLToPath(new URL("training-a1.jpg", pub))).resize(1200, 630, { fit: "cover" }).toBuffer()
const fade = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#06090b" stop-opacity=".97"/><stop offset=".55" stop-color="#06090b" stop-opacity=".9"/><stop offset="1" stop-color="#06090b" stop-opacity=".5"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/><rect x="72" y="436" width="64" height="4" fill="#f77f00"/></svg>`)
const logo = await svg("logo-dark.svg", 860).toBuffer()
await sharp(photo).composite([{ input: fade }, { input: logo, left: 52, top: 190 }]).jpeg({ quality: 88 }).toFile(fileURLToPath(new URL("og-image.jpg", pub)))
console.log("PNG/ICO/OG exported")
