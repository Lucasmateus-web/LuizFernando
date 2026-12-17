import inventory from "./inventory.json"

// Single entry point for every photograph and video of the site. Paths, dimensions, alt text and
// focal points come from inventory.json, which scripts/build-media.py generates from acervo/original.
export type MediaAlt = { pt: string; en: string; es: string; zh: string }
export type PhotoEntry = {
  src: string
  width: number
  height: number
  objectPosition: string
  alt: MediaAlt
}
export type VideoEntry = {
  src: string
  poster: string
  width: number
  height: number
  duration: number
  alt: MediaAlt
}

const photos: Record<string, PhotoEntry> = inventory.photos
const videos: Record<string, VideoEntry> = inventory.videos

export const photo = (id: string): PhotoEntry => {
  const entry = photos[id]
  if (!entry) throw new Error(`Unknown photograph "${id}"`)
  return entry
}

export const video = (id: string): VideoEntry => {
  const entry = videos[id]
  if (!entry) throw new Error(`Unknown video "${id}"`)
  return entry
}

export const allMedia = (): readonly { alt: MediaAlt }[] => [
  ...Object.values(photos),
  ...Object.values(videos),
]

/** Which scenes the hero shows, in order. Desktop prefers landscape photographs; videos are vertical. */
export const heroScenes = [
  { kind: "photo", id: "N35-01" },
  { kind: "video", id: "V-BR-07" },
  { kind: "photo", id: "N33-01" },
  { kind: "video", id: "V-BR-08" },
  { kind: "photo", id: "BC-11" },
  { kind: "video", id: "V-BR-17" },
  { kind: "photo", id: "RA-11" },
] as const

/** Training covers followed by the other photographs of the same training. */
export const trainingPhotos = {
  "NR-20": ["BR-12", "BR-09"],
  "NR-23": ["BR-13", "BR-07", "BR-01", "BR-11", "BR-02"],
  "NR-33": ["N33-16", "N33-08", "N33-09", "N33-11", "N33-14"],
  "NR-35": ["N35-02", "N35-03", "N35-04", "N35-06", "N35-10"],
  APH: ["BR-04", "BR-08", "BR-10", "BR-03"],
  BC: ["BC-12", "BC-14", "BC-13", "BC-03", "BC-09"],
  RTO: ["RA-08", "RA-06", "RA-07", "RA-14", "RA-03"],
  RTC: ["RA-10", "RA-05", "RA-09", "RA-01", "RA-04"],
} as const

export const projectPhotos = ["BR-05", "N33-15", "RA-02", "N35-08", "BC-10", "N33-06"] as const
