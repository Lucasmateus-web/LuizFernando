"use client"

import Image from "next/image"
import { MaskText } from "@/shared/ui/mask-text"
import { certifications } from "../data/profile"
import { useLanguage } from "../hooks/use-language"

export function About() {
  const { t } = useLanguage()

  return (
    <>
      <section id="sobre" className="section about">
        <div className="container about-grid">
          <figure className="portrait">
            <div className="portrait-frame frame" data-clip data-parallax-frame>
              <Image
                src="/luiz-bombeiro.png"
                alt={t("Luiz Fernando - Bombeiro Civil")}
                fill
                data-parallax="4"
                sizes="(min-width: 960px) 40vw, 100vw"
              />
            </div>
            <figcaption className="portrait-caption">
              <strong>Luiz Fernando</strong>
              <span>{t("Bombeiro Civil · Instrutor")}</span>
            </figcaption>
          </figure>

          <div className="about-copy">
            <p className="eyebrow" data-reveal>
              <b>02</b> {t("Sobre")}
            </p>
            <MaskText
              className="h2"
              lines={[<span key="a">{t("Sobre")}</span>, <em key="b">{t("Minha Carreira")}</em>]}
            />
            <p data-reveal>
              {t(
                "Com anos de experiência em segurança do trabalho e emergências, dedico minha carreira a formar profissionais capacitados e preparados para situações de risco. Minha missão é garantir que cada equipe tenha o conhecimento necessário para salvar vidas.",
              )}
            </p>
            <p data-reveal>
              {t(
                "Atuo em treinamentos corporativos, consultoria técnica e supervisão de brigadas, sempre com foco na excelência e no cumprimento das normas regulamentadoras vigentes.",
              )}
            </p>
            <h3 className="cert-title" data-reveal>
              {t("Certificações e Especializações")}
            </h3>
            <ul className="cert-list">
              {certifications.map((certification, index) => (
                <li key={certification} data-reveal>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {t(certification)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
