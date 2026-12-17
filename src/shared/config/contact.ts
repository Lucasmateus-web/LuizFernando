const whatsappTrainingMessage =
  "Olá, Luiz Fernando! Gostaria de solicitar informações sobre treinamentos para minha empresa. Poderia me enviar detalhes sobre as opções disponíveis, prazos e orçamento, por favor?"

export const whatsappTrainingUrl = `https://wa.me/message/RBCBHOUJAPTME1?text=${encodeURIComponent(whatsappTrainingMessage)}`

export const contact = {
  instagram: "https://www.instagram.com/cons.trein?igsh=YmdiNzYzY3Nub3Zj",
  linkedin:
    "https://www.linkedin.com/in/luiz-fernando-b2647a160?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  phone: "(81) 99732-6825",
  email: "fernandoconstrein@gmail.com",
} as const

/** WhatsApp link that names the training the visitor was reading about. */
export const whatsappRequestUrl = (training: string) =>
  `https://wa.me/message/RBCBHOUJAPTME1?text=${encodeURIComponent(
    `Olá, Luiz Fernando! Gostaria de solicitar o treinamento ${training} para minha empresa. Poderia me enviar detalhes, prazos e orçamento, por favor?`,
  )}`
