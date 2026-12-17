"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { cn } from "@/shared/lib/utils"
import { useLanguage } from "../hooks/use-language"
import { BrandLogo } from "./brand-logo"

const SEEN_KEY = "constrein-welcome-seen"
const HOLD_MS = 2000
const LIFT_MS = 850

type Phase = "showing" | "leaving" | "gone"

/**
 * Short branded entrance, styled as a fire-station shutter that rolls up to reveal the site.
 * It plays once per browser session, can be skipped, and never appears for reduced motion.
 */
export function WelcomeScreen() {
  const { t } = useLanguage()
  const [phase, setPhase] = useState<Phase>("showing")
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  const leave = useCallback(() => {
    setPhase((current) => {
      if (current !== "showing") return current
      document.documentElement.dataset.welcome = "done"
      timers.current.push(setTimeout(() => setPhase("gone"), LIFT_MS))
      return "leaving"
    })
  }, [])

  useEffect(() => {
    if (document.documentElement.dataset.welcome === "skip") {
      const frame = requestAnimationFrame(() => setPhase("gone"))
      return () => cancelAnimationFrame(frame)
    }
    try {
      sessionStorage.setItem(SEEN_KEY, "1")
    } catch {
      /* Private browsing: the intro simply plays again next visit. */
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") leave()
    }
    window.addEventListener("keydown", onKeyDown)
    const pending = timers.current
    pending.push(setTimeout(leave, HOLD_MS))
    return () => {
      pending.forEach(clearTimeout)
      window.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [leave])

  useEffect(() => {
    if (phase !== "showing") document.body.style.overflow = ""
  }, [phase])

  if (phase === "gone") return null

  return (
    <section
      className={cn("welcome", phase === "leaving" && "is-leaving")}
      aria-label={t("Tela de boas-vindas")}
    >
      <div className="welcome-stage">
        <p className="welcome-kicker">{t("BEM-VINDO À")}</p>
        <div className="welcome-logo">
          <BrandLogo animated className="welcome-logo-svg" />
        </div>
        <div className="welcome-progress" aria-hidden="true">
          <span />
        </div>
      </div>
      <button type="button" className="welcome-skip" onClick={leave}>
        <span aria-hidden="true">{t("Pular")}</span>
        <span className="sr-only">{t("Pular introdução")}</span>
      </button>
      <div className="welcome-tape" aria-hidden="true" />
    </section>
  )
}
