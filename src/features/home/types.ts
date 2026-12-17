export type Project = {
  src: string
  alt: string
  title: string
  category: string
  eyebrow: string
  summary: string
  description: string
  highlights: string[]
  imageWidth: number
  imageHeight: number
  objectPosition?: string
}

export type Training = {
  src: string
  alt: string
  /** Short label such as "NR-35". */
  category: string
  name: string
  /** Full name, used in the contact form. */
  title: string
  /** Short description shown on the carousel slide. */
  summary: string
  objective: string
  topics: string[]
  context: string
  objectPosition: string
  cover: Photo
  /** Other photographs related to the training, shown in the card carousel after the cover. */
  gallery: readonly Photo[]
}

export type Photo = { src: string; alt: string; objectPosition: string; width: number; height: number }

export type Partner = { name: string; logo: string }

export type Statistic = {
  icon: "award" | "users" | "building"
  value: number
  suffix: string
  label: string
}
