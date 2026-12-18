import { test, expect } from "@playwright/test"

test("navegação aponta para seções existentes e hero mantém a identidade", async ({ page }) => {
  await page.goto("/")
  await expect(page.getByRole("region", { name: "Tela de boas-vindas" })).toHaveCount(0, {
    timeout: 12000,
  })
  await expect(page.locator("h1")).toHaveText("Quem treina na prática responde na emergência.")
  await expect(page.locator(".original-hero video")).toHaveCount(2)
  const hrefs = await page
    .locator('header a[href^="#"], footer a[href^="#"]')
    .evaluateAll((links) =>
      links.map((link) => link.getAttribute("href")!).filter((href) => href !== "#"),
    )
  for (const href of new Set(hrefs)) await expect(page.locator(href)).toHaveCount(1)
})

test("vidro oferece superfície opaca com redução de transparência", async ({ page }) => {
  const client = await page.context().newCDPSession(page)
  await client.send("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-transparency", value: "reduce" }],
  })
  await page.goto("/")
  await expect(page.getByRole("region", { name: "Tela de boas-vindas" })).toHaveCount(0, {
    timeout: 12000,
  })
  const material = await page
    .locator(".site-bar")
    .first()
    .evaluate((el) => ({
      blur: getComputedStyle(el).backdropFilter,
      color: getComputedStyle(el).backgroundColor,
    }))
  expect(material.blur).toBe("none")
  expect(material.color).toMatch(/^rgb\(/)
  await expect(page.locator(".glass-action-brand").first()).toBeVisible()
})

test("movimento reduzido e foco visível preservam os controles", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/")
  await expect(page.getByRole("region", { name: "Tela de boas-vindas" })).toHaveCount(0, {
    timeout: 12000,
  })
  const button = page.getByRole("button", { name: "Ver Projetos" })
  await button.focus()
  await expect(button).toBeFocused()
  expect(await button.evaluate((el) => getComputedStyle(el).outlineStyle)).not.toBe("none")
  await expect(page.locator(".hero-video.is-active")).toHaveJSProperty("paused", true)
  await page.keyboard.press("Enter")
  await expect(page.locator("#projetos")).toBeInViewport()
})

test("desfoque fica restrito ao menu flutuante e ao painel de estatísticas", async ({ page }) => {
  await page.goto("/")
  const bar = page.locator(".site-bar").first()
  expect(await bar.evaluate((el) => getComputedStyle(el).backdropFilter)).toContain("blur")
  for (const selector of [".glass-project-caption", ".glass-panel", ".glass-stats"]) {
    const blur = await page
      .locator(selector)
      .first()
      .evaluate((el) => getComputedStyle(el).backdropFilter)
    expect(blur).toBe(selector === ".glass-stats" ? "blur(8px)" : "none")
  }
})
