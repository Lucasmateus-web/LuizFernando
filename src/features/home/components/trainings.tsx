"use client"

import Image from "next/image"
import { useCallback, useEffect, useRef, useState } from "react"
import type { KeyboardEvent } from "react"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react"
import { whatsappTrainingUrl } from "@/shared/config/contact"
import { MaskText } from "@/shared/ui/mask-text"
import { splitTitle } from "../data/split-title"
import { trainings } from "../data/trainings"
import { useLanguage } from "../hooks/use-language"

const AUTOPLAY_DELAY = 6000

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

/** Runs the scramble on the category tag of the slide that just became active (skipped for reduced motion). */
const scrambleTag = async (tag: HTMLElement | null) => {
  if (!tag || prefersReducedMotion()) return
  const text = tag.dataset.text ?? ""
  const [{ gsap }, { ScrambleTextPlugin }] = await Promise.all([
    import("gsap"),
    import("gsap/ScrambleTextPlugin"),
  ])
  gsap.registerPlugin(ScrambleTextPlugin)
  gsap.to(tag, {
    duration: 0.7,
    scrambleText: { text, chars: "0123456789NR", speed: 0.6 },
    overwrite: true,
  })
}

export function Trainings() {
  const { t } = useLanguage()
  const [autoplay] = useState(() =>
    Autoplay({ delay: AUTOPLAY_DELAY, stopOnInteraction: true, stopOnMouseEnter: true, playOnInit: false }),
  )
  const [viewport, embla] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps", dragFree: false }, [autoplay])
  const progressRef = useRef<HTMLSpanElement>(null)
  const [selected, setSelected] = useState(0)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)
  const [playing, setPlaying] = useState(false)
  const [snapCount, setSnapCount] = useState(trainings.length)

  const syncProgress = useCallback(() => {
    if (!embla || !progressRef.current) return
    progressRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0.04, embla.scrollProgress()))})`
  }, [embla])

  useEffect(() => {
    if (!embla) return
    const onSelect = () => {
      setSelected(embla.selectedScrollSnap())
      setCanPrev(embla.canScrollPrev())
      setCanNext(embla.canScrollNext())
      setSnapCount(embla.scrollSnapList().length)
    }
    onSelect()
    syncProgress()
    embla.on("select", onSelect).on("reInit", onSelect).on("scroll", syncProgress).on("reInit", syncProgress)
    const onPlay = () => setPlaying(true)
    const onStop = () => setPlaying(false)
    embla.on("autoplay:play", onPlay).on("autoplay:stop", onStop)
    return () => {
      embla.off("select", onSelect).off("reInit", onSelect).off("scroll", syncProgress).off("reInit", syncProgress)
      embla.off("autoplay:play", onPlay).off("autoplay:stop", onStop)
    }
  }, [embla, syncProgress])

  // Autoplay runs only while the carousel is on screen, the tab is visible and motion is allowed.
  useEffect(() => {
    if (!embla || prefersReducedMotion()) return
    const root = embla.rootNode()
    let visible = false
    const update = () => {
      if (visible && !document.hidden) autoplay.play()
      else autoplay.stop()
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        update()
      },
      { threshold: 0.5 },
    )
    observer.observe(root)
    document.addEventListener("visibilitychange", update)
    return () => {
      observer.disconnect()
      document.removeEventListener("visibilitychange", update)
      autoplay.stop()
    }
  }, [embla, autoplay])

  const tags = useRef<(HTMLElement | null)[]>([])
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    void scrambleTag(tags.current[selected] ?? null)
  }, [selected])

  const toggleAutoplay = () => {
    if (playing) autoplay.stop()
    else autoplay.play()
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault()
      embla?.scrollNext()
    } else if (event.key === "ArrowLeft") {
      event.preventDefault()
      embla?.scrollPrev()
    }
  }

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
                {t("Treinamentos em")}
              </span>,
              <em key="b">{t("Ação")}</em>,
            ]}
          />
          <p className="lede" data-split>
            {t(
              "Cada imagem mostra um tipo de treinamento vivido na prática, com técnica, preparo e rotina real de campo.",
            )}
          </p>
        </div>
      </div>

      <div className="carousel" role="region" aria-roledescription="carousel" aria-label={t("Treinamentos")}>
        <div
          className="carousel-viewport"
          ref={viewport}
          tabIndex={0}
          onKeyDown={onKeyDown}
          aria-live={playing ? "off" : "polite"}
        >
          <div className="carousel-track">
            {trainings.map((training, index) => {
              const { category, name } = splitTitle(training.title)
              return (
                <div
                  key={training.title}
                  className="slide"
                  data-active={index === selected}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} / ${trainings.length}`}
                >
                  <div className="slide-media">
                    <Image
                      src={training.src}
                      alt={t(training.alt)}
                      fill
                      draggable={false}
                      sizes="(min-width: 1024px) 38vw, (min-width: 640px) 56vw, 82vw"
                      style={{ objectPosition: training.objectPosition }}
                    />
                  </div>
                  <div className="slide-body">
                    {category && (
                      <small
                        className="slide-tag"
                        data-text={category}
                        ref={(node) => {
                          tags.current[index] = node
                        }}
                      >
                        {category}
                      </small>
                    )}
                    <h3>{name}</h3>
                    <p>{t(training.subtitle)}</p>
                    <a
                      className="link-arrow"
                      href={whatsappTrainingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={index === selected ? 0 : -1}
                    >
                      {t("Solicitar esse treinamento")}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="container carousel-controls">
          <div className="carousel-progress" aria-hidden="true">
            <span ref={progressRef} />
          </div>
          <p className="carousel-count" aria-hidden="true">
            {String(selected + 1).padStart(2, "0")} / {String(trainings.length).padStart(2, "0")}
          </p>
          <div className="carousel-dots" role="group" aria-label={t("Escolher treinamento")}>
            {Array.from({ length: snapCount }, (_, index) => (
              <button
                key={index}
                type="button"
                className="carousel-dot"
                aria-label={`${index + 1} / ${snapCount}`}
                aria-current={index === selected}
                onClick={() => embla?.scrollTo(index)}
              />
            ))}
          </div>
          <div className="carousel-buttons">
            <button
              type="button"
              className="carousel-toggle"
              onClick={toggleAutoplay}
              aria-label={playing ? t("Pausar rotação automática") : t("Iniciar rotação automática")}
            >
              {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
            </button>
            <button
              type="button"
              className="carousel-arrow"
              onClick={() => embla?.scrollPrev()}
              disabled={!canPrev}
              aria-label={t("Treinamento anterior")}
            >
              <ArrowLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="carousel-arrow"
              onClick={() => embla?.scrollNext()}
              disabled={!canNext}
              aria-label={t("Próximo treinamento")}
            >
              <ArrowRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
