"use client"

import { useState, type FormEvent } from "react"
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react"
import { contact } from "@/shared/config/contact"
import { MaskText } from "@/shared/ui/mask-text"
import {
  emptyContact,
  mailtoUrlFor,
  validateContact,
  whatsappUrlFor,
  type ContactErrors,
  type ContactFields,
} from "../data/contact-form"
import { trainings } from "../data/trainings"
import { useLanguage } from "../hooks/use-language"

type Channel = "whatsapp" | "email"
const OTHER_TOPIC = "Consultoria técnica ou outro assunto"

export function Contact() {
  const { t, locale } = useLanguage()
  const [fields, setFields] = useState<ContactFields>(emptyContact)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<Channel | null>(null)

  const update = (key: keyof ContactFields, value: string) => {
    setFields((current) => ({ ...current, [key]: value }))
    if (key in errors) setErrors((current) => ({ ...current, [key]: undefined }))
  }

  const send = (channel: Channel) => {
    const found = validateContact(fields)
    setErrors(found)
    setStatus(null)
    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus()
      return
    }
    if (channel === "whatsapp") window.open(whatsappUrlFor(fields), "_blank", "noopener,noreferrer")
    else window.location.href = mailtoUrlFor(fields)
    setStatus(channel)
  }

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    send("whatsapp")
  }

  const field = (key: keyof ContactErrors) => ({
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `contact-${key}-error` : undefined,
  })
  const fieldError = (key: keyof ContactErrors) =>
    errors[key] ? (
      <small id={`contact-${key}-error`} className="field-error">
        {t(errors[key])}
      </small>
    ) : null

  return (
    <section id="contato" className="section contact" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div className="contact-intro">
          <p className="eyebrow" data-reveal>
            {t("Contato")}
          </p>
          <MaskText
            className="h2"
            lines={[
              <span key="a" id="contact-title">
                {t("Solicite um treinamento")}
              </span>,
              <span key="b">{t("para a sua equipe")}</span>,
            ]}
          />
          <p key={locale} className="lede" data-split>
            {t(
              "Informe o tipo de treinamento e o número de participantes. A resposta traz orientações sobre conteúdo, prazos e orçamento.",
            )}
          </p>
          <ul className="contact-list" data-reveal>
            <li>
              <Phone size={18} aria-hidden="true" />
              <a href={`tel:+55${contact.phone.replace(/\D/g, "")}`}>{contact.phone}</a>
            </li>
            <li>
              <Mail size={18} aria-hidden="true" />
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li>
              <MapPin size={18} aria-hidden="true" />
              <span>{t("Recife, Pernambuco — Brasil")}</span>
            </li>
          </ul>
        </div>

        <form className="contact-form" onSubmit={onSubmit} noValidate data-reveal>
          <div className="field">
            <label htmlFor="contact-name">{t("Nome")}</label>
            <input
              id="contact-name"
              name="name"
              autoComplete="name"
              value={fields.name}
              onChange={(event) => update("name", event.target.value)}
              required
              {...field("name")}
            />
            {fieldError("name")}
          </div>
          <div className="field">
            <label htmlFor="contact-company">{t("Empresa")}</label>
            <input
              id="contact-company"
              name="company"
              autoComplete="organization"
              value={fields.company}
              onChange={(event) => update("company", event.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="contact-phone">{t("Telefone / WhatsApp")}</label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="(81) 90000-0000"
              value={fields.phone}
              onChange={(event) => update("phone", event.target.value)}
              required
              {...field("phone")}
            />
            {fieldError("phone")}
          </div>
          <div className="field">
            <label htmlFor="contact-email">{t("E-mail")}</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              value={fields.email}
              onChange={(event) => update("email", event.target.value)}
              {...field("email")}
            />
            {fieldError("email")}
          </div>
          <div className="field field-wide">
            <label htmlFor="contact-training">{t("Tipo de treinamento")}</label>
            <select
              id="contact-training"
              name="training"
              value={fields.training}
              onChange={(event) => update("training", event.target.value)}
              required
              {...field("training")}
            >
              <option value="">{t("Selecione")}</option>
              {trainings.map((training) => (
                <option key={training.title} value={training.title}>
                  {`${training.category} - ${t(training.name)}`}
                </option>
              ))}
              <option value={OTHER_TOPIC}>{t(OTHER_TOPIC)}</option>
            </select>
            {fieldError("training")}
          </div>
          <div className="field field-wide">
            <label htmlFor="contact-participants">{t("Número de participantes")}</label>
            <input
              id="contact-participants"
              name="participants"
              type="number"
              min={1}
              inputMode="numeric"
              value={fields.participants}
              onChange={(event) => update("participants", event.target.value)}
              {...field("participants")}
            />
            {fieldError("participants")}
          </div>
          <div className="field field-wide">
            <label htmlFor="contact-message">{t("Mensagem")}</label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              value={fields.message}
              onChange={(event) => update("message", event.target.value)}
            />
          </div>

          <div className="form-actions field-wide">
            <button type="submit" className="btn btn-primary">
              {t("Enviar pelo WhatsApp")}
              <ArrowUpRight size={18} aria-hidden="true" />
            </button>
            <button type="button" className="btn btn-line" onClick={() => send("email")}>
              {t("Enviar por e-mail")}
            </button>
          </div>
          <p className="form-note field-wide" role="status">
            {status === "whatsapp" &&
              t("Abrimos o WhatsApp com a sua mensagem pronta. É só confirmar o envio por lá.")}
            {status === "email" && t("Abrimos o seu aplicativo de e-mail com a mensagem pronta.")}
            {!status && t("O formulário não guarda dados: ele monta a mensagem e abre o canal que você escolher.")}
          </p>
        </form>
      </div>
    </section>
  )
}
