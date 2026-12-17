"use client"

import { useCallback, useState } from "react"
import { MaskText } from "@/shared/ui/mask-text"
import { projects } from "../data/projects"
import { useLanguage } from "../hooks/use-language"
import type { Project } from "../types"
import { ProjectCard } from "./project-card"
import { ProjectDialog } from "./project-dialog"

export function Projects() {
  const { t, locale } = useLanguage()
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const closeProject = useCallback(() => setSelectedProject(null), [])

  return (
    <section id="projetos" className="section tone-graphite">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow" data-reveal>
            {t("Experiência em campo")}
          </p>
          <MaskText
            className="h2"
            lines={[<span key="a">{t("Projetos e")}</span>, <span key="b">{t("atuações")}</span>]}
          />
          <p key={locale} className="lede" data-split>
            {t(
              "Registros de treinamentos, simulações e demonstrações feitos em campo. Cada imagem traz a descrição do que foi fotografado.",
            )}
          </p>
        </div>
        <div className="works">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>
      {selectedProject && <ProjectDialog project={selectedProject} onClose={closeProject} />}
    </section>
  )
}
