"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { HERO_INTERVAL_MS } from "../data/hero"

/**
 * Hero photo rotation.
 * - Advances every 10 s; the timer keeps its remaining time across pauses.
 * - Holds while the pointer is over the hero or focus is inside it, and when it is off screen
 *   or the tab is hidden. A visible button pauses it for good until pressed again.
 * - Reduced motion: no automatic rotation (the controls still work).
 * - Only the active and the next photo are mounted, so the following image is fetched ahead
 *   of time without loading the whole set up front.
 */
export function useHero(count: number) {
  const sectionRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const [userPaused, setUserPaused] = useState(false)
  const [held, setHeld] = useState(false)
  const [visible, setVisible] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [mounted, setMounted] = useState<ReadonlySet<number>>(() => new Set([0]))

  const remaining = useRef(HERO_INTERVAL_MS)
  const lastActive = useRef(0)

  const goTo = useCallback((index: number) => setActive(((index % count) + count) % count), [count])
  const next = useCallback(() => setActive((current) => (current + 1) % count), [count])
  const previous = useCallback(() => setActive((current) => (current - 1 + count) % count), [count])

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setReducedMotion(query.matches)
    sync()
    query.addEventListener("change", sync)
    return () => query.removeEventListener("change", sync)
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.25,
    })
    observer.observe(section)
    const onVisibility = () => document.hidden && setVisible(false)
    document.addEventListener("visibilitychange", onVisibility)
    return () => {
      observer.disconnect()
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [])

  const running = !userPaused && !held && visible && !reducedMotion

  useEffect(() => {
    if (!running) return
    if (lastActive.current !== active) {
      remaining.current = HERO_INTERVAL_MS
      lastActive.current = active
    }
    const startedAt = performance.now()
    const timer = window.setTimeout(next, remaining.current)
    return () => {
      window.clearTimeout(timer)
      remaining.current = Math.max(250, remaining.current - (performance.now() - startedAt))
    }
  }, [running, active, next])

  // Fetch the photo that comes next (and the one before, for the back button) shortly after paint.
  useEffect(() => {
    const timer = window.setTimeout(
      () =>
        setMounted((current) => {
          const wanted = [active, (active + 1) % count, (active - 1 + count) % count]
          return wanted.every((index) => current.has(index))
            ? current
            : new Set([...current, ...wanted])
        }),
      active === 0 ? 700 : 0,
    )
    return () => window.clearTimeout(timer)
  }, [active, count])

  return [
    sectionRef,
    {
      active,
      mounted,
      running,
      userPaused,
      reducedMotion,
      goTo,
      next,
      previous,
      togglePause: () => setUserPaused((paused) => !paused),
      hold: () => setHeld(true),
      release: () => setHeld(false),
    },
  ] as const
}
