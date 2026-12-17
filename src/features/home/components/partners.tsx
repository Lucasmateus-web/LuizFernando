"use client"

import { partners } from "../data/partners"
import { useLanguage } from "../hooks/use-language"

export function Partners() {
  const { t } = useLanguage()
  const loop = [...partners, ...partners]

  return (
    <section className="section partners" aria-labelledby="partners-title">
      <h2 id="partners-title" className="partners-title" data-reveal>
        <span>{t("Empresas")}</span>
      </h2>
      <div className="marquee" data-reveal>
        <ul className="marquee-track">
          {loop.map((partner, index) => (
            <li className="partner" key={`${partner.name}-${index}`} aria-hidden={index >= partners.length ? true : undefined}>
              {/* Mixed SVG/raster logos keep their intrinsic proportions. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={partner.logo} alt={index < partners.length ? partner.name : ""} loading="lazy" decoding="async" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
