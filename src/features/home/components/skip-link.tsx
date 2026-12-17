"use client"

import { useLanguage } from "../hooks/use-language"

export function SkipLink() {
  const { t } = useLanguage()
  return (
    <a className="skip-link" href="#conteudo">
      {t("Pular para o conteúdo")}
    </a>
  )
}
