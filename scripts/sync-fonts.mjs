import { copyFile, mkdir, rm } from "node:fs/promises"

const destination = new URL("../public/fonts/", import.meta.url)
await mkdir(destination, { recursive: true })

const files = [
  ["barlow-condensed", "600"],
  ["barlow-condensed", "700"],
  ["barlow", "400"],
  ["barlow", "500"],
  ["barlow", "600"],
]

for (const [family, weight] of files) {
  const source = new URL(`../node_modules/@fontsource/${family}/`, import.meta.url)
  await copyFile(
    new URL(`files/${family}-latin-${weight}-normal.woff2`, source),
    new URL(`${family}-${weight}.woff2`, destination),
  )
}
for (const family of ["barlow", "barlow-condensed"]) {
  const source = new URL(`../node_modules/@fontsource/${family}/`, import.meta.url)
  await copyFile(new URL("LICENSE", source), new URL(`OFL-${family}.txt`, destination))
}
for (const old of ["outfit-latin.woff2", "plus-jakarta-sans-latin.woff2", "OFL-outfit.txt", "OFL-plus-jakarta-sans.txt"]) {
  await rm(new URL(old, destination), { force: true })
}
console.log("Fontes locais (Barlow + Barlow Condensed) e licenças sincronizadas.")
