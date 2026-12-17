"use client"

import { useEffect } from "react"

const scheduleIdle = (task: () => void) => {
  if (typeof window.requestIdleCallback === "function") {
    const id = window.requestIdleCallback(task, { timeout: 1500 })
    return () => window.cancelIdleCallback(id)
  }
  const id = globalThis.setTimeout(task, 300)
  return () => globalThis.clearTimeout(id)
}

/** Defers the animation engine until the browser is idle so it never competes with first paint. */
export function MotionRoot() {
  useEffect(() => {
    let stop: (() => void) | undefined
    let cancelled = false

    const cancelSchedule = scheduleIdle(() => {
      void import("./motion-engine").then((engine) => {
        if (!cancelled) stop = engine.startMotion()
      })
    })

    return () => {
      cancelled = true
      cancelSchedule()
      stop?.()
    }
  }, [])

  return null
}
