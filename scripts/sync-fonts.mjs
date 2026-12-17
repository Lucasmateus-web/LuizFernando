import { copyFile, mkdir, readdir, rm } from "node:fs/promises"

const destination = new URL("../public/fonts/", import.meta.url)
await mkdir(destination, { recursive: true })

// Manrope is the only typeface of the site. Remove files from previous families.
for (const file of await readdir(destination)) {
  if (!file.startsWith("manrope") && !file.startsWith("OFL-manrope")) {
    await rm(new URL(file, destination), { force: true })
  }
}

const manrope = new URL("../node_modules/@fontsource-variable/manrope/", import.meta.url)
await copyFile(
  new URL("files/manrope-latin-wght-normal.woff2", manrope),
  new URL("manrope-latin.woff2", destination),
)
await copyFile(new URL("LICENSE", manrope), new URL("OFL-manrope.txt", destination))
console.log("Manrope e licença sincronizadas.")
