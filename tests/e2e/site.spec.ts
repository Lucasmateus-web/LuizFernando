import { test, expect, type Page } from "@playwright/test"

const ignorable = (text: string) => /_vercel\/insights/.test(text)

const collectErrors = (page: Page) => {
  const errors: string[] = []
  page.on("pageerror", (error) => errors.push(error.message))
  page.on("console", (message) => {
    const isResourceError = message.text().startsWith("Failed to load resource")
    if (message.type() === "error" && !isResourceError) errors.push(message.text())
  })
  page.on("response", (response) => {
    if (response.status() >= 400 && !ignorable(response.url()))
      errors.push(`${response.status()} ${response.url()}`)
  })
  return errors
}

test("home renders its institutional content without console errors", async ({ page }) => {
  const errors = collectErrors(page)
  await page.goto("/")
  await expect(page.locator("h1")).toContainText("CONS.TREIN")
  await expect(page.locator("h1")).toContainText("Segurança que")
  await expect(page.locator("header .brand img")).toHaveAttribute("src", /logo-compact\.svg/)
  for (const id of ["carrossel", "sobre", "projetos", "contato"]) {
    await expect(page.locator(`#${id}`)).toBeAttached()
  }
  await expect(page.locator(".service-row")).toHaveCount(8)
  await expect(page.locator(".work")).toHaveCount(6)
  await expect(page.locator(".partner")).toHaveCount(6)
  await expect(page.locator('#contato a[href^="mailto:"]')).toHaveText(
    "fernandoconstrein@gmail.com",
  )
  await expect(page.locator('#contato a[href^="tel:"]')).toHaveText("(81) 99732-6825")
  expect(errors).toEqual([])
})

test("unverified indicators are not shown", async ({ page }) => {
  await page.goto("/")
  await expect(page.locator("[data-counter]")).toHaveCount(0)
  await expect(page.getByText(/Empresas Atendidas/)).toHaveCount(0)
})

test("footer shows the brand and the development credit", async ({ page }) => {
  await page.goto("/")
  await expect(page.locator("footer")).toContainText("CONS.TREIN. Todos os direitos reservados.")
  await expect(page.locator("footer")).toContainText("FluxCode")
  await expect(page.locator("footer")).not.toContainText("LF Treinamentos")
})

test("desktop navigation scrolls to sections", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/")
  await expect(page.locator("html")).toHaveClass(/lenis/)
  await page.locator('.nav a[href="#sobre"]').click()
  await expect
    .poll(() => page.evaluate(() => document.querySelector("#sobre")!.getBoundingClientRect().top))
    .toBeLessThan(200)
  await expect(page.locator('.nav a[href="#sobre"]')).toHaveAttribute("aria-current", "true")
})

test("contact form validates, then builds the WhatsApp and e-mail messages", async ({ page }) => {
  await page.goto("/")
  await page.locator("#contact-name").scrollIntoViewIfNeeded()
  await page.getByRole("button", { name: "Enviar pelo WhatsApp" }).click()
  await expect(page.locator("#contact-name-error")).toBeVisible()
  await expect(page.locator("#contact-phone-error")).toBeVisible()
  await expect(page.locator("#contact-training-error")).toBeVisible()
  await expect(page.locator("#contact-name")).toBeFocused()

  await page.locator("#contact-name").fill("Maria Souza")
  await page.locator("#contact-company").fill("Empresa Teste")
  await page.locator("#contact-phone").fill("(81) 98888-7777")
  await page.locator("#contact-email").fill("maria@empresa.com")
  await page.locator("#contact-training").selectOption({ index: 1 })
  await page.locator("#contact-participants").fill("12")
  await page.locator("#contact-message").fill("Turma em março.")

  await page.evaluate(() => {
    const opened: string[] = []
    ;(window as unknown as { __opened: string[] }).__opened = opened
    window.open = (url) => {
      opened.push(String(url))
      return null
    }
  })
  await page.getByRole("button", { name: "Enviar pelo WhatsApp" }).click()
  const [rawUrl] = await page.evaluate(() => (window as unknown as { __opened: string[] }).__opened)
  const url = decodeURIComponent(rawUrl)
  expect(url).toContain("wa.me/message/RBCBHOUJAPTME1")
  expect(url).toContain("Maria Souza (Empresa Teste)")
  expect(url).toContain("Participantes previstos: 12")
  await expect(page.getByRole("status")).toContainText("WhatsApp")
})

test("project dialog opens, traps focus and closes with Escape", async ({ page }) => {
  await page.goto("/")
  await page.locator(".work").first().click()
  const dialog = page.getByRole("dialog")
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole("link", { name: /treinamento/i })).toHaveAttribute("href", /wa\.me/)
  await page.keyboard.press("Escape")
  await expect(dialog).toHaveCount(0)
})

test("language switcher translates the page and remembers the choice", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/")
  await page.getByRole("button", { name: /Idioma/ }).click()
  await page.getByRole("menuitemradio", { name: "English" }).click()
  await expect(page.locator("html")).toHaveAttribute("lang", "en")
  await expect(page.locator("h1")).toContainText("Safety that")
  await page.reload()
  await expect(page.locator("html")).toHaveAttribute("lang", "en")
})

for (const width of [320, 390, 768, 1024, 1440, 1920]) {
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto("/")
    await page.waitForTimeout(500)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    if (width < 1024) {
      const toggle = page.getByRole("button", { name: "Abrir menu" })
      await toggle.click()
      await expect(page.locator("#mobile-navigation")).toHaveAttribute("data-open", "true")
      await page.locator('#mobile-navigation a[href="#projetos"]').click()
      await expect(page.getByRole("button", { name: "Abrir menu" })).toHaveAttribute(
        "aria-expanded",
        "false",
      )
    }
  })
}

test.describe("prefers-reduced-motion", () => {
  test.use({ reducedMotion: "reduce" })

  test("content is visible immediately and no video autoplays", async ({ page }) => {
    await page.goto("/")
    await expect(page.locator("html")).not.toHaveClass(/motion/)
    await expect(page.locator(".work").first()).toBeVisible()
    expect(await page.locator("video").count()).toBe(0)
    const opacity = await page
      .locator(".work")
      .first()
      .evaluate((element) => getComputedStyle(element).opacity)
    expect(opacity).toBe("1")
  })
})
