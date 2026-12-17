"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import { heroClips } from "../data/hero"

type NetworkInformation = { saveData?: boolean }

/** Phones get a looping field clip (portrait footage); wider screens keep the full-resolution photograph. */
const shouldPlayClip = () => {
  const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches
  return matchMedia("(max-width: 899px)").matches && !reducedMotion && !connection?.saveData
}

export function HeroMedia() {
  const [enabled, setEnabled] = useState(false)
  const [index, setIndex] = useState(0)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const frame = requestAnimationFrame(() => setEnabled(shouldPlayClip()))
    return () => cancelAnimationFrame(frame)
  }, [])

  const clip = heroClips[index]
  const showNext = () => {
    setReady(false)
    setIndex((current) => (current + 1) % heroClips.length)
  }

  return (
    <div className="hero-media" aria-hidden="true">
      <Image
        src="/training-a1.jpg"
        alt=""
        fill
        priority
        sizes="(min-width: 900px) 72vw, 100vw"
      />
      {enabled && (
        <video
          key={clip.src}
          data-ready={ready}
          src={clip.src}
          poster={clip.poster}
          autoPlay
          muted
          playsInline
          preload="metadata"
          tabIndex={-1}
          onPlaying={() => setReady(true)}
          onEnded={showNext}
          onError={showNext}
        />
      )}
    </div>
  )
}
