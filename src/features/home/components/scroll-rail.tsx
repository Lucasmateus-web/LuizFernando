"use client"

import { useEffect, useRef } from "react"
import { ArrowUp } from "lucide-react"
import { scrollToSection } from "@/shared/lib/scroll-to-section"
import { useLanguage } from "../hooks/use-language"
import { ExtinguisherMark } from "./extinguisher-mark"

/**
 * Side ruler: a thin line fills as the page is read and the logo's extinguisher rides it.
 * The native scrollbar is untouched. Progress is written to one CSS variable per frame;
 * the motion itself is a transform, so scrolling never triggers layout.
 */
export function ScrollRail() {
  const { t } = useLanguage()
  const rail = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = rail.current
    if (!element) return
    let frame = 0
    const paint = () => {
      frame = 0
      const scrollable = document.documentElement.scrollHeight - innerHeight
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, scrollY / scrollable)) : 0
      element.style.setProperty("--p", progress.toFixed(4))
      element.dataset.visible = String(scrollY > 120)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint)
    }
    paint()
    addEventListener("scroll", schedule, { passive: true })
    addEventListener("resize", schedule)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener("scroll", schedule)
      removeEventListener("resize", schedule)
    }
  }, [])

  return (
    <div ref={rail} className="scroll-rail" data-visible="false">
      <button
        type="button"
        className="scroll-rail-top"
        aria-label={t("Voltar ao topo")}
        onClick={() => scrollToSection("")}
      >
        <ArrowUp size={16} strokeWidth={2} aria-hidden="true" />
      </button>
      <div className="scroll-rail-track" aria-hidden="true">
        <span className="scroll-rail-fill" />
        <span className="scroll-rail-thumb">
          <ExtinguisherMark />
        </span>
      </div>
    </div>
  )
}
