"use client"

import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { whatsappDetailsUrl } from "@/shared/config/contact"
import { services } from "../data/services"
import { useLanguage } from "../hooks/use-language"
import { ServiceIcon } from "./service-icon"

/** The code already shows as a plate, so drop "NR-23 - " from the heading text. */
const withoutCode = (title: string) => title.replace(/^[A-Z]{2,3}(?:-\d+)?\s+-\s+/, "")

/**
 * Training lines as plain cards: real photo, name, category, short description and one action.
 * Static grid (no carousel); the images load lazily below the fold.
 */
export function TrainingCards() {
  const { t } = useLanguage()

  return (
    <section id="servicos" className="tcards" aria-labelledby="servicos-title">
      <header data-scroll-reveal className="tcards-head">
        <p className="section-kicker">{t("Serviços")}</p>
        <h2 id="servicos-title" className="section-title">
          {t("Treinamentos em")} <span className="text-gradient-fire">{t("Ação")}</span>
        </h2>
        <p className="section-lead">
          {t("Do fogo controlado ao resgate em altura: aqui o treino é real, feito em campo.")}
        </p>
      </header>

      <ul className="tcards-grid">
        {services.map((service, index) => (
          <li
            key={service.code}
            id={service.id}
            data-scroll-reveal
            data-reveal="rise-sm"
            data-reveal-delay={(index % 4) * 70}
            className="tcard"
          >
            <div className="tcard-photo">
              <Image
                src={service.training.src}
                alt={t(service.training.alt)}
                fill
                sizes="(min-width: 1100px) 272px, (min-width: 640px) 46vw, calc(100vw - 32px)"
                className="tcard-image"
                style={{ objectPosition: service.training.objectPosition }}
              />
              <b className="nr-plate tcard-code">{service.code}</b>
            </div>
            <div className="tcard-body">
              <p className="tcard-category">
                <ServiceIcon name={service.icon} size={18} />
                <span>{t(service.category)}</span>
              </p>
              <h3>{withoutCode(t(service.training.title))}</h3>
              <p className="tcard-text">{t(service.training.subtitle)}</p>
              <a
                className="tcard-link"
                href={whatsappDetailsUrl(`${service.code} (${service.name})`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{t("Conhecer detalhes")}</span>
                <ArrowUpRight size={18} aria-hidden="true" />
                <span className="sr-only"> — {service.code}</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
