"use client"

import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { useMemo } from "react"
import { MaskText } from "@/shared/ui/mask-text"
import { partners } from "../data/partners"
import { useLanguage } from "../hooks/use-language"

const AUTOPLAY_DELAY_MS = 3200

export function Partners() {
  const { t } = useLanguage()
  const autoplay = useMemo(
    () =>
      Autoplay({
        delay: AUTOPLAY_DELAY_MS,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
        playOnInit:
          typeof window === "undefined" ||
          !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      }),
    [],
  )
  const [viewport, embla] = useEmblaCarousel({ loop: true, align: "start", dragFree: false }, [autoplay])

  return (
    <section className="section partners" aria-labelledby="partners-title">
      <div className="container">
        <div className="partners-head">
          <div className="section-head">
            <p className="eyebrow" data-reveal>
              {t("Empresas")}
            </p>
            <MaskText
              className="h2"
              lines={[
                <span key="a" id="partners-title">
                  {t("Empresas e parceiros")}
                </span>,
                <span key="b">{t("para as quais já prestamos serviços")}</span>,
              ]}
            />
          </div>
          <div className="partners-nav">
            <button
              type="button"
              className="carousel-arrow"
              onClick={() => embla?.scrollPrev()}
              aria-label={t("Anterior")}
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="carousel-arrow"
              onClick={() => embla?.scrollNext()}
              aria-label={t("Próximo")}
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="partners-viewport" ref={viewport} role="region" aria-label={t("Empresas")}>
          <ul className="partners-track">
            {partners.map((partner) => (
              <li className="partner" key={partner.name}>
                {/* Mixed SVG/raster logos keep their intrinsic proportions and original colours. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={partner.logo} alt={partner.name} loading="lazy" decoding="async" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
