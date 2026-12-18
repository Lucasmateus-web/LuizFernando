"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Play } from "lucide-react"
import { cn } from "@/shared/lib/utils"
import { useLanguage } from "../hooks/use-language"
import type { GalleryItem } from "../types"

type ProjectGalleryProps = {
  items: readonly GalleryItem[]
  title: string
  coverAlt: string
}

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

/**
 * Swipeable photo gallery. The track is a native scroll-snap container, so touch, trackpad and
 * keyboard scrolling keep the platform's own physics. Only the slides next to the visible one
 * mount their media, which keeps the first open fast.
 */
export function ProjectGallery({ items, title, coverAlt }: ProjectGalleryProps) {
  const { t } = useLanguage()
  const trackRef = useRef<HTMLDivElement>(null)
  const thumbsRef = useRef<HTMLDivElement>(null)
  const indexRef = useRef(0)
  const [index, setIndex] = useState(0)
  const total = items.length

  const goTo = useCallback(
    (next: number) => {
      const track = trackRef.current
      if (!track) return
      const target = Math.min(Math.max(next, 0), total - 1)
      track.scrollTo({
        left: target * track.clientWidth,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      })
    },
    [total],
  )

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let frame = 0
    const sync = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const next = Math.round(track.scrollLeft / Math.max(track.clientWidth, 1))
        if (next !== indexRef.current) {
          indexRef.current = next
          setIndex(next)
        }
      })
    }
    track.addEventListener("scroll", sync, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      track.removeEventListener("scroll", sync)
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") goTo(indexRef.current + 1)
      else if (event.key === "ArrowLeft") goTo(indexRef.current - 1)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [goTo])

  useEffect(() => {
    trackRef.current?.querySelectorAll("video").forEach((video) => video.pause())
    const strip = thumbsRef.current
    const active = strip?.children[index] as HTMLElement | undefined
    if (!strip || !active) return
    strip.scrollTo({
      left: active.offsetLeft - (strip.clientWidth - active.clientWidth) / 2,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    })
  }, [index])

  const slideLabel = (item: GalleryItem, position: number) =>
    `${t(item.type === "video" ? "Vídeo" : "Foto")} ${position + 1}/${total}`

  return (
    <div
      className="project-gallery"
      role="region"
      aria-roledescription="carousel"
      aria-label={t("Galeria de fotos do treinamento")}
    >
      <div className="gallery-stage">
        <div ref={trackRef} className="gallery-track">
          {items.map((item, position) => {
            const isNear = Math.abs(position - index) <= 1
            const label = slideLabel(item, position)
            return (
              <div
                key={item.src}
                className="gallery-slide"
                role="group"
                aria-roledescription="slide"
                aria-label={label}
                inert={position !== index}
              >
                {isNear && item.type === "image" && (
                  <>
                    <Image
                      src={item.src}
                      alt=""
                      fill
                      sizes="64px"
                      className="gallery-backdrop"
                      aria-hidden="true"
                    />
                    <Image
                      src={item.src}
                      alt={position === 0 ? coverAlt : `${title} — ${label}`}
                      fill
                      sizes="(max-width: 899px) 100vw, 680px"
                      priority={position === 0}
                      className="gallery-photo"
                    />
                  </>
                )}
                {item.type === "video" && (
                  <video
                    className="gallery-video"
                    controls
                    playsInline
                    preload={isNear ? "metadata" : "none"}
                    poster={item.poster}
                    src={item.src}
                    aria-label={`${title} — ${label}`}
                  />
                )}
              </div>
            )
          })}
        </div>

        {total > 1 && (
          <>
            <button
              type="button"
              className="gallery-arrow gallery-arrow-prev"
              onClick={() => goTo(index - 1)}
              disabled={index === 0}
              aria-label={t("Foto anterior")}
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="gallery-arrow gallery-arrow-next"
              onClick={() => goTo(index + 1)}
              disabled={index === total - 1}
              aria-label={t("Próxima foto")}
            >
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </>
        )}

        <p className="gallery-counter" aria-live="polite">
          <span>{String(index + 1).padStart(2, "0")}</span>
          <span aria-hidden="true">/</span>
          <span>{String(total).padStart(2, "0")}</span>
        </p>
      </div>

      {total > 1 && (
        <div ref={thumbsRef} className="gallery-thumbs" role="group" aria-label={t("Miniaturas")}>
          {items.map((item, position) => (
            <button
              key={item.src}
              type="button"
              className={cn("gallery-thumb", position === index && "is-active")}
              onClick={() => goTo(position)}
              aria-label={`${t("Ir para a foto")} ${position + 1}`}
              aria-current={position === index ? "true" : undefined}
            >
              <Image
                src={item.type === "video" ? item.poster : item.src}
                alt=""
                fill
                sizes="72px"
              />
              {item.type === "video" && (
                <span className="gallery-thumb-play" aria-hidden="true">
                  <Play size={14} fill="currentColor" />
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
