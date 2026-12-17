"use client"

import Image from "next/image"
import { useCallback, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { MaskText } from "@/shared/ui/mask-text"
import { trainings } from "../data/trainings"
import { useLanguage } from "../hooks/use-language"
import type { Training } from "../types"
import { TrainingDialog } from "./training-dialog"

export function Trainings() {
  const { t, locale } = useLanguage()
  const [selected, setSelected] = useState<Training | null>(null)
  const close = useCallback(() => setSelected(null), [])

  return (
    <section id="carrossel" className="section" aria-labelledby="trainings-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow" data-reveal>
            {t("Serviços")}
          </p>
          <MaskText
            className="h2"
            lines={[
              <span key="a" id="trainings-title">
                {t("Treinamentos com")}
              </span>,
              <span key="b">{t("prática de campo")}</span>,
            ]}
          />
          <p key={locale} className="lede" data-split>
            {t("Escolha um treinamento para ver o objetivo, o conteúdo trabalhado e o contexto de aplicação.")}
          </p>
        </div>

        <ul className="training-grid">
          {trainings.map((training) => (
            <li key={training.title} data-reveal>
              <button
                type="button"
                className="training-card"
                aria-haspopup="dialog"
                onClick={() => setSelected(training)}
              >
                <span className="training-card-media">
                  <Image
                    src={training.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 24vw, (min-width: 640px) 46vw, 92vw"
                    style={{ objectPosition: training.objectPosition }}
                  />
                </span>
                <span className="training-card-body">
                  <small>{training.category}</small>
                  <strong>{t(training.name)}</strong>
                  <span>{t(training.summary)}</span>
                  <span className="training-card-more">
                    {t("Ver detalhes")}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {selected && <TrainingDialog training={selected} onClose={close} />}
    </section>
  )
}
