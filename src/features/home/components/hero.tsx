"use client"

import { Instagram, Linkedin, MessageCircle, Pause, Play } from "lucide-react"
import { Button } from "@/shared/ui/button"
import { cn } from "@/shared/lib/utils"
import { contact, whatsappTrainingUrl } from "@/shared/config/contact"
import { heroTopics, reels } from "../data/hero"
import { useHero } from "../hooks/use-hero"
import { useLanguage } from "../hooks/use-language"

export function Hero() {
  const { t } = useLanguage()
  const {
    sectionRef,
    videoRefs,
    active,
    clips,
    isPaused,
    isAllowed,
    togglePause,
    handleEnded,
    scrollToSection,
  } = useHero()
  const currentClip = reels[clips[active]]

  return (
    <section ref={sectionRef} className="original-hero hero" aria-labelledby="hero-title">
      <figure className="hero-reel" aria-label={t(currentClip.caption)}>
        {[0, 1].map((player) => {
          const reel = reels[clips[player]]
          return (
            <video
              key={player}
              ref={videoRefs[player]}
              className={cn("hero-video", active === player && "is-active")}
              muted
              playsInline
              preload={active === player ? "auto" : "metadata"}
              poster={reel.poster}
              src={reel.src}
              aria-hidden="true"
              tabIndex={-1}
              onEnded={() => handleEnded(player as 0 | 1)}
            />
          )
        })}
        <div className="hero-reel-shade" aria-hidden="true" />
        <figcaption className="hero-reel-caption">
          <span className="hero-reel-label">{t("Em campo")}</span>
          <span className="hero-reel-title" aria-live="off">
            {t(currentClip.caption)}
          </span>
          <span className="hero-reel-ticks" aria-hidden="true">
            {reels.map((reel, tick) => (
              <span key={reel.src} className={cn(tick === clips[active] && "is-current")} />
            ))}
          </span>
        </figcaption>
        <button
          type="button"
          className="hero-reel-toggle"
          onClick={togglePause}
          aria-label={t(isPaused || !isAllowed ? "Reproduzir vídeo" : "Pausar vídeo")}
          aria-pressed={isPaused}
        >
          {isPaused || !isAllowed ? (
            <Play size={16} fill="currentColor" aria-hidden="true" />
          ) : (
            <Pause size={16} fill="currentColor" aria-hidden="true" />
          )}
        </button>
      </figure>

      <div className="hero-copy">
        <h1
          id="hero-title"
          className="hero-title hero-rise"
          style={{ "--rise": "0ms" } as React.CSSProperties}
        >
          {t("Quem treina na prática responde na emergência.")}
        </h1>
        <p className="hero-lead hero-rise" style={{ "--rise": "90ms" } as React.CSSProperties}>
          {t(
            "Bombeiro civil, técnico em enfermagem e instrutor de segurança. Treinamentos NR, brigada de incêndio e resgate para empresas.",
          )}
        </p>

        <div
          className="hero-actions hero-rise"
          style={{ "--rise": "180ms" } as React.CSSProperties}
        >
          <Button
            size="lg"
            className="glass-action glass-action-brand hero-cta hero-cta-primary cursor-pointer"
            asChild
          >
            <a href={whatsappTrainingUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle strokeWidth={1.75} aria-hidden="true" />
              <span>{t("Solicitar Treinamento")}</span>
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="glass-action hero-cta hero-cta-secondary cursor-pointer"
            onClick={() => scrollToSection("projetos")}
          >
            <span>{t("Ver Projetos")}</span>
          </Button>
        </div>

        <div className="hero-foot hero-rise" style={{ "--rise": "270ms" } as React.CSSProperties}>
          <nav className="hero-topics" aria-label={t("Treinamentos")}>
            <span className="hero-topics-title">{t("Treinamentos")}</span>
            <ul>
              {heroTopics.map((topic) => (
                <li key={topic}>
                  <a href="#projetos">{t(topic)}</a>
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
                <MessageCircle strokeWidth={1.75} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={contact.instagram}
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram strokeWidth={1.75} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={contact.linkedin}
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin strokeWidth={1.75} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <a href="#servicos" className="hero-cue">
        <span className="hero-cue-mouse" aria-hidden="true" />
        <span>{t("Role para explorar")}</span>
      </a>

      <div className="hero-tape" aria-hidden="true" />
    </section>
  )
}
