import { test, expect } from '@playwright/test'

test.describe('Frontend', () => {
  test('renders portfolio homepage sections and theme toggle', async ({ page }) => {
    await page.goto('http://localhost:3000')

    await expect(page).toHaveTitle(/Toumani/i)
    await expect(page.locator('#camp h1')).toBeVisible()
    await expect(page.locator('#parcours')).toBeVisible()
    await expect(page.locator('#paroi')).toBeVisible()
    await expect(page.locator('#sommet')).toBeVisible()

    const themeButton = page.getByRole('button', { name: /basculer crépuscule \/ nuit/i })
    await expect(themeButton).toBeVisible()
    const initialTheme = await page.evaluate(() => document.documentElement.dataset.theme)
    await themeButton.click()
    const nextTheme = await page.evaluate(() => document.documentElement.dataset.theme)
    expect(nextTheme).not.toBe(initialTheme)
  })
})
