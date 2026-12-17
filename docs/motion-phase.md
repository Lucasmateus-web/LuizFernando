# Fase Extra — Motion

- Engine: GSAP 3.15 (ScrollTrigger, SplitText, DrawSVGPlugin, ScrambleTextPlugin) + Lenis. No Motion / React Spring added.
- New dependencies: `embla-carousel-react` and `embla-carousel-autoplay` 8.6.0 (MIT).
- Trainings: Embla carousel (drag/swipe, arrows, dots, keyboard, animated progress, autoplay with pause button; stops on interaction, hover, hidden tab, off-screen, reduced motion). Category tag uses ScrambleText.
- Text: SplitText line-mask reveal on ledes and footer claim. Footer: DrawSVG ruler, staggered links, animated underlines.
- Hero: cinematic image reveal (CSS) + scroll-scrubbed scale/parallax (desktop). Magnetic effect on primary buttons only (fine pointer).
- Consulted for ideas only: React Bits (MIT + Commons Clause), Motion Primitives, Magic UI. Not available in this session: Context7 MCP, 21st.dev MCP.
- Results: Lighthouse mobile 96 / a11y 100 / BP 96 / SEO 100 (LCP 1.0 s, CLS 0); 17/17 Playwright tests.
