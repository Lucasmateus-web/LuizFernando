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
    name: "Líquidos e inflamáveis",
    short: "Prática com GLP e fogo controlado.",
    icon: "flame",
  },
  {
    code: "NR-23",
    name: "Brigada de incêndio",
    short: "Mangueira, posição e comunicação.",
    icon: "extinguisher",
  },
  {
    code: "NR-33",
    name: "Espaço confinado",
    short: "Ambiente, acesso e monitoramento.",
    icon: "scan",
  },
  {
    code: "NR-35",
    name: "Trabalho em altura",
    short: "Corda, ancoragem e controle do corpo.",
    icon: "altitude",
  },
  {
    code: "APH",
    name: "Atendimento pré-hospitalar",
    short: "Reanimação e primeiros socorros.",
    icon: "pulse",
  },
  { code: "BC", name: "Bombeiro civil", short: "Disciplina, postura e prontidão.", icon: "shield" },
  {
    code: "RTO",
    name: "Resgate técnico operacional",
    short: "Retirada de vítima em área restrita.",
    icon: "lifebuoy",
  },
  {
    code: "RTC",
    name: "Plano de resgate",
    short: "Altura e espaço confinado: briefing e funções.",
    icon: "plan",
  },
] as const satisfies readonly {
  code: string
  name: string
  short: string
  icon: ServiceIcon
}[]

export const services = lines.map((line, index) => ({
  ...line,
  id: `servico-${line.code.toLowerCase()}`,
  training: trainings[index],
}))

export type Service = (typeof services)[number]
