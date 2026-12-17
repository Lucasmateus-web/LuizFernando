import { copyFile, mkdir } from "node:fs/promises"

const destination = new URL("../public/fonts/", import.meta.url)
await mkdir(destination, { recursive: true })
const source = new URL("../node_modules/@fontsource-variable/instrument-sans/", import.meta.url)
await copyFile(new URL("files/instrument-sans-latin-wght-normal.woff2", source), new URL("instrument-sans.woff2", destination))
await copyFile(new URL("LICENSE", source), new URL("OFL-instrument-sans.txt", destination))
console.log("Instrument Sans (variável, latin) e licença sincronizadas.")
