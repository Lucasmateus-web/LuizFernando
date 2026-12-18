import { expect, test, type Page } from "@playwright/test"

const open = async (page: Page, width = 1440, height = 900) => {
  await page.addInitScript(() => sessionStorage.setItem("constrein-welcome-seen", "1"))
  await page.setViewportSize({ width, height })
  await page.goto("/")
  await expect(page.locator("h1")).toBeVisible()
}

test("dropdown de serviços: mouse, teclado, Esc e destino", async ({ page }) => {
  await open(page)
  const panel = page.locator(".services-panel")
  await expect(panel).toBeHidden()
  await page.locator(".services-root .site-nav-link").hover()
  await expect(panel).toBeVisible()
  await expect(panel.locator("a.services-item")).toHaveCount(8)
  await page.mouse.move(700, 800)
  await expect(panel).toBeHidden()

  const toggle = page.locator(".services-toggle")
  await toggle.focus()
  await page.keyboard.press("Enter")
  await expect(toggle).toHaveAttribute("aria-expanded", "true")
  await page.keyboard.press("ArrowDown")
  await expect(panel.locator("a.services-item").first()).toBeFocused()
  await page.keyboard.press("ArrowDown")
  await expect(panel.locator("a.services-item").nth(1)).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(panel).toBeHidden()
  await expect(toggle).toBeFocused()

  await toggle.click()
  await panel.getByRole("link", { name: /Trabalho em altura/ }).click()
  await expect(page.locator("#servico-nr-35")).toBeInViewport()
  await expect(page.locator("#servico-nr-35")).toHaveAttribute("data-active", "true")
})

test("indicador do menu desliza até a seção ativa", async ({ page }) => {
  await open(page)
  const indicator = page.locator(".site-nav-indicator")
  const first = await indicator.evaluate((el) => el.getBoundingClientRect().x)
  await page.locator('.site-nav a[href="#sobre"]').click()
  await expect(page.locator('.site-nav a[href="#sobre"]')).toHaveAttribute("aria-current", "page")
  await expect
    .poll(async () => indicator.evaluate((el) => el.getBoundingClientRect().x))
    .toBeGreaterThan(first + 40)
})

test("régua de scroll: aparece, acompanha o progresso e volta ao topo", async ({ page }) => {
  await open(page)
  const rail = page.locator(".scroll-rail")
  await expect(rail).toHaveAttribute("data-visible", "false")
  await page.evaluate(() => scrollTo(0, 600))
  await expect(rail).toHaveAttribute("data-visible", "true")
  const middle = Number(await rail.evaluate((el) => el.style.getPropertyValue("--p")))
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight))
  await expect
    .poll(async () => Number(await rail.evaluate((el) => el.style.getPropertyValue("--p"))))
    .toBeGreaterThan(0.98)
  expect(middle).toBeGreaterThan(0)
  expect(middle).toBeLessThan(0.3)
  // Native scrollbar stays: the document still scrolls normally.
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).overflowY)).not.toBe(
    "hidden",
  )
  await rail.getByRole("button", { name: "Voltar ao topo" }).click()
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)
})

test("indicação de rolagem no hero leva aos serviços", async ({ page }) => {
  await open(page)
  const cue = page.locator(".hero-cue")
  await expect(cue).toBeVisible()
  await expect(cue).toContainText("Role para explorar")
  await cue.click()
  await expect(page.locator("#servicos")).toBeInViewport()
})

test("serviços em desktop: foto fixa troca conforme a rolagem; em celular vira lista", async ({
  page,
}) => {
  await open(page)
  const pin = page.locator(".svc-pin")
  await page.locator("#servico-nr-33").scrollIntoViewIfNeeded()
  await page.evaluate(() =>
    document.getElementById("servico-nr-33")!.scrollIntoView({ block: "center" }),
  )
  await expect(page.locator(".svc-shot[data-current='true']")).toHaveCount(1)
  await expect(page.locator(".svc-frame-count")).toHaveText("03 / 08")
  await expect(pin).toBeInViewport()
  const top = (await pin.boundingBox())!.y
  await page.evaluate(() =>
    document.getElementById("servico-nr-35")!.scrollIntoView({ block: "center" }),
  )
  await expect(page.locator(".svc-frame-count")).toHaveText("04 / 08")
  expect(Math.abs((await pin.boundingBox())!.y - top)).toBeLessThan(2)

  await page.setViewportSize({ width: 390, height: 844 })
  await expect(pin).toBeHidden()
  await expect(page.locator(".svc-step-photo").first()).toBeVisible()
})

test("menu mobile: hambúrguer vira X, numeração, trava o scroll e fecha", async ({ page }) => {
  await open(page, 390, 844)
  const button = page.locator(".site-menu-button")
  await button.click()
  await expect(button).toHaveAttribute("aria-expanded", "true")
  await expect(page.locator(".site-sheet-num").first()).toHaveText("01")
  expect(await page.evaluate(() => document.body.style.overflow)).toBe("hidden")
  const bars = await page
    .locator(".burger i")
    .evaluateAll((items) => items.map((item) => getComputedStyle(item).transform))
  expect(bars[0]).not.toBe("none")
  expect(bars[2]).not.toBe("none")
  await expect(page.locator(".site-sheet-social a")).toHaveCount(3)
  await page.keyboard.press("Escape")
  await expect(button).toHaveAttribute("aria-expanded", "false")
  expect(await page.evaluate(() => document.body.style.overflow)).toBe("")
  await button.click()
  await page.locator('.site-sheet-link[href="#projetos"]').click()
  await expect(button).toHaveAttribute("aria-expanded", "false")
  await expect(page.locator("#projetos")).toBeInViewport()
})

test("movimento reduzido: sem parallax e sem animação de ícones", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await open(page)
  await page.evaluate(() => document.getElementById("sobre")!.scrollIntoView())
  await page.waitForTimeout(300)
  const shifted = await page
    .locator("[data-parallax]")
    .evaluateAll((items) => items.filter((item) => (item as HTMLElement).style.translate).length)
  expect(shifted).toBe(0)
  await page.evaluate(() =>
    document.getElementById("servico-nr-20")!.scrollIntoView({ block: "center" }),
  )
  const animation = await page
    .locator(".svc-icon--flame svg")
    .first()
    .evaluate((el) => getComputedStyle(el).animationName)
  expect(animation).toBe("none")
})

test("sem erros de console ao percorrer a página (exceto analytics local)", async ({ page }) => {
  const errors: string[] = []
  page.on("pageerror", (error) => errors.push(String(error)))
  page.on("console", (message) => {
    if (message.type() === "error" && !/Failed to load resource/.test(message.text()))
      errors.push(message.text())
  })
  await open(page)
  for (const y of [800, 2200, 4200, 6400, 9000]) {
    await page.evaluate((v) => scrollTo(0, v), y)
    await page.waitForTimeout(250)
  }
  expect(errors).toEqual([])
})
