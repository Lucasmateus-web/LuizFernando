import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Lenis from "lenis"

const EASE = "power3.out"

const queryAll = <T extends HTMLElement>(selector: string) => gsap.utils.toArray<T>(selector)

/** Reveals everything marked with [data-reveal], staggering items that enter together. */
const setupReveals = () => {
  ScrollTrigger.batch("[data-reveal]", {
    start: "top 90%",
    once: true,
    onEnter: (items) =>
      gsap.to(items, { opacity: 1, y: 0, duration: 1, ease: EASE, stagger: 0.09, overwrite: true }),
  })

  for (const heading of queryAll("[data-mask]")) {
    const lines = heading.querySelectorAll(".mask-in")
    gsap.to(lines, {
      yPercent: 0,
      y: 0,
      duration: 1.15,
      ease: "power4.out",
      stagger: 0.1,
      scrollTrigger: { trigger: heading, start: "top 92%", once: true },
    })
  }

  for (const frame of queryAll("[data-clip]")) {
    const image = frame.querySelector("img")
    gsap.fromTo(
      frame,
      { clipPath: "inset(0% 0% 100% 0%)" },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 1.3,
        ease: "power4.inOut",
        scrollTrigger: { trigger: frame, start: "top 90%", once: true },
      },
    )
    if (image)
      gsap.fromTo(
        image,
        { scale: 1.25 },
        {
          scale: 1,
          duration: 1.8,
          ease: EASE,
          scrollTrigger: { trigger: frame, start: "top 90%", once: true },
        },
      )
  }
}

/** Horizontal rules (e.g. the footer highlight) draw themselves from the left. */
const setupLines = () => {
  for (const line of queryAll("[data-line]")) {
    gsap.to(line, {
      scaleX: 1,
      duration: 1.6,
      ease: "power3.inOut",
      scrollTrigger: { trigger: line, start: "top 92%", once: true },
    })
  }
}

/** Page progress hairline inside the header: one scrubbed tween, no layout reads. */
const setupProgress = () => {
  const bar = document.querySelector<HTMLElement>("[data-scroll-progress]")
  if (!bar) return
  gsap.to(bar, {
    scaleX: 1,
    ease: "none",
    scrollTrigger: {
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.3,
    },
  })
}

/** Desktop-only depth: images drift slightly slower than the page. */
const setupParallax = () => {
  for (const image of queryAll("[data-parallax]")) {
    const frame = image.closest<HTMLElement>("[data-parallax-frame]") ?? image.parentElement
    const amount = Number(image.dataset.parallax) || 8
    gsap.fromTo(
      image,
      { yPercent: -amount },
      {
        yPercent: amount,
        ease: "none",
        scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
      },
    )
  }

  const heroCopy = document.querySelector<HTMLElement>("[data-hero-copy]")
  const hero = document.querySelector<HTMLElement>("[data-hero]")
  if (heroCopy && hero)
    gsap.to(heroCopy, {
      yPercent: -14,
      opacity: 0.15,
      ease: "none",
      scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
    })
}


/** Starts scroll motion and returns its teardown. Loaded on demand, off the critical path. */
export function startMotion(): (() => void) | undefined {
  {
    const root = document.documentElement
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (reduced.matches) {
      root.classList.remove("motion")
      return undefined
    }

    gsap.registerPlugin(ScrollTrigger)
    const desktop = window.matchMedia("(min-width: 1024px)").matches
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches

    let lenis: Lenis | undefined
    let tick: ((time: number) => void) | undefined
    let onAnchorClick: ((event: MouseEvent) => void) | undefined

    if (finePointer) {
      lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.95 })
      lenis.on("scroll", ScrollTrigger.update)
      tick = (time) => lenis?.raf(time * 1000)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)

      onAnchorClick = (event) => {
        const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')
        if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey) return
        const hash = link.getAttribute("href") ?? "#"
        const target = hash === "#" ? 0 : document.getElementById(hash.slice(1))
        if (target === null) return
        event.preventDefault()
        // Lenis already honours the CSS scroll-padding-top that clears the fixed header.
        lenis?.scrollTo(target, { duration: 1.4 })
      }
      document.addEventListener("click", onAnchorClick)
    }

    const context = gsap.context(() => {
      setupReveals()
      setupLines()
      setupProgress()
      if (desktop) {
        setupParallax()
      }
    })

    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener("load", refresh)
    document.fonts?.ready.then(refresh)

    // Overlays (dialog, mobile menu) lock the page: pause smooth scrolling while they are open.
    const lock = new MutationObserver(() => {
      if (document.body.style.overflow === "hidden") lenis?.stop()
      else lenis?.start()
    })
    lock.observe(document.body, { attributes: true, attributeFilter: ["style"] })

    return () => {
      lock.disconnect()
      window.removeEventListener("load", refresh)
      if (onAnchorClick) document.removeEventListener("click", onAnchorClick)
      if (tick) gsap.ticker.remove(tick)
      context.revert()
      lenis?.destroy()
    }
  }
}
