import { test, expect, type Page } from "@playwright/test"
import { heroSlides } from "../../src/features/home/data/hero"

const skipWelcome = (page: Page) =>
  page.addInitScript(() => sessionStorage.setItem("constrein-welcome-seen", "1"))

const activeIndex = (page: Page) =>
  page
    .locator(".hero-slide")
    .evaluateAll((slides) => slides.findIndex((s) => s.classList.contains("is-active")))

test.beforeEach(async ({ page }) => {
  await skipWelcome(page)
})

test("hero mostra fotografias reais com título institucional fixo", async ({ page }) => {
  await page.goto("/")
  await expect(page.locator("h1")).toHaveText("Quem treina na prática responde na emergência.")
  await expect(page.locator(".hero video")).toHaveCount(0)
  await expect(page.locator(".hero-slide.is-active img")).toBeVisible()
  expect(await activeIndex(page)).toBe(0)
  // First photo is the LCP candidate: eager + high priority.
  const first = page.locator(".hero-slide.is-active img")
  await expect(first).toHaveAttribute("fetchpriority", "high")
  await expect(first).not.toHaveAttribute("loading", "lazy")
  await expect(page.locator(".hero-dot")).toHaveCount(heroSlides.length)
})

test("troca automática a cada 10 segundos sem mudar o texto", async ({ page }) => {
  await page.clock.install()
  await page.goto("/")
  const title = await page.locator("h1").innerText()
  await expect(page.locator(".hero-slide.is-active")).toHaveCount(1)
  await expect(page.locator(".hero")).toHaveAttribute("data-playing", "true")
  // Advance in one-second steps: hydration may finish a moment after the clock starts.
  let elapsed = 0
  while ((await activeIndex(page)) === 0 && elapsed < 16_000) {
    await page.clock.runFor(1_000)
    elapsed += 1_000
    await page.waitForTimeout(30)
  }
  expect(await activeIndex(page)).toBe(1)
  expect(elapsed).toBeGreaterThanOrEqual(9_000)
  expect(elapsed).toBeLessThanOrEqual(14_000)
  expect(await page.locator("h1").innerText()).toBe(title)
})

test("controles avançam, voltam e pausam", async ({ page }) => {
  await page.goto("/")
  await page.getByRole("button", { name: "Próxima fotografia" }).click()
  await expect.poll(() => activeIndex(page)).toBe(1)
  await page.getByRole("button", { name: "Fotografia anterior" }).click()
  await expect.poll(() => activeIndex(page)).toBe(0)
  await page.getByRole("button", { name: "Fotografia anterior" }).click()
  await expect.poll(() => activeIndex(page)).toBe(heroSlides.length - 1)
  await page.getByRole("button", { name: "Fotografia 3" }).click()
  await expect.poll(() => activeIndex(page)).toBe(2)
  const pause = page.getByRole("button", { name: "Pausar fotografias" })
  await pause.click()
  await expect(page.locator(".hero")).toHaveAttribute("data-playing", "false")
  await expect(page.getByRole("button", { name: "Reproduzir fotografias" })).toHaveAttribute(
    "aria-pressed",
    "true",
  )
})

test("rotação para com foco no teclado e com o mouse", async ({ page }) => {
  await page.goto("/")
  await expect(page.locator(".hero")).toHaveAttribute("data-playing", "true")
  await page.getByRole("button", { name: "Próxima fotografia" }).focus()
  await expect(page.locator(".hero")).toHaveAttribute("data-playing", "false")
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
  await expect(page.locator(".hero")).toHaveAttribute("data-playing", "true")
  await page.mouse.move(400, 300)
  await expect(page.locator(".hero")).toHaveAttribute("data-playing", "false")
})

test("movimento reduzido não troca fotografias sozinho", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.clock.install()
  await page.goto("/")
  await expect(page.locator(".hero")).toHaveAttribute("data-playing", "false")
  await page.clock.runFor(25_000)
  expect(await activeIndex(page)).toBe(0)
  await page.getByRole("button", { name: "Próxima fotografia" }).click()
  await expect.poll(() => activeIndex(page)).toBe(1)
})

test("botões têm foco visível, alvo de toque de 44px e funcionam", async ({ page }) => {
  await page.goto("/")
  const buttons = page.locator(".hero .btn, .hero-control")
  const count = await buttons.count()
  expect(count).toBeGreaterThanOrEqual(5)
  for (let i = 0; i < count; i++) {
    const box = await buttons.nth(i).boundingBox()
    expect(box!.height, `botão ${i}`).toBeGreaterThanOrEqual(43.5)
  }
  const secondary = page.getByRole("link", { name: "Ver Projetos" })
  await secondary.focus()
  const ring = await secondary.evaluate((el) => {
    const style = getComputedStyle(el)
    return style.outlineStyle !== "none" || style.boxShadow !== "none"
  })
  expect(ring).toBe(true)
  await page.keyboard.press("Enter")
  await expect(page.locator("#projetos")).toBeInViewport()
})

test("cabeçalho transparente no topo e grafite após rolar", async ({ page }) => {
  await page.goto("/")
  const header = page.locator(".site-header")
  const veil = () => header.evaluate((el) => getComputedStyle(el, "::after").opacity)
  expect(await veil()).toBe("0")
  await page.mouse.wheel(0, 700)
  await expect.poll(veil).toBe("1")
})

test("só a primeira fotografia e a seguinte são baixadas ao abrir", async ({ page }) => {
  const photos: string[] = []
  page.on("request", (req) => {
    if (req.url().includes("/_next/image") && req.url().includes("hero")) photos.push(req.url())
  })
  await page.goto("/")
  await page.waitForTimeout(2500)
  const distinct = new Set(photos.map((url) => decodeURIComponent(url).match(/fotos\/[\w-]+/)?.[0]))
  expect(distinct.size).toBeLessThanOrEqual(3)
  expect(photos.every((url) => /\.(avif|webp)|w=/.test(url))).toBe(true)
})
