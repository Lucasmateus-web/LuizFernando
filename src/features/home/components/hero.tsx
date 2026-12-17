"use client"

import type { CSSProperties } from "react"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { whatsappTrainingUrl } from "@/shared/config/contact"
import { MaskText } from "@/shared/ui/mask-text"
import { splitTitle } from "../data/split-title"
import { trainings } from "../data/trainings"
import { useLanguage } from "../hooks/use-language"
import { HeroMedia } from "./hero-media"

const categories = trainings.map((training) => splitTitle(training.title).category).filter(Boolean)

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
                {t("Segurança que")}
              </span>,
              <em key="b">{t("salva vidas")}.</em>,
            ]}
          />
          <p className="hero-lede" data-intro-item style={{ "--i": 3 } as CSSProperties}>
            {t(
              "Especialista em treinamentos de segurança do trabalho, brigada de incêndio e consultoria técnica para empresas.",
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
