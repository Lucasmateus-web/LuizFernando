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
            <div className="portrait-frame" data-clip data-parallax-frame>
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
              {t("Sobre")}
            </p>
            <MaskText
              className="h2"
              lines={[<span key="a">{t("Bombeiro civil e")}</span>, <span key="b">{t("instrutor de segurança")}</span>]}
            />
            <p data-reveal>
              {t(
                "Sou bombeiro civil, técnico em segurança do trabalho e técnico em enfermagem. Ministro treinamentos de segurança, brigada de incêndio, primeiros socorros e resgate técnico para empresas.",
              )}
            </p>
            <p data-reveal>
              {t(
                "Também presto consultoria técnica e acompanho brigadas. Os treinamentos seguem as normas regulamentadoras aplicáveis a cada atividade.",
              )}
            </p>
            <h3 className="cert-title" data-reveal>
              {t("Formação e qualificações")}
            </h3>
            <ul className="cert-list">
              {certifications.map((certification) => (
                <li key={certification} data-reveal>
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
