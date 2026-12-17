"use client"

import { useEffect, useState, type CSSProperties } from "react"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { whatsappTrainingUrl } from "@/shared/config/contact"
import { MaskText } from "@/shared/ui/mask-text"
import { trainings } from "../data/trainings"
import { useLanguage } from "../hooks/use-language"
import { HeroMedia } from "./hero-media"

const categories = trainings.map((training) => training.category)

const phrases = trainings.map((training) => ({ category: training.category, name: training.name }))
const PHRASE_INTERVAL_MS = 3600

function PhraseRotator() {
  const { t } = useLanguage()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % phrases.length),
      PHRASE_INTERVAL_MS,
    )
    return () => window.clearInterval(timer)
  }, [])

  return (
    <p className="hero-phrase" aria-hidden="true">
      {phrases.map((phrase, position) => (
        <span key={phrase.category} data-active={position === index}>
          <b>{phrase.category}</b>
          {t(phrase.name)}
        </span>
      ))}
    </p>
  )
}

export function Hero() {
  const { t } = useLanguage()

  return (
    <section className="hero" data-hero>
      <HeroMedia />
      <div className="container hero-inner">
        <div className="hero-copy" data-hero-copy>
          <p className="hero-roles" data-intro-item style={{ "--i": 0 } as CSSProperties}>
            {t("Bombeiro Civil · Técnico em Enfermagem · Instrutor de Segurança")}
          </p>
          <MaskText
            as="h1"
            intro
            className="hero-title"
            lines={[
              <span key="a">
                <span className="sr-only">CONS.TREIN — </span>
                {t("Treinamento de segurança")}
              </span>,
              <em key="b">{t("feito em campo")}.</em>,
            ]}
          />
          <PhraseRotator />
          <p className="hero-lede" data-intro-item style={{ "--i": 3 } as CSSProperties}>
            {t(
              "Treinamentos de NR-20, NR-23, NR-33 e NR-35, brigada de incêndio, APH e resgate técnico para empresas, com instrutor bombeiro civil e técnico em segurança do trabalho.",
            )}
          </p>
          <div className="hero-actions" data-intro-item style={{ "--i": 4 } as CSSProperties}>
            <a
              className="btn btn-primary"
              href={whatsappTrainingUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("Solicitar Treinamento")}
            </a>
            <a className="link-arrow" href="#projetos">
              {t("Ver Projetos")}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
      <div className="hero-strip" data-intro-item style={{ "--i": 5 } as CSSProperties}>
        <div className="container hero-strip-in">
          <p>Recife — PE</p>
          <ul aria-label={t("Treinamentos")}>
            {categories.map((category) => (
              <li key={category}>{category}</li>
            ))}
          </ul>
          <a className="scroll-cue" href="#carrossel">
            {t("Ver treinamentos")}
            <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
