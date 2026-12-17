"use client"

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import { useLanguage } from "../hooks/use-language"
import { ArrowUpRight, Check, X } from "lucide-react"
import { whatsappTrainingUrl } from "@/shared/config/contact"
import { useOverlayEffects } from "@/shared/hooks/use-overlay-effects"
import type { Project } from "../types"
import { ProjectGallery } from "./project-gallery"

export type DialogOrigin = { x: number; y: number }

type ProjectDialogProps = { project: Project; origin?: DialogOrigin; onClose: () => void }

const CLOSE_MS = 240

export function ProjectDialog({ project, origin, onClose }: ProjectDialogProps) {
  const { t } = useLanguage()
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [isClosing, setIsClosing] = useState(false)

  const requestClose = useCallback(() => {
    if (closeTimer.current) return
    setIsClosing(true)
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    closeTimer.current = setTimeout(onClose, reduce ? 0 : CLOSE_MS)
  }, [onClose])

  useOverlayEffects(true, requestClose)

  // Grow from, and shrink back into, the card that was pressed.
  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || !origin) return
    const box = dialog.getBoundingClientRect()
    dialog.style.transformOrigin = `${origin.x - box.left}px ${origin.y - box.top}px`
  }, [origin])

  useEffect(
    () => () => {
      if (closeTimer.current) clearTimeout(closeTimer.current)
    },
    [],
  )

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    const dialog = dialogRef.current
    dialog?.querySelector<HTMLButtonElement>("button")?.focus({ preventScroll: true })
    const trap = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || !dialog) return
      const items = dialog.querySelectorAll<HTMLElement>(
        "button:not(:disabled), a[href], [tabindex='0']",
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

  return (
    <div
      className="glass-modal-backdrop project-overlay"
      data-state={isClosing ? "closing" : "open"}
      onClick={requestClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        className="original-project-modal project-detail"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="project-detail-media">
          <button
            type="button"
            className="project-detail-close"
            onClick={requestClose}
            aria-label={t("Fechar modal")}
          >
            <X size={20} aria-hidden="true" />
          </button>
          <ProjectGallery
            items={project.gallery}
            title={t(project.title)}
            coverAlt={t(project.alt)}
          />
        </div>
        <div className="project-detail-copy">
          <p className="project-detail-category">{t(project.category)}</p>
          <p className="project-detail-eyebrow">{t(project.eyebrow)}</p>
          <h3 id="project-dialog-title">{t(project.title)}</h3>
          <p className="project-detail-description">{t(project.description)}</p>
          <ul className="project-detail-highlights">
            {project.highlights.map((highlight) => (
              <li key={highlight}>
                <span aria-hidden="true">
                  <Check size={14} />
                </span>
                <p>{t(highlight)}</p>
              </li>
            ))}
          </ul>
          <a
            href={whatsappTrainingUrl}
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
  )
}
