import { trainings } from "./trainings"

export type ServiceIcon =
  "flame" | "extinguisher" | "scan" | "altitude" | "pulse" | "shield" | "lifebuoy" | "plan"

/**
 * The company's training lines. Photos, titles and descriptions come from `trainings`
 * so the services menu, the story section and the gallery never drift apart.
 */
const lines = [
  {
    code: "NR-20",
    category: "Norma regulamentadora",
    name: "Líquidos e inflamáveis",
    short: "Prática com GLP e fogo controlado.",
    icon: "flame",
  },
  {
    code: "NR-23",
    category: "Norma regulamentadora",
    name: "Brigada de incêndio",
    short: "Mangueira, posição e comunicação.",
    icon: "extinguisher",
  },
  {
    code: "NR-33",
    category: "Norma regulamentadora",
    name: "Espaço confinado",
    short: "Ambiente, acesso e monitoramento.",
    icon: "scan",
  },
  {
    code: "NR-35",
    category: "Norma regulamentadora",
    name: "Trabalho em altura",
    short: "Corda, ancoragem e controle do corpo.",
    icon: "altitude",
  },
  {
    code: "APH",
    category: "Primeiros socorros",
    name: "Atendimento pré-hospitalar",
    short: "Reanimação e primeiros socorros.",
    icon: "pulse",
  },
  {
    code: "BC",
    category: "Formação profissional",
    name: "Bombeiro civil",
    short: "Disciplina, postura e prontidão.",
    icon: "shield",
  },
  {
    code: "RTO",
    category: "Resgate técnico",
    name: "Resgate técnico operacional",
    short: "Retirada de vítima em área restrita.",
    icon: "lifebuoy",
  },
  {
    code: "RTC",
    category: "Resgate técnico",
    name: "Plano de resgate",
    short: "Altura e espaço confinado: briefing e funções.",
    icon: "plan",
  },
] as const satisfies readonly {
  code: string
  name: string
  short: string
  category: string
  icon: ServiceIcon
}[]

export const services = lines.map((line, index) => ({
  ...line,
  id: `servico-${line.code.toLowerCase()}`,
  training: trainings[index],
}))

export type Service = (typeof services)[number]
