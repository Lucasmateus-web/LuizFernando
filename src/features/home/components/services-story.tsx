"use client"

import { useEffect, useRef, useState, type CSSProperties } from "react"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { whatsappTrainingUrl } from "@/shared/config/contact"
import { services } from "../data/services"
import { useLanguage } from "../hooks/use-language"
import { ServiceIcon } from "./service-icon"

const pad = (value: number) => String(value).padStart(2, "0")
/** The code already appears as a plate, so drop "NR-23 - " from the heading text. */
const withoutCode = (title: string) => title.replace(/^[A-Z]{2,3}(?:-\d+)?\s+-\s+/, "")

/**
 * Services as a scroll story. On desktop the photo stays pinned (CSS sticky) while the list
 * scrolls natively past it and the photo changes with the step in view. Below 1024px every step
 * is a plain card with its own photo. Nothing here captures the wheel, touch or keys.
 */
export function ServicesStory() {
  const { t } = useLanguage()
  const [active, setActive] = useState(0)
  const steps = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    if (!window.matchMedia("(min-width: 1024px)").matches) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index))
        }
      },
      { rootMargin: "-42% 0px -42% 0px" },
    )
    steps.current.forEach((step) => step && observer.observe(step))
    return () => observer.disconnect()
  }, [])

  const current = services[active]

  return (
    <section id="servicos" className="svc-story" aria-labelledby="servicos-title">
      <header data-scroll-reveal className="svc-head">
        <p className="section-kicker">{t("Serviços")}</p>
        <h2 id="servicos-title" className="section-title">
          {t("Treinamentos em")} <span className="text-gradient-fire">{t("Ação")}</span>
        </h2>
        <p className="section-lead">
          {t("Do fogo controlado ao resgate em altura: aqui o treino é real, feito em campo.")}
        </p>
      </header>

      <div className="svc-layout">
        <ol className="svc-steps">
          {services.map((service, index) => (
            <li
              key={service.code}
              id={service.id}
              ref={(node) => {
                steps.current[index] = node
              }}
              data-index={index}
              data-active={index === active}
              className="svc-step"
            >
              <figure data-scroll-reveal data-reveal="mask" className="svc-step-photo">
                <Image
                  src={service.training.src}
                  alt={t(service.training.alt)}
                  fill
                  sizes="(max-width: 1023px) calc(100vw - 32px), 0px"
                  className="object-cover"
                  style={{ objectPosition: service.training.objectPosition }}
                />
                <span className="svc-step-shade" />
              </figure>

              <div className="svc-step-body">
                <div className="svc-step-top">
                  <span className="svc-step-num">{pad(index + 1)}</span>
                  <b className="nr-plate">{service.code}</b>
                </div>
                <div className="svc-step-title">
                  <ServiceIcon name={service.icon} size={24} className="svc-step-icon" />
                  <h3>{withoutCode(t(service.training.title))}</h3>
                </div>
                <p>{t(service.training.subtitle)}</p>
                <a
                  className="svc-step-link"
                  href={whatsappTrainingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{t("Solicitar Treinamento")}</span>
                  <ArrowUpRight size={18} strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
            </li>
          ))}
        </ol>

        <div className="svc-pin" aria-hidden="true">
          <div className="svc-frame">
            {services.map((service, index) => (
              <div
                key={service.code}
                className="svc-shot"
                data-state={index <= active ? "in" : "out"}
                data-current={index === active}
                style={{ "--z": index } as CSSProperties}
              >
                <Image
                  src={service.training.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 50vw, 0px"
                  className="object-cover"
                  style={{ objectPosition: service.training.objectPosition }}
                />
              </div>
            ))}
            <span className="svc-frame-shade" />
            <div className="svc-frame-meta">
              <b className="nr-plate">{current.code}</b>
              <span className="svc-frame-count">
                {pad(active + 1)} / {pad(services.length)}
              </span>
            </div>
            <span className="svc-frame-bar">
              <i style={{ transform: `scaleX(${(active + 1) / services.length})` }} />
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
