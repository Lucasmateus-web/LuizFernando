"use client"

import { useEffect } from "react"

/**
 * Moderate parallax for elements marked `data-parallax="<speed>"`.
 * The offset is `speed × (distance of the element's centre from the viewport centre)`, applied through the
 * individual `translate` property so it never fights the reveal transforms. Only elements near the
 * viewport are updated, one batched write per frame, and nothing runs with reduced motion.
 */
export function ParallaxEffects() {
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    if (motion.matches) return
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"))
    const visible = new Set<HTMLElement>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const element = entry.target as HTMLElement
          if (entry.isIntersecting) visible.add(element)
          else visible.delete(element)
        }
        schedule()
      },
      { rootMargin: "20% 0px 20% 0px" },
    )
    let frame = 0
    const paint = () => {
      frame = 0
      const center = innerHeight / 2
      const reads = Array.from(visible, (element) => {
        const rect = element.parentElement!.getBoundingClientRect()
        return { element, offset: center - (rect.top + rect.height / 2) }
      })
      for (const { element, offset } of reads) {
        const speed = Number(element.dataset.parallax) || 0
        const limit = Number(element.dataset.parallaxMax) || 48
        const shift = Math.max(-limit, Math.min(limit, offset * speed))
        element.style.translate = `0 ${shift.toFixed(1)}px`
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint)
    }
    elements.forEach((element) => observer.observe(element))
    addEventListener("scroll", schedule, { passive: true })
    addEventListener("resize", schedule)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      removeEventListener("scroll", schedule)
      removeEventListener("resize", schedule)
      elements.forEach((element) => element.style.removeProperty("translate"))
    }
  }, [])
  return null
}
