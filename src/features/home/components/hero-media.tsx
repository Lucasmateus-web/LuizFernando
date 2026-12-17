"use client"

import Image from "next/image"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"
import { heroScenes, photo, video } from "@/shared/media/media"
import { useLanguage } from "../hooks/use-language"

const PHOTO_SECONDS = 7
const TRANSITION_MS = 1300

type NetworkInformation = { saveData?: boolean }
type Scene =
  | { kind: "photo"; id: string; src: string; alt: string; objectPosition: string; seconds: number }
  | { kind: "video"; id: string; src: string; poster: string; alt: string; ratio: number; seconds: number }

const buildScenes = (allowVideo: boolean): Scene[] =>
  heroScenes.flatMap((scene): Scene[] => {
    if (scene.kind === "photo") {
      const entry = photo(scene.id)
      return [{ kind: "photo", id: scene.id, src: entry.src, alt: entry.alt.pt, objectPosition: entry.objectPosition, seconds: PHOTO_SECONDS }]
    }
    if (!allowVideo) return []
    const entry = video(scene.id)
    return [{ kind: "video", id: scene.id, src: entry.src, poster: entry.poster, alt: entry.alt.pt, ratio: entry.width / entry.height, seconds: entry.duration }]
  })

/**
 * Hero stage. Real photographs and field videos take turns on a dark background; each new scene is revealed
 * with a clip-path wipe over the previous one. Nothing is tinted: the media keeps its own colours.
 * Videos in the archive are vertical, so on wide screens they play in a native-size frame instead of being stretched.
 */
export function HeroMedia() {
  const { t } = useLanguage()
  const [scenes, setScenes] = useState<Scene[]>(() => buildScenes(false).slice(0, 1))
  const [index, setIndex] = useState(0)
  const [previous, setPrevious] = useState<number | null>(null)
  const [paused, setPaused] = useState(false)
  const [animated, setAnimated] = useState(false)
  const [visible, setVisible] = useState(true)
  const rootRef = useRef<HTMLDivElement>(null)
  const timeout = useRef<ReturnType<typeof setTimeout>>(undefined)

  // After hydration decide what the visitor's device and settings allow.
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches
    const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection
    if (reduced) return
    const frame = requestAnimationFrame(() => {
      setScenes(buildScenes(!connection?.saveData))
      setAnimated(true)
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    const node = rootRef.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry!.isIntersecting), { threshold: 0.15 })
    observer.observe(node)
    const onVisibility = () => setVisible(!document.hidden)
    document.addEventListener("visibilitychange", onVisibility)
    return () => {
      observer.disconnect()
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [])

  const goTo = useCallback(
    (next: number) => {
      if (next === index) return
      setPrevious(index)
      setIndex(next)
      clearTimeout(timeout.current)
      timeout.current = setTimeout(() => setPrevious(null), TRANSITION_MS + 100)
    },
    [index],
  )

  const advance = useCallback(() => goTo((index + 1) % scenes.length), [goTo, index, scenes.length])
  const playing = animated && !paused && visible

  // Photos advance on a timer; videos advance when they end (the timer is only a safety net).
  useEffect(() => {
    if (!playing) return
    const scene = scenes[index]
    if (!scene) return
    const wait = scene.kind === "photo" ? scene.seconds * 1000 : (scene.seconds + 2) * 1000
    const id = setTimeout(advance, wait)
    return () => clearTimeout(id)
  }, [playing, index, scenes, advance])

  useEffect(() => () => clearTimeout(timeout.current), [])

  const mounted = useMemo(() => {
    const keep = new Set<number>([index])
    if (previous !== null) keep.add(previous)
    if (animated && scenes.length > 1) keep.add((index + 1) % scenes.length)
    return [...keep].sort((a, b) => a - b)
  }, [index, previous, animated, scenes.length])

  return (
    <div className="hero-stage">
      <div className="hero-media" ref={rootRef} aria-hidden="true" data-animated={animated}>
        {mounted.map((i) => {
          const scene = scenes[i]
          if (!scene) return null
          const state = i === index ? "active" : i === previous ? "leaving" : "next"
          return (
            <HeroScene
              key={scene.id}
              scene={scene}
              state={state}
              first={i === 0 && previous === null && index === 0}
              playing={playing && state === "active"}
              onEnded={advance}
            />
          )
        })}
      </div>
      {animated && scenes.length > 1 && (
        <div className="hero-controls">
          <button
            type="button"
            className="hero-toggle"
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? t("Retomar apresentação") : t("Pausar apresentação")}
          >
            {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          </button>
          <ol className="hero-steps" aria-label={t("Cenas da apresentação")}>
            {scenes.map((scene, i) => (
              <li key={scene.id}>
                <button
                  type="button"
                  className="hero-step"
                  data-active={i === index}
                  data-paused={!playing}
                  data-done={i < index}
                  aria-current={i === index}
                  aria-label={`${i + 1} / ${scenes.length}: ${t(scene.alt)}`}
                  onClick={() => goTo(i)}
                  style={{ "--seconds": `${scene.seconds}s` } as React.CSSProperties}
                >
                  <span />
                </button>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  )
}

type HeroSceneProps = {
  scene: Scene
  state: "active" | "leaving" | "next"
  first: boolean
  playing: boolean
  onEnded: () => void
}

function HeroScene({ scene, state, first, playing, onEnded }: HeroSceneProps) {
  const { t } = useLanguage()
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const element = videoRef.current
    if (!element) return
    if (playing) void element.play().catch(() => undefined)
    else element.pause()
  }, [playing])

  if (scene.kind === "photo") {
    return (
      <div className="scene scene-photo" data-state={state} data-first={first}>
        <Image
          src={scene.src}
          alt=""
          fill
          priority={first}
          sizes="100vw"
          quality={85}
          style={{ objectPosition: scene.objectPosition }}
        />
      </div>
    )
  }

  return (
    <div className="scene scene-video" data-state={state}>
      <figure className="scene-video-frame" style={{ aspectRatio: scene.ratio }}>
        <video
          ref={videoRef}
          src={scene.src}
          poster={scene.poster}
          muted
          playsInline
          preload={state === "next" ? "metadata" : "auto"}
          tabIndex={-1}
          onEnded={onEnded}
        />
        <figcaption>{t(scene.alt)}</figcaption>
      </figure>
    </div>
  )
}
