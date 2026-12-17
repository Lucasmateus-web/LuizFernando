"use client"

import Image from "next/image"
import { ArrowUp, ArrowUpRight, Instagram, Linkedin } from "lucide-react"
import { contact, whatsappTrainingUrl } from "@/shared/config/contact"
import { navigationLinks } from "@/shared/config/navigation"
import { useLanguage } from "../hooks/use-language"

const WhatsAppIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

export function Footer() {
  const { t } = useLanguage()

  const socials = [
    {
      label: "Instagram",
      href: contact.instagram,
      icon: <Instagram size={20} aria-hidden="true" />,
    },
    { label: "LinkedIn", href: contact.linkedin, icon: <Linkedin size={20} aria-hidden="true" /> },
    { label: "WhatsApp", href: whatsappTrainingUrl, icon: <WhatsAppIcon /> },
  ]

  return (
    <footer className="site-footer">
      <div className="container">
        <svg className="footer-ruler" data-draw viewBox="0 0 1000 14" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0.5H140" />
          <path d="M140 0.5H1000M0 0.5V12M140 0.5V12M280 0.5V8M420 0.5V8M560 0.5V8M700 0.5V8M840 0.5V8M1000 0.5V12" />
        </svg>
        <div className="footer-head">
          <a href="#" className="footer-logo" aria-label={t("Voltar ao topo")}>
            <Image src="/branding/logo-compact.svg" alt="CONS.TREIN" width={775} height={176} unoptimized />
          </a>
          <p className="footer-claim" data-split>
            {t("Segurança que")} <em>{t("salva vidas")}.</em>
          </p>
          <a
            className="btn btn-primary"
            href={whatsappTrainingUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("Solicitar Treinamento")}
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>

        <div className="footer-grid">
          <p className="footer-about" data-stagger-item>
            {t(
              "Especialista em treinamentos de segurança do trabalho, brigada de incêndio e consultoria técnica para empresas.",
            )}
          </p>
          <nav className="footer-col" aria-label={t("Navegação")}>
            <h3>{t("Navegação")}</h3>
            <ul>
              {navigationLinks.map((link) => (
                <li key={link.href} data-stagger-item>
                  <a className="footer-link" href={link.href}>
                    {t(link.label)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="footer-col">
            <h3>{t("Redes sociais")}</h3>
            <div className="footer-socials" data-stagger-item>
              {socials.map((social) => (
                <a
                  key={social.label}
                  className="footer-social"
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
          <div className="footer-col">
            <h3>{t("Contato")}</h3>
            <ul>
              <li data-stagger-item>
                <a className="footer-link" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
              </li>
              <li data-stagger-item>
                <a className="footer-link" href={`tel:+55${contact.phone.replace(/\D/g, "")}`}>
                  {contact.phone}
                </a>
              </li>
              <li data-stagger-item>
                <p>{t("Recife, Pernambuco — Brasil")}</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-mark" data-clip aria-hidden="true">
          <Image src="/branding/logo-mono-white.svg" alt="" width={823} height={224} unoptimized />
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} CONS.TREIN. {t("Todos os direitos reservados.")}
          </p>
          <p>
            {t("Desenvolvido por")} <span className="footer-credit">FluxCode</span>
          </p>
          <a href="#" className="footer-top">
            {t("Voltar ao topo")}
            <i aria-hidden="true">
              <ArrowUp size={20} />
            </i>
          </a>
        </div>
      </div>
    </footer>
  )
}
