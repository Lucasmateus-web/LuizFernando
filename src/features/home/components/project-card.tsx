"use client"

import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { useLanguage } from "../hooks/use-language"
import type { Project } from "../types"

type ProjectCardProps = { project: Project; onSelect: (project: Project) => void; index: number }

export function ProjectCard({ project, onSelect, index }: ProjectCardProps) {
  const { t } = useLanguage()

  return (
    <button
      type="button"
      className="work"
      data-reveal
      onClick={() => onSelect(project)}
      aria-haspopup="dialog"
    >
      <span className="work-media" data-parallax-frame>
        <Image
          src={project.src}
          alt={t(project.alt)}
          fill
          sizes="(min-width: 900px) 56vw, 100vw"
          style={{ objectPosition: project.objectPosition }}
        />
        <span className="work-open" aria-hidden="true">
          <ArrowUpRight size={20} />
        </span>
      </span>
      <span className="work-caption">
        <span className="work-meta">
          <b>{String(index + 1).padStart(2, "0")}</b> {t(project.category)} · {t(project.eyebrow)}
        </span>
        <span className="work-title">{t(project.title)}</span>
        <span className="work-summary">{t(project.summary)}</span>
      </span>
    </button>
  )
}
