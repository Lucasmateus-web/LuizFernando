"use client"

import { useEffect, useRef } from "react"
import { useLanguage } from "../hooks/use-language"
import { Instagram, Linkedin, Mail, Menu, Phone, X } from "lucide-react"
import Image from "next/image"

import { cn } from "@/shared/lib/utils"

import { navigationLinks } from "@/shared/config/navigation"
import { contact, whatsappTrainingUrl } from "@/shared/config/contact"
import { useSiteNavigation } from "../hooks/use-site-navigation"
import { LanguageSwitcher } from "./language-switcher"

export function Header() {
  const { t } = useLanguage()
  const {
    headerRef,
    isScrolled,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    activeHref,
    setActiveHref,
  } = useSiteNavigation()
  const firstSheetLink = useRef<HTMLAnchorElement>(null)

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
            src="/logo.png"
            alt="LF Treinamentos"
            width={400}
            height={120}
            priority
            className="site-logo-image"
          />
        </a>

        <nav className="site-nav" aria-label={t("Navegação")}>
          {navigationLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={activeHref === link.href ? "page" : undefined}
              className="site-nav-link"
            >
              {t(link.label)}
            </a>
          ))}
        </nav>

        <div className="site-actions">
          <LanguageSwitcher />
          <a href="#contato" className="site-cta glass-action-brand">
            <Phone size={17} aria-hidden="true" />
            <span>{t("Contato")}</span>
          </a>
          <button
            type="button"
            className="site-menu-button"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-label={t(isMobileMenuOpen ? "Fechar menu" : "Abrir menu")}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMobileMenuOpen ? (
              <X size={22} aria-hidden="true" />
            ) : (
              <Menu size={22} aria-hidden="true" />
            )}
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
              {t(link.label)}
            </a>
          ))}
        </nav>
        <div className="site-sheet-foot">
          <a
            href={whatsappTrainingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="site-sheet-cta glass-action-brand"
          >
            {t("Solicitar Treinamento")}
          </a>
          <ul className="site-sheet-contact">
            <li>
              <a href={`tel:+55${contact.phone.replace(/\D/g, "")}`}>
                <Phone size={18} aria-hidden="true" />
                {contact.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`}>
                <Mail size={18} aria-hidden="true" />
                {contact.email}
              </a>
            </li>
          </ul>
          <ul className="site-sheet-social" aria-label={t("Redes sociais")}>
            <li>
              <a
                href={contact.instagram}
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram size={20} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href={contact.linkedin}
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={20} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  )
}
