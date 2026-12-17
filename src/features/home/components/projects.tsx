"use client"

import { useCallback, useState } from "react"
import { MaskText } from "@/shared/ui/mask-text"
import { projects } from "../data/projects"
import { useLanguage } from "../hooks/use-language"
import type { Project } from "../types"
import { ProjectCard } from "./project-card"
import { ProjectDialog } from "./project-dialog"

export function Projects() {
  const { t } = useLanguage()
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const closeProject = useCallback(() => setSelectedProject(null), [])

  return (
    <section id="projetos" className="section tone-graphite">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow" data-reveal>
            <b>03</b> {t("Experiência em campo")}
          </p>
          <MaskText
            className="h2"
            lines={[<span key="a">{t("Projetos &")}</span>, <em key="b">{t("Atuações")}</em>]}
          />
          <p className="lede" data-reveal>
            {t(
              "Registro de treinamentos, simulações e atuações reais em campo com foco em segurança, técnica e performance da equipe.",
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
        <p className="signature" data-reveal>
          {t("Técnica que prepara. Atitude que protege.")}
        </p>
      </div>
      {selectedProject && <ProjectDialog project={selectedProject} onClose={closeProject} />}
    </section>
  )
}
