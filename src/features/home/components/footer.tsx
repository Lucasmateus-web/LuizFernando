"use client"

import type { CSSProperties } from "react"
import Image from "next/image"
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react"
import { contact, whatsappTrainingUrl } from "@/shared/config/contact"
import { navigationLinks } from "@/shared/config/navigation"
import { useFooterReveal } from "../hooks/use-footer-reveal"
import { useLanguage } from "../hooks/use-language"

const step = (index: number) => ({ "--i": index }) as CSSProperties

export function Footer() {
  const { t } = useLanguage()
  const { footerRef, anchorRef } = useFooterReveal()
  const socials = [
    { label: "Instagram", href: contact.instagram, Icon: Instagram },
    { label: "LinkedIn", href: contact.linkedin, Icon: Linkedin },
    { label: "WhatsApp", href: whatsappTrainingUrl, Icon: MessageCircle },
  ]
  return (
    <>
      {/* In-flow target for "#contato": scrolling to it uncovers the whole footer. */}
      <div ref={anchorRef} id="contato" className="footer-anchor" aria-hidden="true" />
      <footer ref={footerRef} className="site-footer">
        <div className="footer-container">
          <section
            className="footer-cta ft-item"
            style={step(0)}
            aria-labelledby="footer-cta-title"
          >
            <div className="footer-cta-copy">
              <h2 id="footer-cta-title">{t("Vamos trabalhar juntos?")}</h2>
              <p>
                {t(
                  "Conheça nossas soluções em segurança do trabalho, treinamentos e consultoria técnica.",
                )}
              </p>
            </div>
            <a
              className="btn btn-primary btn-lg ft-button"
              href={whatsappTrainingUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{t("Entre em contato")}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </section>

          <div className="footer-grid">
            <div className="footer-brand ft-item" style={step(1)}>
              <a href="#" aria-label={t("Início")} className="footer-logo">
                <Image
                  src="/logo.svg"
                  alt="CONS.TREIN"
                  width={1204}
                  height={212}
                  className="footer-logo-image"
                />
              </a>
              <p className="footer-tagline">
                {t("Segurança que")} {t("salva vidas")}.
              </p>
              <p>
                {t(
                  "Especialista em treinamentos de segurança do trabalho, brigada de incêndio e consultoria técnica para empresas.",
                )}
              </p>
            </div>

            <nav className="ft-item" style={step(2)} aria-label={t("Navegação")}>
              <h3>{t("Navegação")}</h3>
              <ul>
                {navigationLinks.map((link) => (
                  <li key={link.href}>
                    <a className="ft-link" href={link.href}>
                      <span>{t(link.label)}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="footer-contact ft-item" style={step(3)}>
              <h3>{t("Contato")}</h3>
              <ul>
                <li>
                  <a className="ft-link" href={`mailto:${contact.email}`}>
                    <Mail size={18} aria-hidden="true" />
                    <span>{contact.email}</span>
                  </a>
                </li>
                <li>
                  <a className="ft-link" href={`tel:+55${contact.phone.replace(/\D/g, "")}`}>
                    <Phone size={18} aria-hidden="true" />
                    <span>{contact.phone}</span>
                  </a>
                </li>
                <li>
                  <p className="ft-place">
                    <MapPin size={18} aria-hidden="true" />
                    <span>{t("Recife, Pernambuco — Brasil")}</span>
                  </p>
                </li>
              </ul>
            </div>

            <div className="ft-item" style={step(4)}>
              <h3>{t("Redes sociais")}</h3>
              <ul>
                {socials.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a
                      className="ft-link ft-social"
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Icon size={18} aria-hidden="true" />
                      <span>{label}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="footer-bottom ft-item" style={step(5)}>
            <p>
              © {new Date().getFullYear()} {t("LF Treinamentos. Todos os direitos reservados.")}
            </p>
            <p>
              {t("Desenvolvido por")}{" "}
              <span className="footer-credit">
                FluxCode<span aria-hidden="true">.</span>
              </span>
            </p>
            <a href="#" className="ft-top">
              <span>{t("Voltar ao topo")}</span>
              <ArrowUp size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
