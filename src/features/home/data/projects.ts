import { photo, projectPhotos } from "@/shared/media/media"
import type { Project } from "../types"

// Each entry describes only what its photograph shows, plus the subject it relates to.
type ProjectDraft = Omit<Project, "src" | "alt" | "imageWidth" | "imageHeight" | "objectPosition">

const drafts: readonly ProjectDraft[] = [
  {
    title: "Turma de brigada com macas de resgate",
    category: "Brigada",
    eyebrow: "Registro de turma",
    summary: "Turma uniformizada posa com macas de resgate laranja, em área aberta.",
    description:
      "A turma está reunida em área aberta, com roupas de combate a incêndio, capacetes e macas de resgate laranja à frente. É o registro de grupo de uma atividade de brigada.",
    highlights: [
      "Roupas de combate a incêndio e capacetes",
      "Macas de resgate usadas na atividade",
      "Turma reunida em área externa",
    ],
  },
  {
    title: "Atividade em equipamento industrial cilíndrico",
    category: "Espaço confinado",
    eyebrow: "Ambiente industrial",
    summary: "Profissional de macacão laranja e lanterna de cabeça dentro de um equipamento de grande porte.",
    description:
      "O profissional, de macacão laranja e lanterna de cabeça, está no interior de um equipamento cilíndrico de acesso restrito e pouca luz. É o tipo de ambiente tratado pela NR-33, em que a entrada depende de permissão, monitoramento e plano de emergência.",
    highlights: [
      "Acesso restrito e iluminação própria",
      "Permissão de entrada e monitoramento do ambiente",
      "Plano de emergência definido antes da entrada",
    ],
  },
  {
    title: "Resgate com maca em estrutura metálica",
    category: "Resgate técnico",
    eyebrow: "Simulação",
    summary: "Equipe em cordas durante exercício de resgate em uma estrutura metálica.",
    description:
      "Exercício em uma estrutura metálica, com um profissional posicionado na horizontal sobre o sistema e outros em cordas ao redor. Esse tipo de manobra exige comunicação e coordenação para movimentar a vítima com estabilidade.",
    highlights: [
      "Profissional posicionado na horizontal",
      "Equipe trabalhando em cordas",
      "Coordenação para movimentar a vítima com estabilidade",
    ],
  },
  {
    title: "Aula teórica em sala",
    category: "NR-35",
    eyebrow: "Parte teórica",
    summary: "Turma de macacão azul assiste à apresentação do instrutor em sala de aula.",
    description:
      "A turma de macacão azul assiste à parte teórica em uma sala com projetor e quadro branco. Nessa etapa, o instrutor apresenta os conceitos e os procedimentos do treinamento.",
    highlights: [
      "Sala de aula com projetor",
      "Turma uniformizada",
      "Apresentação de conceitos e procedimentos",
    ],
  },
  {
    title: "Bombeiros civis em estande da CONS.TREIN",
    category: "Bombeiro civil",
    eyebrow: "Equipe",
    summary: "Três bombeiros civis uniformizados diante de um estande com a marca CONS.TREIN.",
    description:
      "Três bombeiros civis, de capacete e uniforme vermelho, posam diante do painel de um estande da CONS.TREIN, que traz a marca e informações sobre os serviços.",
    highlights: [
      "Uniforme e capacete de bombeiro civil",
      "Identificação da marca CONS.TREIN",
      "Equipe uniformizada e identificada",
    ],
  },
  {
    title: "Equipe com EPI em galpão de treinamento",
    category: "NR-33",
    eyebrow: "Treinamento prático",
    summary: "Equipe com equipamentos de proteção e de corda em pé ao lado de um manequim deitado.",
    description:
      "A equipe posa no galpão de treinamento, com capacetes, cintos e equipamentos de corda, ao lado de um manequim deitado no chão. O manequim é usado para simular a vítima nos exercícios de resgate.",
    highlights: [
      "Equipamentos de proteção e de corda",
      "Manequim para simular a vítima",
      "Treinamento em galpão coberto",
    ],
  },
]

export const projects: readonly Project[] = drafts.map((draft, index) => {
  const entry = photo(projectPhotos[index]!)
  return {
    ...draft,
    src: entry.src,
    alt: entry.alt.pt,
    imageWidth: entry.width,
    imageHeight: entry.height,
    objectPosition: entry.objectPosition,
  }
})
