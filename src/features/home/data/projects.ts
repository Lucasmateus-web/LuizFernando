import type { Project } from "../types"

// Each entry describes only what the photograph shows, plus the subject it relates to.
export const projects: readonly Project[] = [
  {
    src: "/training-a1.jpg",
    alt: "Instrutor de uniforme vermelho agachado ao lado de um botijão de GLP com chama controlada, em área aberta",
    title: "Demonstração de fogo em botijão de GLP",
    category: "Incêndio",
    eyebrow: "Demonstração prática",
    summary: "Instrutor mostra o comportamento da chama em um botijão de GLP, em área aberta.",
    description:
      "O instrutor, agachado ao lado do botijão, demonstra a chama controlada em um ponto de vazamento de gás. A demonstração mostra à turma como o GLP queima e por que o manuseio exige atenção.",
    highlights: [
      "Chama controlada em área aberta",
      "Reconhecimento do risco de vazamento de gás",
      "Orientação sobre posicionamento seguro",
    ],
    imageWidth: 1600,
    imageHeight: 1066,
    objectPosition: "center 42%",
  },
  {
    src: "/training-b1.jpg",
    alt: "Dois profissionais de capacete com equipamentos de corda em uma torre de andaime metálica",
    title: "Simulação de resgate em estrutura metálica",
    category: "Altura",
    eyebrow: "Simulação",
    summary: "Dois profissionais ligados por cordas em uma torre de andaime, durante exercício de resgate.",
    description:
      "Exercício realizado em uma torre de andaime. Dois profissionais de capacete, equipados com cordas e cintos, trabalham juntos na movimentação. A atividade pratica o uso de cordas e pontos de ancoragem e a comunicação entre as pessoas envolvidas.",
    highlights: [
      "Cordas e ancoragens em estrutura metálica",
      "Uso de capacete e equipamentos de proteção individual",
      "Comunicação entre os profissionais na manobra",
    ],
    imageWidth: 720,
    imageHeight: 1280,
    objectPosition: "center 42%",
  },
  {
    src: "/training-b3.jpg",
    alt: "Profissional de macacão laranja e lanterna de cabeça no interior de um grande equipamento industrial cilíndrico",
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
    imageWidth: 1200,
    imageHeight: 1600,
    objectPosition: "center center",
  },
  {
    src: "/training-11.jpg",
    alt: "Equipe suspensa em cordas em uma estrutura urbana, com um profissional conduzindo outro preso ao seu sistema",
    title: "Resgate vertical em cordas",
    category: "Resgate técnico",
    eyebrow: "Simulação",
    summary: "Equipe em cordas durante exercício de resgate vertical, com um profissional conduzindo outro.",
    description:
      "Vários profissionais ficam suspensos em cordas ao mesmo tempo. Um deles conduz outro preso ao seu sistema, manobra que exige coordenação, redundância nos equipamentos e comunicação constante.",
    highlights: [
      "Vários profissionais em corda no mesmo cenário",
      "Condução de uma pessoa presa ao sistema do resgatista",
      "Coordenação e comunicação da equipe",
    ],
    imageWidth: 1200,
    imageHeight: 1600,
    objectPosition: "center 36%",
  },
  {
    src: "/training-a2.jpg",
    alt: "Instrutor Luiz Fernando de uniforme vermelho e capacete de resgate, ao ar livre",
    title: "Instrutor em campo",
    category: "Instrução",
    eyebrow: "Retrato",
    summary: "Luiz Fernando uniformizado e com capacete de resgate durante uma atividade ao ar livre.",
    description:
      "Luiz Fernando de uniforme vermelho e capacete de resgate, em atividade ao ar livre. A presença do instrutor em campo permite orientar a turma e acompanhar a segurança do exercício.",
    highlights: [
      "Uniforme e capacete de resgate",
      "Orientação da turma durante o exercício",
      "Acompanhamento da segurança da atividade",
    ],
    imageWidth: 1168,
    imageHeight: 1140,
    objectPosition: "center 32%",
  },
  {
    src: "/training-12.jpg",
    alt: "Extintores, botijão de GLP e prancha de resgate amarela expostos em um salão, com o instrutor ao fundo",
    title: "Demonstração de equipamentos de emergência",
    category: "Equipamentos",
    eyebrow: "Demonstração",
    summary: "Extintores, botijão de GLP e prancha de resgate expostos em ambiente interno.",
    description:
      "Os equipamentos estão dispostos lado a lado: extintores de diferentes tamanhos, um botijão de GLP e uma prancha de resgate amarela, com o instrutor ao fundo. A montagem serve para apresentar cada item e explicar quando e como usá-lo.",
    highlights: [
      "Extintores de diferentes tamanhos",
      "Prancha de resgate para remoção de vítimas",
      "Apresentação do uso de cada equipamento",
    ],
    imageWidth: 960,
    imageHeight: 1280,
    objectPosition: "center 32%",
  },
]
