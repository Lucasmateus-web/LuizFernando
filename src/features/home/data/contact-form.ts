import { contact } from "@/shared/config/contact"

export type ContactFields = {
  name: string
  company: string
  phone: string
  email: string
  training: string
  participants: string
  message: string
}

export type ContactErrors = Partial<Record<"name" | "phone" | "email" | "training" | "participants", string>>

export const emptyContact: ContactFields = {
  name: "",
  company: "",
  phone: "",
  email: "",
  training: "",
  participants: "",
  message: "",
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** Returns Portuguese error keys; the form translates them through `t()`. */
export const validateContact = (fields: ContactFields): ContactErrors => {
  const errors: ContactErrors = {}
  if (fields.name.trim().length < 2) errors.name = "Informe seu nome."
  if (fields.phone.replace(/\D/g, "").length < 10) errors.phone = "Informe um telefone com DDD."
  if (fields.email.trim() && !emailPattern.test(fields.email.trim())) {
    errors.email = "Informe um e-mail válido."
  }
  if (!fields.training) errors.training = "Escolha o tipo de treinamento."
  if (fields.participants.trim() && !(Number(fields.participants) >= 1)) {
    errors.participants = "Informe um número de participantes válido."
  }
  return errors
}

export const buildContactMessage = (fields: ContactFields) => {
  const lines = [
    `Olá, Luiz Fernando! Meu nome é ${fields.name.trim()}${fields.company.trim() ? ` (${fields.company.trim()})` : ""}.`,
    `Gostaria de solicitar um orçamento de: ${fields.training}.`,
  ]
  if (fields.participants.trim()) lines.push(`Participantes previstos: ${fields.participants.trim()}.`)
  if (fields.message.trim()) lines.push(`Detalhes: ${fields.message.trim()}`)
  lines.push(`Contato: ${fields.phone.trim()}${fields.email.trim() ? ` · ${fields.email.trim()}` : ""}`)
  return lines.join("\n")
}

export const whatsappUrlFor = (fields: ContactFields) =>
  `https://wa.me/message/RBCBHOUJAPTME1?text=${encodeURIComponent(buildContactMessage(fields))}`

export const mailtoUrlFor = (fields: ContactFields) =>
  `mailto:${contact.email}?subject=${encodeURIComponent(`Orçamento de treinamento — ${fields.training}`)}&body=${encodeURIComponent(buildContactMessage(fields))}`
