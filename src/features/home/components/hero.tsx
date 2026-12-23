"use client"

import type { CSSProperties } from "react"
import Image from "next/image"
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Linkedin,
  MessageCircle,
  Pause,
  Play,
} from "lucide-react"
import { cn } from "@/shared/lib/utils"
import { contact, whatsappTrainingUrl } from "@/shared/config/contact"
import { heroSlides, heroTopics, HERO_INTERVAL_MS } from "../data/hero"
import { useHero } from "../hooks/use-hero"
import { useLanguage } from "../hooks/use-language"

const rise = (delay: number) => ({ "--rise": `${delay}ms` }) as CSSProperties

export function Hero() {
  const { t } = useLanguage()
  const [sectionRef, hero] = useHero(heroSlides.length)
  const { active } = hero
  const total = heroSlides.length

  return (
    <section
      ref={sectionRef}
      className="hero"
      aria-roledescription="carousel"
      aria-label={t("Fotografias de treinamentos reais")}
      data-playing={hero.running}
      onPointerEnter={(event) => event.pointerType === "mouse" && hero.hold()}
      onPointerLeave={(event) => event.pointerType === "mouse" && hero.release()}
      onFocusCapture={hero.hold}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) hero.release()
      }}
    >
      <div className="hero-stage">
        <div className="hero-slides" aria-live={hero.running ? "off" : "polite"}>
          {heroSlides.map((slide, index) =>
            hero.mounted.has(index) ? (
              <div
                key={slide.src}
                className={cn("hero-slide", index === active && "is-active")}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} / ${total}`}
                aria-hidden={index !== active}
              >
                <Image
                  src={slide.src}
                  alt={index === active ? t(slide.alt) : ""}
                  fill
                  sizes="100vw"
                  quality={85}
                  priority={index === 0}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  className="hero-photo"
                  style={{ objectPosition: slide.position }}
                />
              </div>
            ) : null,
          )}
        </div>
        <div className="hero-matte" aria-hidden="true" />
        <div className="hero-shade" aria-hidden="true" />

        <div className="hero-bar">
          <p className="hero-caption" aria-hidden="true">
            {t(heroSlides[active].label)}
          </p>
          <div className="hero-controls">
            <button
              type="button"
              className="hero-control"
              onClick={hero.previous}
              aria-label={t("Fotografia anterior")}
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <div className="hero-dots">
              {heroSlides.map((slide, index) => (
                <button
                  key={slide.src}
                  type="button"
                  className="hero-dot"
                  aria-label={`${t("Fotografia")} ${index + 1}: ${t(slide.label)}`}
                  aria-current={index === active ? "true" : undefined}
                  onClick={() => hero.goTo(index)}
                >
                  <span
                    className="hero-dot-bar"
                    style={{ "--hero-interval": `${HERO_INTERVAL_MS}ms` } as CSSProperties}
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              className="hero-control"
              onClick={hero.next}
              aria-label={t("Próxima fotografia")}
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="hero-control hero-control-pause"
              onClick={hero.togglePause}
              aria-pressed={hero.userPaused}
              aria-label={t(hero.userPaused ? "Reproduzir fotografias" : "Pausar fotografias")}
            >
              {hero.userPaused ? (
                <Play size={18} fill="currentColor" aria-hidden="true" />
              ) : (
                <Pause size={18} fill="currentColor" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="hero-copy">
        <Image
          src="/logo.svg"
          alt="CONS.TREIN"
          width={1204}
          height={212}
          className="hero-brand hero-rise"
          style={rise(0)}
        />
        <h1 id="hero-title" className="hero-title hero-rise" style={rise(60)}>
          {t("Quem treina na prática responde na emergência.")}
        </h1>
        <p className="hero-lead hero-rise" style={rise(130)}>
          {t(
            "Bombeiro civil, técnico em enfermagem e instrutor de segurança. Treinamentos NR, brigada de incêndio e resgate para empresas.",
          )}
        </p>

        <div className="hero-actions hero-rise" style={rise(200)}>
          <a
            className="btn btn-primary btn-lg"
            href={whatsappTrainingUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{t("Solicitar Treinamento")}</span>
            <ArrowRight aria-hidden="true" />
          </a>
          <a className="btn btn-secondary btn-lg" href="#projetos">
            <span>{t("Ver Projetos")}</span>
          </a>
        </div>

        <div className="hero-foot hero-rise" style={rise(270)}>
          <nav className="hero-topics" aria-label={t("Treinamentos")}>
            <span className="hero-topics-title">{t("Treinamentos")}</span>
            <ul>
              {heroTopics.map((topic) => (
                <li key={topic}>
                  <a href="#servicos">{t(topic)}</a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="hero-social" aria-label={t("Redes sociais")}>
            <li>
              <a
                href={whatsappTrainingUrl}
                aria-label="WhatsApp"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={contact.instagram}
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={contact.linkedin}
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="hero-tape" aria-hidden="true" />
    </section>
  )
}
