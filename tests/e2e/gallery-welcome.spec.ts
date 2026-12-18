import { test, expect } from "@playwright/test"
import { projects } from "../../src/features/home/data/projects"

const welcome = '[aria-label="Tela de boas-vindas"]'

test("carrossel do treinamento: setas, teclado, miniaturas e fechamento", async ({ page }) => {
  await page.goto("/")
  await expect(page.locator(welcome)).toHaveCount(0, { timeout: 12000 })
  const first = projects[0]
  await page.locator(".project-card").first().scrollIntoViewIfNeeded()
  await page.locator(".project-card").first().click()
  const dialog = page.getByRole("dialog")
  await expect(dialog).toBeVisible()
  const gallery = dialog.getByRole("region", { name: "Galeria de fotos do treinamento" })
  await expect(gallery).toBeVisible()
  const counter = gallery.locator(".gallery-counter")
  const total = String(first.gallery.length).padStart(2, "0")
  await expect(counter).toContainText(`01/${total}`)
  await expect(gallery.getByRole("button", { name: "Foto anterior" })).toBeDisabled()

  await gallery.getByRole("button", { name: "Próxima foto" }).click()
  await expect(counter).toContainText(`02/${total}`)
  await page.keyboard.press("ArrowRight")
  await expect(counter).toContainText(`03/${total}`)
  await page.keyboard.press("ArrowLeft")
  await expect(counter).toContainText(`02/${total}`)
  await gallery.getByRole("button", { name: "Ir para a foto 5" }).click()
  await expect(counter).toContainText(`05/${total}`)
  await expect(gallery.getByRole("button", { name: "Ir para a foto 5" })).toHaveAttribute(
    "aria-current",
    "true",
  )
  // Only the active slide's media can be reached (others are inert).
  expect(await gallery.locator(".gallery-slide:not([inert])").count()).toBe(1)

  await page.keyboard.press("Escape")
  await expect(dialog).toHaveCount(0)
  await expect(page.locator(".project-card").first()).toBeFocused()
})

test("cada projeto abre com fotos novas e a galeria carrega a imagem ativa", async ({ page }) => {
  await page.goto("/")
  await expect(page.locator(welcome)).toHaveCount(0, { timeout: 12000 })
  for (const [index, project] of projects.entries()) {
    expect(project.gallery.length).toBeGreaterThanOrEqual(6)
    const card = page.locator(".project-card").nth(index)
    await card.scrollIntoViewIfNeeded()
    await card.click()
    const dialog = page.getByRole("dialog")
    await expect(dialog).toBeVisible()
    const photo = dialog.locator(".gallery-slide:not([inert]) img.gallery-photo").first()
    await expect(photo).toBeVisible()
    await expect
      .poll(() => photo.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth))
      .toBeGreaterThan(0)
    await page.keyboard.press("Escape")
    await expect(dialog).toHaveCount(0)
  }
})

test("entrada: pode ser pulada, não repete na mesma sessão e some com movimento reduzido", async ({
  page,
}) => {
  await page.goto("/")
  await expect(page.locator(welcome)).toBeVisible()
  await page.getByRole("button", { name: "Pular introdução" }).click()
  await expect(page.locator(welcome)).toHaveCount(0, { timeout: 4000 })
  expect(await page.evaluate(() => document.body.style.overflow)).not.toBe("hidden")
  await page.reload()
  await expect(page.locator(welcome)).toHaveCount(0)

  await page.evaluate(() => sessionStorage.clear())
  await page.goto("/")
  await expect(page.locator(welcome)).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(page.locator(welcome)).toHaveCount(0, { timeout: 4000 })
})

test("entrada não aparece com movimento reduzido", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/")
  await expect(page.locator(welcome)).toHaveCount(0)
  await expect(page.locator("h1")).toBeVisible()
})
