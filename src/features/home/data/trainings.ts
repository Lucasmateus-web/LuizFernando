import type { Photo, Training } from "../types"
import { projects } from "./projects"

// Content follows the scope of each Brazilian regulation (NR) or course. The owner should confirm
// workload and syllabus before the text is treated as the final course description.
type TrainingDraft = Omit<Training, "title" | "gallery"> & { gallery: readonly string[] }

const extraPhotos: Record<string, Photo> = {
  "/training-a5.jpg": {
    src: "/training-a5.jpg",
    alt: "Vista de dentro de uma tubulação: socorrista com equipamento de respiração autônoma no fundo do duto",
    objectPosition: "center",
  },
  "/training-9.jpg": {
    src: "/training-9.jpg",
    alt: "Resgatista de capacete e equipamento preto durante atividade de resgate, com outros profissionais ao fundo",
    objectPosition: "center 30%",
  },
  "/training-10.jpg": {
    src: "/training-10.jpg",
    alt: "Luiz Fernando de jaleco branco e estetoscópio, de braços cruzados",
    objectPosition: "center 22%",
  },
}

const define = (draft: TrainingDraft): TrainingDraft & { title: string } => ({
  ...draft,
  title: `${draft.category} - ${draft.name}`,
})

const drafts = [
  define({
    src: "/training-6.jpg",
    gallery: ["/training-a1.jpg", "/training-12.jpg"],
    alt: "Instrutor de uniforme vermelho e aluno de capacete amarelo manuseiam um botijão de GLP com chama controlada, enquanto a turma observa",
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
    objectPosition: "center 36%",
  }),
  define({
    src: "/training-5.jpg",
    gallery: ["/training-12.jpg", "/training-a1.jpg"],
    alt: "Brigadista de uniforme vermelho agachado ao lado de uma linha de mangueira estendida no chão, com a turma ao fundo",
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
    objectPosition: "center 32%",
  }),
  define({
    src: "/training-a4.jpg",
    gallery: ["/training-a5.jpg", "/training-b3.jpg"],
    alt: "Silhueta de profissional com equipamento de respiração autônoma agachado dentro de uma tubulação circular",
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
    objectPosition: "center center",
  }),
  define({
    src: "/training-2.jpg",
    gallery: ["/training-b1.jpg", "/training-11.jpg"],
    alt: "Profissional de uniforme vermelho suspenso em uma corda inclinada, com a cidade de Recife ao fundo",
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
    objectPosition: "center 34%",
  }),
  define({
    src: "/training-1.jpg",
    gallery: ["/training-7.jpg", "/training-10.jpg"],
    alt: "Socorrista com capacete amarelo e equipamento de respiração prende uma vítima simulada a uma maca dentro de um tanque",
    category: "APH",
    name: "Atendimento pré-hospitalar",
    summary:
      "Avaliação da cena e da vítima, primeiros cuidados e imobilização, com simulações em ambientes de acesso difícil.",
    objective:
      "Preparar a equipe para prestar o primeiro atendimento até a chegada do socorro especializado.",
    topics: [
      "Segurança da cena e avaliação primária",
      "Controle de hemorragias e reanimação cardiopulmonar",
      "Imobilização e transporte de vítimas",
      "Atendimento em ambientes restritos",
    ],
    context:
      "Simulações com vítima simulada, incluindo a retirada de dentro de um tanque, em espaço estreito e com equipamento de proteção respiratória.",
    objectPosition: "center center",
  }),
  define({
    src: "/training-a3.jpg",
    gallery: ["/training-a2.jpg", "/training-12.jpg"],
    alt: "Luiz Fernando de uniforme laranja e capacete de resgate, de braços cruzados",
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
    objectPosition: "center 30%",
  }),
  define({
    src: "/training-7.jpg",
    gallery: ["/training-1.jpg", "/training-11.jpg"],
    alt: "Socorrista com capacete amarelo e proteção respiratória fixa uma vítima simulada em uma maca dentro de um tanque",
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
    objectPosition: "center 38%",
  }),
  define({
    src: "/training-8.jpg",
    gallery: ["/training-9.jpg", "/training-b1.jpg"],
    alt: "Dois resgatistas de equipamento preto conversam, um deles com uma prancheta, antes de iniciar a operação",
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
    objectPosition: "center 38%",
  }),
]

const photoFor = (src: string): Photo => {
  const extra = extraPhotos[src]
  if (extra) return extra
  const project = projects.find((item) => item.src === src)
  if (project) return { src, alt: project.alt, objectPosition: project.objectPosition ?? "center 35%" }
  const cover = drafts.find((item) => item.src === src)
  if (cover) return { src, alt: cover.alt, objectPosition: cover.objectPosition }
  throw new Error(`Unknown photograph ${src}`)
}

// Galleries are resolved once every cover exists, so a gallery can reuse any photograph of the site.
export const trainings: readonly Training[] = drafts.map((draft) => ({
  ...draft,
  gallery: draft.gallery.map(photoFor),
}))
