"use client"

import { useEffect, useLayoutEffect, useRef } from "react"
import { useLanguage } from "../hooks/use-language"
import { ArrowRight, Instagram, Linkedin, Mail, MessageCircle, Phone } from "lucide-react"
import Image from "next/image"

import { cn } from "@/shared/lib/utils"

import { navigationLinks } from "@/shared/config/navigation"
import { contact, whatsappTrainingUrl } from "@/shared/config/contact"
import { useSiteNavigation } from "../hooks/use-site-navigation"
import { LanguageSwitcher } from "./language-switcher"
import { ServicesMenu } from "./services-menu"

export function Header() {
  const { t, locale } = useLanguage()
  const {
    headerRef,
    isScrolled,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    activeHref,
    setActiveHref,
  } = useSiteNavigation()
  const firstSheetLink = useRef<HTMLAnchorElement>(null)
  const navRef = useRef<HTMLUListElement>(null)

  // Slide the indicator under the active item (re-measured when the language changes the text width).
  useLayoutEffect(() => {
    const nav = navRef.current
    if (!nav) return
    const place = () => {
      const active = nav.querySelector<HTMLElement>(`[data-href="${activeHref}"]`)
      if (!active) return
      nav.style.setProperty("--ind-x", `${active.offsetLeft}px`)
      nav.style.setProperty("--ind-w", `${active.offsetWidth}px`)
      nav.dataset.ready = "true"
    }
    place()
    window.addEventListener("resize", place)
    document.fonts?.ready.then(place)
    return () => window.removeEventListener("resize", place)
  }, [activeHref, locale])

  useEffect(() => {
    if (isMobileMenuOpen) firstSheetLink.current?.focus({ preventScroll: true })
  }, [isMobileMenuOpen])

  return (
    <header
      ref={headerRef}
      data-scrolled={isScrolled}
      data-menu-open={isMobileMenuOpen}
      className="original-header site-header"
    >
      <div className="site-bar">
        <a href="#" className="site-logo" onClick={() => setIsMobileMenuOpen(false)}>
          <Image
            src="/logo.svg"
            alt="CONS.TREIN"
            width={1204}
            height={212}
            priority
            className="site-logo-image"
          />
        </a>

        <nav className="site-nav" aria-label={t("Navegação")}>
          <ul ref={navRef} className="site-nav-list">
            <span className="site-nav-indicator" aria-hidden="true" />
            {navigationLinks.map((link) =>
              link.href === "#servicos" ? (
                <ServicesMenu
                  key={link.href}
                  isCurrent={activeHref === link.href}
                  onNavigate={() => setActiveHref(link.href)}
                />
              ) : (
                <li key={link.href} className="site-nav-item" data-href={link.href}>
                  <a
                    href={link.href}
                    aria-current={activeHref === link.href ? "page" : undefined}
                    className="site-nav-link"
                  >
                    {t(link.label)}
                  </a>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="site-actions">
          <LanguageSwitcher />
          <a href="#contato" className="btn btn-primary site-cta">
            <span>{t("Contato")}</span>
            <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="site-menu-button"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-label={t(isMobileMenuOpen ? "Fechar menu" : "Abrir menu")}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            <span className="burger" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>

      <div className="site-progress" aria-hidden="true">
        <span />
      </div>

      <div id="mobile-navigation" className="site-sheet" inert={!isMobileMenuOpen}>
        <nav className="site-sheet-nav" aria-label={t("Navegação")}>
          {navigationLinks.map((link, index) => (
            <a
              key={link.href}
              ref={index === 0 ? firstSheetLink : undefined}
              href={link.href}
              aria-current={activeHref === link.href ? "page" : undefined}
              className={cn("site-sheet-link")}
              style={{ "--i": index } as React.CSSProperties}
              onClick={() => {
                setActiveHref(link.href)
                setIsMobileMenuOpen(false)
              }}
            >
              <span className="site-sheet-num" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              {t(link.label)}
            </a>
          ))}
        </nav>
        <div className="site-sheet-foot">
          <a
            href={whatsappTrainingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-lg site-sheet-cta"
          >
            <span>{t("Solicitar Treinamento")}</span>
            <ArrowRight size={20} strokeWidth={2} aria-hidden="true" />
          </a>
          <ul className="site-sheet-contact">
            <li>
              <a href={`tel:+55${contact.phone.replace(/\D/g, "")}`}>
                <Phone size={18} strokeWidth={1.75} aria-hidden="true" />
                {contact.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`}>
                <Mail size={18} strokeWidth={1.75} aria-hidden="true" />
                {contact.email}
              </a>
            </li>
          </ul>
          <ul className="site-sheet-social" aria-label={t("Redes sociais")}>
            <li>
              <a
                href={whatsappTrainingUrl}
                aria-label="WhatsApp"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={20} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={contact.instagram}
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram size={20} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={contact.linkedin}
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={20} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  )
}
