"use client"

import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from "react"
import { ArrowRight, ChevronDown } from "lucide-react"
import { cn } from "@/shared/lib/utils"
import { services } from "../data/services"
import { useLanguage } from "../hooks/use-language"
import { ServiceIcon } from "./service-icon"

type ServicesMenuProps = { isCurrent: boolean; onNavigate: () => void }

/**
 * "Serviços" in the desktop bar: the label still scrolls to the section, the chevron discloses the list.
 * Mouse: opens on hover with a short delay. Keyboard: chevron opens, arrows move, Esc closes.
 */
export function ServicesMenu({ isCurrent, onNavigate }: ServicesMenuProps) {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLLIElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const timer = useRef<number>(0)
  const panelId = useId()

  const close = useCallback((returnFocus = false) => {
    window.clearTimeout(timer.current)
    setOpen(false)
    if (returnFocus) trigger.current?.focus()
  }, [])
  const later = (value: boolean, delay: number) => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setOpen(value), delay)
  }
  const items = () =>
    Array.from(root.current?.querySelectorAll<HTMLAnchorElement>(".services-item") ?? [])

  useEffect(() => {
    if (!open) return
    const dismiss = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) close()
    }
    document.addEventListener("pointerdown", dismiss)
    return () => document.removeEventListener("pointerdown", dismiss)
  }, [open, close])
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const list = items()
    const at = list.indexOf(document.activeElement as HTMLAnchorElement)
    if (event.key === "Escape" && open) {
      event.preventDefault()
      close(true)
    } else if (event.key === "ArrowDown") {
      event.preventDefault()
      if (!open) setOpen(true)
      requestAnimationFrame(() => items()[Math.min(at + 1, list.length - 1)]?.focus())
    } else if (event.key === "ArrowUp" && open && at >= 0) {
      event.preventDefault()
      if (at === 0) trigger.current?.focus()
      else list[at - 1].focus()
    } else if (event.key === "Home" && at >= 0) {
      event.preventDefault()
      list[0].focus()
    } else if (event.key === "End" && at >= 0) {
      event.preventDefault()
      list[list.length - 1].focus()
    }
  }

  return (
    <li
      ref={root}
      className="site-nav-item services-root"
      data-href="#servicos"
      data-open={open}
      onPointerEnter={(event) => event.pointerType === "mouse" && later(true, 90)}
      onPointerLeave={(event) => event.pointerType === "mouse" && later(false, 170)}
      onKeyDown={onKeyDown}
      onBlur={(event) => {
        if (!root.current?.contains(event.relatedTarget as Node | null)) close()
      }}
    >
      <a
        href="#servicos"
        aria-current={isCurrent ? "page" : undefined}
        className="site-nav-link"
        onClick={() => close()}
      >
        {t("Serviços")}
      </a>
      <button
        ref={trigger}
        type="button"
        className="services-toggle"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={t("Lista de serviços")}
        onClick={() => setOpen((value) => !value)}
      >
        <ChevronDown size={16} strokeWidth={2} aria-hidden="true" />
      </button>

      <div id={panelId} className="services-panel" inert={!open}>
        <p className="services-panel-title">{t("Treinamentos e capacitações")}</p>
        <ul className="services-grid">
          {services.map((service, index) => (
            <li key={service.code} style={{ "--i": index } as React.CSSProperties}>
              <a
                href={`#${service.id}`}
                className="services-item"
                onClick={() => {
                  close()
                  onNavigate()
                }}
              >
                <ServiceIcon name={service.icon} className="services-item-icon" />
                <span className="services-item-text">
                  <span className="services-item-name">
                    <b className="nr-plate">{service.code}</b>
                    {t(service.name)}
                  </span>
                  <span className="services-item-desc">{t(service.short)}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <a href="#servicos" className={cn("services-all")} onClick={() => close()}>
          {t("Ver todos os serviços")}
          <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
        </a>
      </div>
    </li>
  )
}
