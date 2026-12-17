import type { CSSProperties, ElementType, ReactNode } from "react"

type MaskTextProps = {
  as?: ElementType
  className?: string
  lines: ReactNode[]
  /** Plays a CSS-only entrance on load (above the fold) instead of waiting for scroll. */
  intro?: boolean
}

/** Splits a headline into clipped lines that slide into view. */
export function MaskText({ as: Tag = "h2", className, lines, intro = false }: MaskTextProps) {
  const marker = intro ? { "data-intro": "" } : { "data-mask": "" }
  return (
    <Tag className={className} {...marker}>
      {lines.map((line, index) => (
        <span className="mask" key={index}>
          <span className="mask-in" style={{ "--i": index } as CSSProperties}>
            {line}
          </span>
        </span>
      ))}
    </Tag>
  )
}
