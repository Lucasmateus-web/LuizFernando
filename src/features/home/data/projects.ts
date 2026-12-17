import type { GalleryItem, Project } from "../types"

/** Optimized photos live in /public/treinamentos/<slug>/01.jpg, 02.jpg… (01 is the card cover). */
const photos = (slug: string, count: number): GalleryItem[] =>
  Array.from({ length: count }, (_, index) => ({
    type: "image",
    src: `/treinamentos/${slug}/${String(index + 1).padStart(2, "0")}.jpg`,
  }))

const clip = (slug: string): GalleryItem => ({
  type: "video",
  src: `/treinamentos/${slug}/video.mp4`,
  poster: `/treinamentos/${slug}/video-poster.jpg`,
})

export const projects: readonly Project[] = [
  {
    src: "/treinamentos/combate-incendio/01.jpg",
    alt: "Brigadista controla a chama de um botijão de gás durante treinamento prático",
    title: "Combate a Incêndio e Resposta Inicial",
    category: "NR-23",
    eyebrow: "Treinamento in company",
    summary:
      "Capacitação prática para leitura do cenário, isolamento da área e resposta segura nos primeiros minutos da emergência.",
    description:
      "Treinamento desenvolvido para preparar equipes operacionais e administrativas para agir com rapidez e segurança diante de princípios de incêndio. A formação aborda prevenção, avaliação do cenário, escolha do agente extintor adequado, acionamento correto da brigada e condutas iniciais que reduzem riscos e preservam vidas.",
    highlights: [
      "Uso correto de extintores e agentes extintores",
      "Isolamento da área e organização da resposta inicial",
      "Conduta alinhada à rotina de emergência da empresa",
    ],
    gallery: [...photos("combate-incendio", 10), clip("combate-incendio")],
    objectPosition: "center 55%",
  },
  {
    src: "/treinamentos/trabalho-altura/01.jpg",
    alt: "Dois alunos escalando uma torre de treinamento com cordas e equipamentos de proteção",
    title: "Trabalho em Altura e Acesso por Corda",
    category: "NR-35",
    eyebrow: "Torre de treinamento",
    summary:
      "Prática em torre com ancoragem, progressão por corda e conferência dos equipamentos antes de cada subida.",
    description:
      "Capacitação para quem executa ou supervisiona atividades acima do nível do solo. A turma pratica a conferência de cinturão e acessórios, o uso dos pontos de ancoragem, a progressão por corda e a comunicação durante a subida, em estrutura própria de treinamento, com momentos de teoria em sala.",
    highlights: [
      "Conferência de cinturão e demais equipamentos",
      "Ancoragem e progressão por corda em torre de treinamento",
      "Teoria em sala e prática supervisionada",
    ],
    gallery: [...photos("trabalho-altura", 10), clip("trabalho-altura")],
    objectPosition: "center 40%",
  },
  {
    src: "/treinamentos/espaco-confinado/01.jpg",
    alt: "Trabalhador desce por um poço de acesso com ventilação durante treinamento de espaço confinado",
    title: "Segurança em Espaço Confinado",
    category: "NR-33",
    eyebrow: "Ambiente industrial",
    summary:
      "Treinamento para entrada, inspeção e permanência segura em espaços confinados com foco em análise de risco.",
    description:
      "Treinamento voltado para operações industriais que exigem disciplina técnica em espaços confinados. A formação cobre permissões de entrada, monitoramento do ambiente, reconhecimento de riscos atmosféricos e operacionais, integração entre vigia e equipe interna, além de critérios de segurança para permanência e evacuação.",
    highlights: [
      "Controle de acesso e permissões de entrada",
      "Leitura de riscos atmosféricos e operacionais",
      "Comunicação entre vigia, equipe e supervisão",
    ],
    gallery: photos("espaco-confinado", 10),
    objectPosition: "center 30%",
  },
  {
    src: "/treinamentos/resgate-vertical/01.jpg",
    alt: "Resgatistas movimentam uma vítima suspensa por cordas em estrutura de treinamento",
    title: "Resgate Vertical Assistido",
    category: "NBR 16.710",
    eyebrow: "Cenário realístico",
    summary:
      "Simulação prática de resgate com cordas, maca e acesso a espaços restritos, com coordenação da equipe.",
    description:
      "Treinamento voltado à execução segura de resgates em estruturas elevadas, tubulações e ambientes de difícil acesso, com referência na NBR 16.710. A atividade desenvolve a montagem de sistemas por corda, o uso de maca, a movimentação controlada da vítima e a comunicação entre operadores, inclusive em cenários confinados com respiração autônoma.",
    highlights: [
      "Montagem de sistemas por corda e redundâncias",
      "Retirada controlada de vítima em altura e em espaços restritos",
      "Comunicação operacional em cenário crítico",
    ],
    gallery: photos("resgate-vertical", 10),
    objectPosition: "center 35%",
  },
  {
    src: "/treinamentos/formacao-bombeiro/01.jpg",
    alt: "Três bombeiros civis uniformizados, de capacete, em formação",
    title: "Formação de Bombeiro Civil",
    category: "Bombeiro Civil",
    eyebrow: "Formação e prática",
    summary:
      "Equipes uniformizadas em exercícios de mangueira, jato d’água e ronda, com postura, disciplina e comunicação de brigada.",
    description:
      "Formação prática de bombeiros civis que combina postura profissional, uso de equipamentos e rotina de ronda. Os alunos praticam o manuseio de mangueiras e jatos, o deslocamento em dupla, a leitura do ambiente e a comunicação por rádio para agir com disciplina desde os primeiros minutos de uma ocorrência.",
    highlights: [
      "Manuseio de mangueiras e jato d’água",
      "Postura, disciplina e trabalho em equipe",
      "Ronda e comunicação por rádio",
    ],
    gallery: photos("formacao-bombeiro", 8),
    objectPosition: "center 28%",
  },
  {
    src: "/treinamentos/bombeiro-empresas/01.jpg",
    alt: "Três bombeiros civis uniformizados diante de uma planta industrial",
    title: "Bombeiro Civil em Eventos e Indústrias",
    category: "Eventos e empresas",
    eyebrow: "Presença em campo",
    summary:
      "Equipes de bombeiro civil uniformizadas e equipadas, prontas para atuar em eventos, empresas e plantas industriais.",
    description:
      "Atuação de bombeiros civis em ambientes com grande circulação de pessoas, como eventos e empresas, e em instalações industriais. A equipe chega uniformizada, identificada e equipada, com prevenção, ronda e primeiros socorros, para que o contratante conte com presença técnica e confiança na rotina de segurança.",
    highlights: [
      "Equipe uniformizada e identificada",
      "Prevenção e primeiros socorros em eventos",
      "Presença técnica em ambiente industrial",
    ],
    gallery: photos("bombeiro-empresas", 6),
    objectPosition: "center 30%",
  },
]
