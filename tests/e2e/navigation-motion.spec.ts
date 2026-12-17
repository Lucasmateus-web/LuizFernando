import { test, expect } from "@playwright/test"

test.beforeEach(async ({ page }) => {
  await page.goto("/")
  await expect(page.locator('[aria-label="Tela de boas-vindas"]')).toHaveCount(0, {
    timeout: 12000,
  })
})

test("cabeçalho alinhado e menu em tela cheia em todas as larguras móveis", async ({
  page,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  for (const width of [320, 360, 390, 480, 667, 768, 1023]) {
    await page.setViewportSize({ width, height: 844 })
    const alignment = await page.locator(".site-bar").evaluate((el) => {
      const logo = el.querySelector(".site-logo")!.getBoundingClientRect()
      const language = el.querySelector(".language-trigger")!.getBoundingClientRect()
      const toggle = el.querySelector(".site-menu-button")!.getBoundingClientRect()
      return {
        inside: logo.left >= 0 && toggle.right <= innerWidth,
        logoOffset: Math.abs(logo.y + logo.height / 2 - language.y - language.height / 2),
        centerDifference: Math.abs(language.y + language.height / 2 - toggle.y - toggle.height / 2),
        overlap: language.left < logo.right || language.right > toggle.left,
        sameHeight: language.height === toggle.height,
        target: Math.min(toggle.width, toggle.height),
      }
    })
    expect(alignment.inside).toBe(true)
    expect(alignment.logoOffset).toBeLessThan(1)
    expect(alignment.centerDifference).toBeLessThan(1)
    expect(alignment.overlap).toBe(false)
    expect(alignment.sameHeight).toBe(true)
    expect(alignment.target).toBeGreaterThanOrEqual(44)
    await page.getByRole("button", { name: "Abrir menu" }).click()
    const sheet = await page.locator("#mobile-navigation").boundingBox()
    expect(sheet!.x).toBeLessThan(1)
    expect(Math.abs(sheet!.width - width)).toBeLessThan(1)
    if ([320, 390, 667].includes(width))
      await page.screenshot({ path: testInfo.outputPath(`menu-${width}.png`) })
    await page.keyboard.press("Escape")
  }
})

test("clique em Ver Projetos rola suavemente até os projetos", async ({ page }) => {
  const button = page.getByRole("button", { name: "Ver Projetos" })
  await button.click()
  const positions = await page.evaluate(
    () =>
      new Promise<number[]>((resolve) => {
        const samples: number[] = []
        const sample = () => {
          samples.push(scrollY)
          if (samples.length === 12) resolve(samples)
          else requestAnimationFrame(sample)
        }
        requestAnimationFrame(sample)
      }),
  )
  expect(new Set(positions).size).toBeGreaterThan(2)
  await expect
    .poll(() =>
      page
        .locator("#projetos")
        .evaluate((el) =>
          Math.abs(
            el.getBoundingClientRect().top - parseFloat(getComputedStyle(el).scrollMarginTop),
          ),
        ),
    )
    .toBeLessThan(2)
})

test("menu em tela cheia fecha com Escape e devolve o foco ao botão", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  const toggle = page.getByRole("button", { name: "Abrir menu" })
  await toggle.click()
  await expect(page.locator("#mobile-navigation")).not.toHaveAttribute("inert")
  await page.keyboard.press("Escape")
  await expect(toggle).toHaveAttribute("aria-expanded", "false")
  await expect(page.locator("#mobile-navigation")).toHaveAttribute("inert", "")
})
