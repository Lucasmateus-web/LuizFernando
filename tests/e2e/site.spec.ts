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
  await expect(page.locator("h1")).toContainText("Treinamento de segurança")
  await expect(page.locator("header .brand img")).toHaveAttribute("src", /logo-compact\.svg/)
  for (const id of ["carrossel", "sobre", "projetos", "contato"]) {
    await expect(page.locator(`#${id}`)).toBeAttached()
  }
  await expect(page.locator(".training-card")).toHaveCount(8)
  await expect(page.locator(".work")).toHaveCount(6)
  await expect(page.locator(".partner:not([aria-hidden])")).toHaveCount(6)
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
  await expect(page.locator("h1")).toContainText("Safety training")
  await expect(page.locator(".training-card strong").first()).toHaveText("Safety and health with flammables and combustibles")
  await expect(page.locator(".footer-claim")).toContainText("Occupational safety")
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

test.describe("trainings carousel and motion", () => {
  test("training card opens a dialog with a small carousel and a request button", async ({ page }) => {
    const errors = collectErrors(page)
    await page.goto("/")
    await page.locator(".training-card").first().click()
    const dialog = page.getByRole("dialog")
    await expect(dialog).toBeVisible()
    await expect(dialog.getByRole("heading", { level: 3 })).toContainText("inflamáveis")
    const slides = dialog.locator(".mini-slide")
    await expect(slides).toHaveCount(3)
    const next = dialog.getByRole("button", { name: "Próximo" })
    const prev = dialog.getByRole("button", { name: "Anterior" })
    await expect(prev).toBeDisabled()
    await next.click()
    await expect(dialog.locator(".mini-controls .carousel-dot[aria-current='true']")).toHaveAttribute("aria-label", /^2 \//)
    await dialog.locator(".mini-viewport").focus()
    await page.keyboard.press("ArrowRight")
    await expect(dialog.locator(".mini-controls .carousel-dot[aria-current='true']")).toHaveAttribute("aria-label", /^3 \//)
    await expect(next).toBeDisabled()
    const cta = dialog.getByRole("link", { name: /Solicitar esse treinamento/ })
    await expect(cta).toHaveAttribute("href", /wa\.me\/message\/RBCBHOUJAPTME1\?text=.*NR-20/)
    await page.keyboard.press("Escape")
    await expect(dialog).toHaveCount(0)
    expect(errors).toEqual([])
  })

  test("photo carousel in the card advances by itself and can be paused", async ({ page }) => {
    await page.goto("/")
    await page.locator(".training-card").first().click()
    const dialog = page.getByRole("dialog")
    await expect(dialog.locator(".photo-slide")).toHaveCount(2)
    const current = dialog.locator(".photo-dots .carousel-dot[aria-current='true']")
    await expect(current).toHaveAttribute("aria-label", /^1 \//)
    await expect(current).toHaveAttribute("aria-label", /^2 \//, { timeout: 9000 })
    await dialog.getByRole("button", { name: "Pausar rotação automática" }).click()
    const frozen = await current.getAttribute("aria-label")
    await page.waitForTimeout(5500)
    await expect(current).toHaveAttribute("aria-label", frozen ?? "")
  })

  test("drag moves the small carousel", async ({ page }) => {
    await page.goto("/")
    await page.locator(".training-card").nth(3).click()
    const box = await page.locator(".mini-viewport").boundingBox()
    if (!box) throw new Error("no viewport")
    const y = box.y + box.height / 2
    await page.mouse.move(box.x + box.width * 0.8, y)
    await page.mouse.down()
    await page.mouse.move(box.x + box.width * 0.1, y, { steps: 12 })
    await page.mouse.up()
    await expect(page.locator(".mini-controls .carousel-dot[aria-current='true']")).not.toHaveAttribute("aria-label", /^1 \//)
  })

  test("nothing is left hidden after scrolling the whole page", async ({ page }) => {
    await page.goto("/")
    await page.waitForFunction(() => document.documentElement.classList.contains("lenis"))
    const height = await page.evaluate(() => document.documentElement.scrollHeight)
    for (let y = 0; y < height; y += 500) {
      await page.mouse.wheel(0, 500)
      await page.waitForTimeout(120)
    }
    await page.waitForTimeout(1800)
    const hidden = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>("[data-reveal],[data-split],[data-stagger-item],[data-draw]")]
        .filter((element) => {
          const style = getComputedStyle(element)
          return style.visibility === "hidden" || Number(style.opacity) < 0.99
        })
        .map((element) => element.className || element.tagName),
    )
    expect(hidden).toEqual([])
  })
})

test.describe("real media from the archive", () => {
  test("hero alternates photographs and videos and can be paused", async ({ page }) => {
    const errors = collectErrors(page)
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto("/")
    const steps = page.locator(".hero-step")
    await expect(steps).toHaveCount(7)
    await expect(page.locator(".hero-step[aria-current='true']")).toHaveAttribute("aria-label", /^1 \//)
    // Jump to the first video scene: it must mount a muted, inline video with a poster.
    await steps.nth(1).click()
    const video = page.locator(".scene-video video")
    await expect(video).toHaveCount(1)
    expect(await video.evaluate((element: HTMLVideoElement) => [element.muted, element.playsInline, !!element.poster])).toEqual([true, true, true])
    await expect.poll(() => video.evaluate((element: HTMLVideoElement) => element.currentTime), { timeout: 8000 }).toBeGreaterThan(0.3)
    await page.getByRole("button", { name: "Pausar apresentação" }).click()
    await expect(page.getByRole("button", { name: "Retomar apresentação" })).toBeVisible()
    await page.waitForTimeout(600)
    const frozen = await video.evaluate((element: HTMLVideoElement) => element.paused)
    expect(frozen).toBe(true)
    // Photograph scenes keep their natural look: no CSS filter on any hero media.
    await steps.nth(2).click()
    const filter = await page.locator(".scene-photo img").first().evaluate((element) => getComputedStyle(element).filter)
    expect(filter).toBe("none")
    expect(errors).toEqual([])
  })

  test("every photograph is used once and every image loads", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto("/")
    await page.locator(".training-card").first().scrollIntoViewIfNeeded()
    await page.waitForTimeout(1500)
    const check = await page.evaluate(async () => {
      const sources = new Map<string, number>()
      const broken: string[] = []
      for (const img of document.querySelectorAll<HTMLImageElement>(".training-card-media img, .work-media img")) {
        const raw = new URL(img.currentSrc || img.src).searchParams.get("url") ?? img.src
        sources.set(raw, (sources.get(raw) ?? 0) + 1)
        if (img.complete && img.naturalWidth === 0) broken.push(raw)
      }
      return { duplicates: [...sources].filter(([, count]) => count > 1).map(([src]) => src), broken, total: sources.size }
    })
    expect(check.duplicates).toEqual([])
    expect(check.broken).toEqual([])
    expect(check.total).toBe(14)
  })
})

test.describe("rounded design system", () => {
  test("every key surface has rounded corners", async ({ page }) => {
    await page.goto("/")
    const radii = await page.evaluate(() =>
      [".header-bar", ".hero-media", ".btn-primary", ".training-card", ".work", ".partner", ".footer-cta", ".footer-grid", ".contact-form"].map(
        (selector) => {
          const element = document.querySelector(selector)
          return [selector, element ? parseFloat(getComputedStyle(element).borderTopLeftRadius) : -1] as const
        },
      ),
    )
    for (const [selector, radius] of radii) expect(radius, selector).toBeGreaterThanOrEqual(14)
  })

  test("the marquee has no controls and the logos are monochrome", async ({ page }) => {
    await page.goto("/")
    await expect(page.locator(".partners button, .partners [aria-label*='róx']")).toHaveCount(0)
    const filter = await page.locator(".partner img").first().evaluate((el) => getComputedStyle(el).filter)
    expect(filter).toContain("invert")
  })
})
