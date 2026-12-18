import { copyFile, mkdir, readdir, rm } from "node:fs/promises"

const destination = new URL("../public/fonts/", import.meta.url)
await mkdir(destination, { recursive: true })

// Manrope (titles) and Inter (text and interface) are the only typefaces. Remove anything else.
const keep = ["manrope-latin.woff2", "inter-latin.woff2", "OFL-manrope.txt", "OFL-inter.txt"]
for (const file of await readdir(destination)) {
  if (!keep.includes(file)) await rm(new URL(file, destination), { force: true })
}

const copyFamily = async (name) => {
  const root = new URL(`../node_modules/@fontsource-variable/${name}/`, import.meta.url)
  await copyFile(
    new URL(`files/${name}-latin-wght-normal.woff2`, root),
    new URL(`${name}-latin.woff2`, destination),
  )
  await copyFile(new URL("LICENSE", root), new URL(`OFL-${name}.txt`, destination))
}
await copyFamily("manrope")
await copyFamily("inter")
console.log("Manrope e Inter (com licenças) sincronizadas.")
