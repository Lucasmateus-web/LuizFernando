import type { Statistic } from "../types"

// Not displayed: these figures have no verified source yet. Restore the section only after the owner confirms them.
export const stats: readonly Statistic[] = [
  { icon: "award", value: 150, suffix: "+", label: "Treinamentos" },
  { icon: "users", value: 2500, suffix: "+", label: "Profissionais Capacitados" },
  { icon: "building", value: 50, suffix: "+", label: "Empresas Atendidas" },
]

export const certifications = [
  "Bombeiro Civil Credenciado",
  "Técnico em Segurança do Trabalho",
  "Técnico em Enfermagem",
  "Coordenador de Resgate Técnico",
  "Alpinista Industrial",
  "Black Hawk - 97",
  "Instrutor técnico das NR's: 01, 06, 11, 12, 20, 23, 33 e 35",
  "Instrutor de Primeiros Socorros e APH",
]
