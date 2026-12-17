"use client"

import Image from "next/image"
import { useCallback, useEffect, useRef, useState } from "react"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, X } from "lucide-react"
import { whatsappRequestUrl } from "@/shared/config/contact"
import { useOverlayEffects } from "@/shared/hooks/use-overlay-effects"
import { useLanguage } from "../hooks/use-language"
import type { Photo, Training } from "../types"

type TrainingDialogProps = { training: Training; onClose: () => void }


const PHOTO_DELAY = 4500

/** Automatic photo carousel: pauses on hover, focus, touch and with the button; never starts under reduced motion. */
function PhotoCarousel({ photos }: { photos: readonly Photo[] }) {
  const { t } = useLanguage()
  const [autoplay] = useState(() =>
    Autoplay({ delay: PHOTO_DELAY, stopOnInteraction: true, stopOnMouseEnter: true, playOnInit: false }),
  )
  const [viewport, embla] = useEmblaCarousel({ loop: true }, [autoplay])
  const [selected, setSelected] = useState(0)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!embla) return
    const onSelect = () => setSelected(embla.selectedScrollSnap())
    const onPlay = () => setPlaying(true)
    const onStop = () => setPlaying(false)
    embla.on("select", onSelect).on("autoplay:play", onPlay).on("autoplay:stop", onStop)
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) autoplay.play()
    return () => {
      embla.off("select", onSelect).off("autoplay:play", onPlay).off("autoplay:stop", onStop)
      autoplay.stop()
    }
  }, [embla, autoplay])

  return (
    <div
      className="photo-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label={t("Fotos do treinamento")}
    >
      <div className="photo-viewport" ref={viewport}>
        <div className="photo-track">
          {photos.map((photo, index) => (
            <div
              key={photo.src}
              className="photo-slide"
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} / ${photos.length}`}
            >
              <Image
                src={photo.src}
                alt={t(photo.alt)}
                fill
                draggable={false}
                sizes="(max-width: 899px) 100vw, 50vw"
                priority={index === 0}
                style={{ objectPosition: photo.objectPosition }}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="photo-controls">
        <div className="photo-dots" role="group" aria-label={t("Fotos do treinamento")}>
          {photos.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              className="carousel-dot"
              aria-label={`${index + 1} / ${photos.length}`}
              aria-current={index === selected}
              onClick={() => embla?.scrollTo(index)}
            />
          ))}
        </div>
        <button
          type="button"
          className="photo-toggle"
          onClick={() => (playing ? autoplay.stop() : autoplay.play())}
          aria-label={playing ? t("Pausar rotação automática") : t("Iniciar rotação automática")}
        >
          {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
        </button>
      </div>
    </div>
  )
}

/** Card that opens over the page: a short carousel with the objective, the content and the practical context. */
export function TrainingDialog({ training, onClose }: TrainingDialogProps) {
  const { t } = useLanguage()
  const dialogRef = useRef<HTMLDivElement>(null)
  const [viewport, embla] = useEmblaCarousel({ align: "start" })
  const [selected, setSelected] = useState(0)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)
  useOverlayEffects(true, onClose)

  const sync = useCallback(() => {
    if (!embla) return
    setSelected(embla.selectedScrollSnap())
    setCanPrev(embla.canScrollPrev())
    setCanNext(embla.canScrollNext())
  }, [embla])

  useEffect(() => {
    if (!embla) return
    embla.on("select", sync).on("reInit", sync)
    return () => {
      embla.off("select", sync).off("reInit", sync)
    }
  }, [embla, sync])

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    const dialog = dialogRef.current
    dialog?.querySelector<HTMLButtonElement>("button")?.focus({ preventScroll: true })
    const trap = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || !dialog) return
      const items = dialog.querySelectorAll<HTMLElement>(
        'button:not(:disabled), a[href], [tabindex="0"]',
      )
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first?.focus()
      }
    }
    dialog?.addEventListener("keydown", trap)
    return () => {
      dialog?.removeEventListener("keydown", trap)
      previous?.focus({ preventScroll: true })
    }
  }, [])

  const steps = [
    {
      label: t("Objetivo"),
      body: <p>{t(training.objective)}</p>,
    },
    {
      label: t("O que é trabalhado"),
      body: (
        <ul>
          {training.topics.map((topic) => (
            <li key={topic}>{t(topic)}</li>
          ))}
        </ul>
      ),
    },
    {
      label: t("Contexto prático"),
      body: <p>{t(training.context)}</p>,
    },
  ]

  return (
    <div className="project-overlay" data-lenis-prevent onClick={onClose}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="training-dialog-title"
        className="project-detail training-detail"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="project-detail-header">
          <span>{training.category}</span>
          <button
            type="button"
            className="project-detail-close"
            onClick={onClose}
            aria-label={t("Fechar modal")}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>
        <div className="project-detail-layout">
          <PhotoCarousel photos={[{ src: training.src, alt: training.alt, objectPosition: training.objectPosition }, ...training.gallery]} />
          <div className="project-detail-copy">
            <h3 id="training-dialog-title">{t(training.name)}</h3>
            <p className="project-detail-description">{t(training.summary)}</p>

            <div
              className="mini-carousel"
              role="region"
              aria-roledescription="carousel"
              aria-label={t("Detalhes do treinamento")}
            >
              <div
                className="mini-viewport"
                ref={viewport}
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === "ArrowRight") embla?.scrollNext()
                  else if (event.key === "ArrowLeft") embla?.scrollPrev()
                }}
              >
                <div className="mini-track">
                  {steps.map((step, index) => (
                    <div
                      key={step.label}
                      className="mini-slide"
                      role="group"
                      aria-roledescription="slide"
                      aria-label={`${index + 1} / ${steps.length}: ${step.label}`}
                    >
                      <h4>{step.label}</h4>
                      {step.body}
                    </div>
                  ))}
                </div>
              </div>
              <div className="mini-controls">
                <div className="carousel-dots" role="group" aria-label={t("Detalhes do treinamento")}>
                  {steps.map((step, index) => (
                    <button
                      key={step.label}
                      type="button"
                      className="carousel-dot"
                      aria-label={`${index + 1} / ${steps.length}: ${step.label}`}
                      aria-current={index === selected}
                      onClick={() => embla?.scrollTo(index)}
                    />
                  ))}
                </div>
                <div className="carousel-buttons">
                  <button
                    type="button"
                    className="carousel-arrow"
                    onClick={() => embla?.scrollPrev()}
                    disabled={!canPrev}
                    aria-label={t("Anterior")}
                  >
                    <ArrowLeft size={18} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="carousel-arrow"
                    onClick={() => embla?.scrollNext()}
                    disabled={!canNext}
                    aria-label={t("Próximo")}
                  >
                    <ArrowRight size={18} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <a
              href={whatsappRequestUrl(training.title)}
              target="_blank"
              rel="noopener noreferrer"
              className="project-detail-cta"
            >
              <span>{t("Solicitar esse treinamento")}</span>
              <ArrowUpRight size={20} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
