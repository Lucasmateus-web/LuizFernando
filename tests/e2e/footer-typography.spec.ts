import { test, expect, type Page } from "@playwright/test"
import { contact, whatsappTrainingUrl } from "../../src/shared/config/contact"

const skipWelcome = async (page: Page) =>
  page.addInitScript(() => sessionStorage.setItem("constrein-welcome-seen", "1"))

const scrollToEnd = (page: Page, offset = 0) =>
  page.evaluate(
    (back) =>
      scrollTo({
        top: document.documentElement.scrollHeight - innerHeight - back,
        behavior: "instant",
      }),
    offset,
  )

test("Manrope nos títulos; Inter nos textos e na interface", async ({ page }) => {
  await skipWelcome(page)
  await page.goto("/")
  const families = async (selector: string) =>
    page
      .locator(selector)
      .first()
      .evaluate((el) => getComputedStyle(el).fontFamily)
  for (const selector of ["h1", ".project-card h3", "#sobre h2", ".tcard h3", ".site-footer h3"])
    expect(await families(selector), selector).toMatch(/^Manrope/)
  for (const selector of [
    "body",
    ".hero-lead",
    ".site-nav-link",
    ".site-cta",
    ".language-trigger",
    ".hero .btn",
    ".hero-topics a",
    "#sobre p",
    ".tcard p",
    ".ft-link",
    ".ft-button",
  ])
    expect(await families(selector), selector).toMatch(/^Inter/)
  const fonts = await page.evaluate(async () => {
    await document.fonts.ready
    return Array.from(document.fonts).map((face) => face.family.replaceAll('"', ""))
  })
  expect([...new Set(fonts)].sort()).toEqual(["Inter", "Manrope"])
  await page.locator(".language-trigger").click()
  expect(await families('[role="menuitemradio"]')).toMatch(/^Inter/)
  await page.keyboard.press("Escape")
  await page.locator(".project-card").first().scrollIntoViewIfNeeded()
  await page.locator(".project-card").first().click()
  expect(await families('[role="dialog"] h3')).toMatch(/^Manrope/)
  expect(await families('[role="dialog"] .gallery-counter')).toMatch(/^Inter/)
  // Weights stay inside the agreed scale.
  const weights = await page.evaluate(() => {
    const found = new Set<number>()
    for (const el of document.querySelectorAll("body *"))
      if (el.childNodes.length && el.textContent?.trim())
        found.add(Number(getComputedStyle(el).fontWeight))
    return [...found].sort()
  })
  for (const weight of weights) expect([400, 500, 600, 700, 800]).toContain(weight)
})

test("rodapé fixo atrás do conteúdo é revelado pela rolagem (desktop)", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await skipWelcome(page)
  await page.goto("/")
  const wrapper = page.locator(".site-reveal")
  await expect(wrapper).toHaveAttribute("data-footer-mode", "sticky")
  const footer = page.locator(".site-footer")
  await expect(footer).toHaveCSS("position", "sticky")
  // Far from the end, the footer waits behind the content (nothing of it is on top).
  await page.evaluate(() => scrollTo({ top: 1500, behavior: "instant" }))
  expect(
    await page.evaluate(() => {
      const box = document.querySelector(".site-footer")!.getBoundingClientRect()
      const top = document.elementFromPoint(innerWidth / 2, box.top + 80)
      return !!top && !top.closest(".site-footer")
    }),
  ).toBe(true)
  await expect(footer).toHaveAttribute("data-reveal", "out")
  // Part of the footer is uncovered while the content scrolls away.
  await scrollToEnd(page, 220)
  await expect(footer).toHaveAttribute("data-reveal", "in")
  await scrollToEnd(page)
  await expect(page.getByRole("heading", { name: "Vamos trabalhar juntos?" })).toBeInViewport()
  await expect(page.locator(".footer-bottom")).toBeInViewport()
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  for (const item of await page.locator(".ft-item").all())
    await expect(item).toHaveCSS("opacity", "1")
})

test("rodapé: dados reais, CTA, âncora Contato e voltar ao topo", async ({ page }) => {
  await skipWelcome(page)
  await page.goto("/")
  await page.getByRole("link", { name: "Contato" }).first().click()
  await expect
    .poll(() =>
      page.evaluate(() => scrollY + innerHeight >= document.documentElement.scrollHeight - 4),
    )
    .toBe(true)
  const footer = page.locator(".site-footer")
  await expect(footer.getByRole("link", { name: /Entre em contato/ })).toHaveAttribute(
    "href",
    whatsappTrainingUrl,
  )
  await expect(footer.locator(`a[href="mailto:${contact.email}"]`)).toBeVisible()
  await expect(footer.locator(`a[href^="tel:"]`)).toContainText(contact.phone)
  await expect(footer.locator(`a[href="${contact.instagram}"]`)).toBeVisible()
  await expect(footer.locator(`a[href="${contact.linkedin}"]`)).toBeVisible()
  await expect(footer.getByRole("img", { name: "CONS.TREIN" })).toBeVisible()
  await expect(footer.getByText("Recife, Pernambuco — Brasil")).toBeVisible()
  await footer.getByRole("link", { name: "Voltar ao topo" }).click()
  await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThan(5)
})

test("rodapé: o foco do teclado descobre o rodapé fixo", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await skipWelcome(page)
  await page.goto("/")
  await expect(page.locator(".site-reveal")).toHaveAttribute("data-footer-mode", "sticky")
  await page.locator(".ft-link").first().focus()
  await expect(page.locator(".ft-link").first()).toBeInViewport({ ratio: 1 })
  expect(
    await page.evaluate(() => {
      const link = document.querySelector(".ft-link")!.getBoundingClientRect()
      const top = document.elementFromPoint(link.x + 4, link.y + link.height / 2)
      return !!top?.closest(".site-footer")
    }),
  ).toBe(true)
})

for (const size of [
  { width: 390, height: 844 },
  { width: 820, height: 1180 },
  { width: 1024, height: 700 },
  { width: 1920, height: 1080 },
]) {
  test(`rodapé sem estouro e totalmente visível em ${size.width}×${size.height}`, async ({
    page,
  }) => {
    await page.setViewportSize(size)
    await skipWelcome(page)
    await page.goto("/")
    await scrollToEnd(page)
    await expect(page.locator(".footer-bottom")).toBeInViewport()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    const cutOff = await page.locator(".site-footer").evaluate((el) =>
      Array.from(el.querySelectorAll("a, button, h2, h3")).some((node) => {
        const box = node.getBoundingClientRect()
        return box.left < -1 || box.right > innerWidth + 1
      }),
    )
    expect(cutOff).toBe(false)
    for (const link of await page.locator(".site-footer .ft-link, .ft-button, .ft-top").all()) {
      const box = await link.boundingBox()
      expect(box!.height).toBeGreaterThanOrEqual(44)
    }
  })
}

test("movimento reduzido: rodapé comum, conteúdo visível e sem transições", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/")
  await expect(page.locator(".site-reveal")).toHaveAttribute("data-footer-mode", "flow")
  await expect(page.locator(".site-footer")).toHaveCSS("position", "relative")
  await scrollToEnd(page)
  for (const item of await page.locator(".ft-item").all()) {
    await expect(item).toHaveCSS("opacity", "1")
    await expect(item).toHaveCSS("transition-duration", "0s")
  }
})
