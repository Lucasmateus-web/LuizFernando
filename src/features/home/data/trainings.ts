import type { Photo, Training } from "../types"
import { photo, trainingPhotos } from "@/shared/media/media"

// Content follows the scope of each Brazilian regulation (NR) or course. The owner should confirm
// workload and syllabus before the text is treated as the final course description.
type TrainingDraft = Omit<Training, "title" | "src" | "alt" | "objectPosition" | "gallery" | "cover">

const define = (draft: TrainingDraft): TrainingDraft & { title: string } => ({
  ...draft,
  title: `${draft.category} - ${draft.name}`,
})

const drafts = [
  define({
    category: "NR-20",
    name: "Segurança e saúde com inflamáveis e combustíveis",
    summary:
      "Riscos de incêndio e explosão em atividades com líquidos e gases inflamáveis, com demonstração prática de GLP e fogo controlado.",
    objective:
      "Preparar o trabalhador para reconhecer os riscos de incêndio e explosão e agir corretamente ao lidar com inflamáveis e combustíveis.",
    topics: [
      "Propriedades e riscos de líquidos e gases inflamáveis",
      "Fontes de ignição e áreas classificadas",
      "Procedimentos de trabalho e equipamentos de proteção",
      "Resposta a vazamento e a princípio de incêndio",
    ],
    context:
      "Para empresas que armazenam, transportam ou manipulam inflamáveis e combustíveis. A parte prática usa GLP com chama controlada.",
  }),
  define({
    category: "NR-23",
    name: "Proteção contra incêndio e brigada de emergência",
    summary:
      "Prevenção, uso de extintores e mangueiras e atuação coordenada da brigada nos primeiros minutos de um incêndio.",
    objective:
      "Capacitar a equipe para prevenir incêndios, combater princípios de fogo e conduzir o abandono seguro do local.",
    topics: [
      "Teoria do fogo, classes de incêndio e agentes extintores",
      "Uso de extintores e manuseio de linha de mangueira",
      "Posicionamento, comunicação e divisão de funções na brigada",
      "Alarme, rota de fuga e abandono da área",
    ],
    context: "O treinamento considera a estrutura e o plano de emergência da empresa contratante.",
  }),
  define({
    category: "NR-33",
    name: "Trabalhadores e supervisores em espaço confinado",
    summary:
      "Reconhecimento dos riscos do ambiente, controle de acesso e monitoramento antes e durante a entrada em espaços confinados.",
    objective:
      "Formar trabalhadores, vigias e supervisores para entrar e conduzir atividades em espaços confinados com os riscos controlados.",
    topics: [
      "Identificação de espaços confinados e de seus riscos",
      "Permissão de entrada e trabalho",
      "Monitoramento da atmosfera, ventilação e proteção respiratória",
      "Funções de cada integrante, comunicação e emergência",
    ],
    context:
      "Para tanques, dutos, galerias, caldeiras e outros locais de acesso restrito e ventilação deficiente.",
  }),
  define({
    category: "NR-35",
    name: "Trabalhadores e supervisores de atividades em altura",
    summary:
      "Planejamento e execução de trabalho acima de 2 metros, com análise de risco, ancoragem e equipamentos contra queda.",
    objective:
      "Capacitar para executar e supervisionar atividades em altura com o risco de queda controlado.",
    topics: [
      "Análise de risco e permissão de trabalho",
      "Sistemas de ancoragem e linhas de vida",
      "Inspeção e uso de cinto, talabarte e trava-quedas",
      "Procedimentos de emergência e resgate",
    ],
    context:
      "Para trabalhos em fachadas, telhados, estruturas metálicas e andaimes. Inclui prática de movimentação e posicionamento em corda.",
  }),
  define({
    category: "APH",
    name: "Atendimento pré-hospitalar",
    summary:
      "Avaliação da vítima, reanimação, curativos e imobilização, com prática em manequim e em simulações com a turma.",
    objective:
      "Preparar a equipe para prestar o primeiro atendimento até a chegada do socorro especializado.",
    topics: [
      "Segurança da cena e avaliação primária",
      "Controle de hemorragias e reanimação cardiopulmonar",
      "Imobilização e transporte de vítimas",
      "Prática com manequim de RCP e simulações de atendimento",
    ],
    context:
      "Prática com manequim de RCP, curativos e imobilização em maca, em simulações com a turma.",
  }),
  define({
    category: "BC",
    name: "Bombeiro civil",
    summary:
      "Formação para atuar na prevenção e no combate a incêndio, nos primeiros socorros e no salvamento em edificações e empresas.",
    objective:
      "Formar o profissional para atuar na prevenção, no combate a incêndio e no atendimento inicial a emergências.",
    topics: [
      "Prevenção e combate a incêndio",
      "Primeiros socorros",
      "Noções de salvamento e evacuação",
      "Conduta profissional, comunicação e rotina de plantão",
    ],
    context: "Para quem atua ou pretende atuar como bombeiro civil em edificações e empresas.",
  }),
  define({
    category: "RTO",
    name: "Resgate técnico operacional",
    summary:
      "Retirada de vítimas em áreas restritas com maca, cordas e equipamentos de resgate, com comando e comunicação definidos.",
    objective: "Capacitar equipes para planejar e executar resgates em locais de difícil acesso.",
    topics: [
      "Montagem de sistemas com cordas e ancoragens",
      "Acondicionamento da vítima em maca",
      "Comando e comunicação durante a operação",
      "Uso de proteção respiratória em ambiente restrito",
    ],
    context: "Aplicável a espaços confinados, estruturas elevadas e outras áreas de acesso restrito.",
  }),
  define({
    category: "RTC",
    name: "Plano de resgate para altura e espaço confinado",
    summary:
      "Planejamento do resgate: análise do local, conferência de equipamentos e definição de funções antes da operação.",
    objective:
      "Elaborar e praticar o plano de resgate necessário para atividades em altura e em espaços confinados.",
    topics: [
      "Análise do cenário e dos riscos da operação",
      "Dimensionamento da equipe e dos equipamentos",
      "Briefing, definição de funções e comunicação",
      "Conferência de equipamentos e simulação",
    ],
    context: "O plano é montado antes da atividade e testado em exercício com a equipe de resgate.",
  }),
]

const toPhoto = (id: string): Photo => {
  const entry = photo(id)
  return { src: entry.src, alt: entry.alt.pt, objectPosition: entry.objectPosition, width: entry.width, height: entry.height }
}

export const trainings: readonly Training[] = drafts.map((draft) => {
  const [cover, ...gallery] = trainingPhotos[draft.category as keyof typeof trainingPhotos].map(toPhoto)
  if (!cover) throw new Error(`No photographs for ${draft.category}`)
  return { ...draft, cover, src: cover.src, alt: cover.alt, objectPosition: cover.objectPosition, gallery }
})
