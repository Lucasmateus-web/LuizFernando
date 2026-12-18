export type HeroSlide = {
  src: string
  alt: string
  /** Specialty shown in the small caption (never changes the main hero text). */
  label: string
  /** object-position that keeps faces and equipment inside the 16:9 desktop crop. */
  position: string
}

/**
 * Real training photos, one per specialty, all landscape (4:3 or wider) so none is stretched.
 * Sources are WebP at most 1600px wide; next/image serves AVIF/WebP at the size each screen needs.
 */
export const heroSlides: readonly HeroSlide[] = [
  {
    src: "/hero/fotos/bombeiro-civil.webp",
    alt: "Três bombeiras civis uniformizadas, de braços cruzados, ao ar livre",
    label: "Bombeiro civil",
    position: "50% 32%",
  },
  {
    src: "/hero/fotos/brigada-incendio.webp",
    alt: "Turma de brigada de incêndio reunida atrás de uma maca de resgate",
    label: "Brigada de incêndio",
    position: "50% 58%",
  },
  {
    src: "/hero/fotos/nr-33.webp",
    alt: "Instrutor apresenta equipamentos a alunos de uniforme vermelho e capacete amarelo em treinamento de espaço confinado",
    label: "Espaço confinado",
    position: "50% 42%",
  },
  {
    src: "/hero/fotos/nr-35.webp",
    alt: "Turma de capacete amarelo observa a torre de treinamento em altura, com cordas e estrutura metálica",
    label: "Trabalho em altura",
    position: "50% 40%",
  },
  {
    src: "/hero/fotos/resgate-altura.webp",
    alt: "Dois instrutores de resgate em altura, de capacete e equipamentos, conferem uma prancheta",
    label: "Resgate em altura · NBR 16.710",
    position: "50% 24%",
  },
]

export const heroTopics = ["NR-20", "NR-23", "NR-33", "NR-35", "APH", "Resgate"] as const

export const HERO_INTERVAL_MS = 10_000
