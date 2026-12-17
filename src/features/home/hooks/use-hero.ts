"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { reels } from "../data/hero"
import { scrollToSection } from "@/shared/lib/scroll-to-section"

const FADE_MS = 900

type ConnectionInfo = { saveData?: boolean }

const canAutoplay = () => {
  const connection = (navigator as Navigator & { connection?: ConnectionInfo }).connection
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches && !connection?.saveData
}

/**
 * Two stacked players cross-fade through the portrait reels. Only the next clip is fetched ahead
 * of time, the reel pauses off screen, and nothing autoplays for reduced motion or data saver.
 */
export function useHero() {
  const sectionRef = useRef<HTMLElement>(null)
  const videoRefs = [useRef<HTMLVideoElement>(null), useRef<HTMLVideoElement>(null)]
  const [active, setActive] = useState<0 | 1>(0)
  const [clips, setClips] = useState<[number, number]>([0, 1])
  const [isPaused, setIsPaused] = useState(false)
  const [isAllowed, setIsAllowed] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const swapTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const frame = requestAnimationFrame(() => setIsAllowed(canAutoplay()))
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(
    () => () => {
      if (swapTimer.current) clearTimeout(swapTimer.current)
    },
    [],
  )

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting))
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  const shouldPlay = isAllowed && !isPaused && isVisible

  useEffect(() => {
    const player = videoRefs[active].current
    if (!player) return
    if (shouldPlay) player.play().catch(() => {})
    else player.pause()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, shouldPlay, clips])

  const handleEnded = useCallback(
    (player: 0 | 1) => {
      if (player !== active) return
      const next: 0 | 1 = player === 0 ? 1 : 0
      setActive(next)
      if (swapTimer.current) clearTimeout(swapTimer.current)
      swapTimer.current = setTimeout(() => {
        setClips((current) => {
          const updated: [number, number] = [...current]
          updated[player] = (current[next] + 1) % reels.length
          return updated
        })
      }, FADE_MS)
    },
    [active],
  )

  return {
    sectionRef,
    videoRefs,
    active,
    clips,
    isPaused,
    isAllowed,
    togglePause: () => setIsPaused((paused) => !paused),
    handleEnded,
    currentClip: clips[active],
    scrollToSection,
  }
}
