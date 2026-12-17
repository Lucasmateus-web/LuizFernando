"use client"

import { useEffect, useRef } from "react"

/** The footer is pinned behind the page only when it fits the screen; otherwise it scrolls normally. */
const STICKY_QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)"
const REVEAL_MARGIN = "0px 0px -16% 0px"

/**
 * Footer reveal: the footer stays under the page content (`position: sticky; bottom: 0`) and is
 * uncovered as the content scrolls away. Only an IntersectionObserver and a ResizeObserver run;
 * nothing is measured while scrolling.
 */
export function useFooterReveal() {
  const footerRef = useRef<HTMLElement>(null)
  const anchorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const footer = footerRef.current
    const anchor = anchorRef.current
    const wrapper = footer?.closest<HTMLElement>(".site-reveal")
    if (!footer || !anchor || !wrapper) return

    const query = matchMedia(STICKY_QUERY)
    const updateMode = () => {
      const fits = footer.offsetHeight <= innerHeight - 24
      wrapper.dataset.footerMode = query.matches && fits ? "sticky" : "flow"
    }
    updateMode()
    footer.dataset.reveal = "out"

    const observer = new IntersectionObserver(
      (entries) => {
        const sticky = wrapper.dataset.footerMode === "sticky"
        const shown = entries.some((entry) => {
          // Pinned footer: the anchor above it tells how much is uncovered. Also reveal when the
          // anchor is already above the viewport (page opened or jumped to the bottom).
          if (entry.target === anchor)
            return entry.isIntersecting || entry.boundingClientRect.top < 0
          // Normal footer: it is uncovered as soon as it enters the viewport.
          return !sticky && entry.isIntersecting
        })
        if (shown) {
          footer.dataset.reveal = "in"
          observer.disconnect()
        }
      },
      { rootMargin: REVEAL_MARGIN },
    )
    observer.observe(anchor)
    observer.observe(footer)

    const resize = new ResizeObserver(updateMode)
    resize.observe(footer)
    window.addEventListener("resize", updateMode)
    query.addEventListener("change", updateMode)

    // A pinned footer is covered until the page ends; keyboard focus must uncover it.
    const onFocus = () => {
      if (wrapper.dataset.footerMode !== "sticky") return
      const uncovered = anchor.getBoundingClientRect().top <= innerHeight - footer.offsetHeight + 1
      if (!uncovered)
        window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" })
    }
    footer.addEventListener("focusin", onFocus)

    return () => {
      observer.disconnect()
      resize.disconnect()
      window.removeEventListener("resize", updateMode)
      query.removeEventListener("change", updateMode)
      footer.removeEventListener("focusin", onFocus)
      delete footer.dataset.reveal
      delete wrapper.dataset.footerMode
    }
  }, [])

  return { footerRef, anchorRef }
}
