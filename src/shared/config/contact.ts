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

/** WhatsApp link that already names the training the visitor wants to know more about. */
export const whatsappDetailsUrl = (training: string) =>
  `https://wa.me/message/RBCBHOUJAPTME1?text=${encodeURIComponent(
    `Olá, Luiz Fernando! Gostaria de conhecer os detalhes do treinamento ${training}. Poderia me enviar informações sobre conteúdo, carga horária e orçamento, por favor?`,
  )}`
