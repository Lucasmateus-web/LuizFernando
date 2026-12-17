"use client"

import Image from "next/image"
import { useState } from "react"
import { ArrowUpRight, Plus } from "lucide-react"
import { whatsappTrainingUrl } from "@/shared/config/contact"
import { MaskText } from "@/shared/ui/mask-text"
import { splitTitle } from "../data/split-title"
import { trainings } from "../data/trainings"
import { useLanguage } from "../hooks/use-language"

const pad = (index: number) => String(index + 1).padStart(2, "0")

export function Trainings() {
  const { t } = useLanguage()
  const [active, setActive] = useState(0)
  // Stage images are mounted on first visit only, so the section never downloads all eight at once.
  const [seen, setSeen] = useState<ReadonlySet<number>>(() => new Set([0]))

  const select = (index: number) => {
    setActive(index)
    setSeen((current) => (current.has(index) ? current : new Set(current).add(index)))
  }

  return (
    <section id="carrossel" className="section" aria-labelledby="trainings-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow" data-reveal>
            <b>01</b> {t("Serviços")}
          </p>
          <MaskText
            className="h2"
            lines={[
              <span key="a" id="trainings-title">
                {t("Treinamentos em")}
              </span>,
              <em key="b">{t("Ação")}</em>,
            ]}
          />
          <p className="lede" data-reveal>
            {t(
              "Cada imagem mostra um tipo de treinamento vivido na prática, com técnica, preparo e rotina real de campo.",
            )}
          </p>
        </div>

        <div className="services">
          <div className="services-stage frame" data-reveal>
            {trainings.map((training, index) =>
              seen.has(index) ? (
                <Image
                  key={training.src}
                  src={training.src}
                  alt={index === active ? t(training.alt) : ""}
                  fill
                  sizes="(min-width: 1024px) 44vw, 100vw"
                  data-active={index === active}
                  style={{ objectPosition: training.objectPosition }}
                />
              ) : null,
            )}
            <p className="services-count" aria-hidden="true">
              <b>{pad(active)}</b> / {pad(trainings.length - 1)}
            </p>
          </div>

          <ol className="services-list">
            {trainings.map((training, index) => {
              const { category, name } = splitTitle(training.title)
              const isActive = index === active
              return (
                <li key={training.title} data-active={isActive} data-reveal>
                  <button
                    type="button"
                    className="service-row"
                    aria-expanded={isActive}
                    aria-controls={`service-panel-${index}`}
                    onClick={() => select(index)}
                    onFocus={() => select(index)}
                  >
                    <span className="service-index">{pad(index)}</span>
                    <span className="service-name">
                      {category && <small>{category}</small>}
                      {name}
                    </span>
                    <Plus className="service-plus" size={20} aria-hidden="true" />
                  </button>
                  <div id={`service-panel-${index}`} className="service-panel" role="region" aria-label={name}>
                    <div className="service-panel-in">
                      {isActive && (
                        <div className="service-photo">
                          <Image
                            src={training.src}
                            alt={t(training.alt)}
                            fill
                            sizes="100vw"
                            style={{ objectPosition: training.objectPosition }}
                          />
                        </div>
                      )}
                      <p>{t(training.subtitle)}</p>
                      <a
                        className="link-arrow"
                        href={whatsappTrainingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t("Solicitar esse treinamento")}
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
