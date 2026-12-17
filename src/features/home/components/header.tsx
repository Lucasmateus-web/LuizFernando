"use client"

import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { navigationLinks } from "@/shared/config/navigation"
import { useLanguage } from "../hooks/use-language"
import { useSiteNavigation } from "../hooks/use-site-navigation"
import { LanguageSwitcher } from "./language-switcher"

export function Header() {
  const { t } = useLanguage()
  const { isScrolled, isMobileMenuOpen, setIsMobileMenuOpen, activeHref } = useSiteNavigation()

  return (
    <>
      <header className="site-header" data-scrolled={isScrolled} data-open={isMobileMenuOpen}>
        <div className="header-bar">
          <a href="#" className="brand" aria-label="CONS.TREIN">
            <Image
              src="/branding/logo-compact.svg"
              alt="CONS.TREIN"
              width={775}
              height={176}
              priority
              unoptimized
            />
          </a>
          <nav className="nav" aria-label={t("Navegação")}>
            {navigationLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link"
                aria-current={activeHref === link.href ? "true" : undefined}
              >
                {t(link.label)}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <LanguageSwitcher />
            <a className="btn btn-line btn-small header-cta" href="#contato">
              {t("Contato")}
            </a>
            <button
              type="button"
              className="menu-toggle"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              aria-label={t(isMobileMenuOpen ? "Fechar menu" : "Abrir menu")}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              <span />
              <span />
            </button>
          </div>
          <span className="scroll-progress" data-scroll-progress aria-hidden="true" />
        </div>
      </header>

      <div
        id="mobile-navigation"
        className="mobile-menu"
        data-open={isMobileMenuOpen}
        data-lenis-prevent
        inert={!isMobileMenuOpen}
      >
        <nav aria-label={t("Navegação")}>
          {navigationLinks.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              className="mobile-link"
              aria-current={activeHref === link.href ? "true" : undefined}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <small>{String(index + 1).padStart(2, "0")}</small>
              {t(link.label)}
            </a>
          ))}
        </nav>
        <a className="btn btn-primary" href="#contato" onClick={() => setIsMobileMenuOpen(false)}>
          {t("Contato")}
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
    </>
  )
}
