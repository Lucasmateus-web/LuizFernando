"use client"

import { MaskText } from "@/shared/ui/mask-text"
import { partners } from "../data/partners"
import { useLanguage } from "../hooks/use-language"

export function Partners() {
  const { t } = useLanguage()

  return (
    <section className="section partners" aria-labelledby="partners-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow" data-reveal>
            <b>04</b> {t("Empresas")}
          </p>
          <MaskText
            className="h2"
            lines={[
              <span key="a" id="partners-title">
                {t("Parceiros e")} <em>{t("Empresas")}</em>
              </span>,
              <span key="b">{t("onde já prestamos serviços")}</span>,
            ]}
          />
        </div>
        <ul className="partners-grid">
          {partners.map((partner) => (
            <li className="partner" key={partner.name} data-reveal>
              {/* Mixed SVG/raster logos keep their intrinsic proportions. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={partner.logo} alt={partner.name} loading="lazy" decoding="async" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
