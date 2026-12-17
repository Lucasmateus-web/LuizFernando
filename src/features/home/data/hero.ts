export type Reel = { src: string; poster: string; caption: string }

/** Portrait clips, re-encoded for the web (about 4.5 MB in total). Captions describe what is on screen. */
export const reels: readonly Reel[] = [
  { src: "/hero/reel-1.mp4", poster: "/hero/reel-1.jpg", caption: "Fogo controlado com GLP" },
  {
    src: "/hero/reel-2.mp4",
    poster: "/hero/reel-2.jpg",
    caption: "Combate a incêndio com espuma",
  },
  {
    src: "/hero/reel-3.mp4",
    poster: "/hero/reel-3.jpg",
    caption: "Simulado de resgate com maca",
  },
]

export const heroTopics = ["NR-20", "NR-23", "NR-33", "NR-35", "APH", "Resgate"] as const
