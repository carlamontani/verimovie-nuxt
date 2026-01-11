import { test, expect } from '@playwright/test'

test.describe('Login modal basic flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await expect(page.getByTestId('login-button')).toBeVisible()
  })

  test('should show login button', async ({ page }) => {
    await expect(page.getByTestId('login-button')).toBeVisible()
  })

  test('should show app title in navbar', async ({ page }) => {
    await expect(
      page.getByRole('link', { name: /veriflix/i }),
    ).toBeVisible()
  })

  test('should NOT show favorites link when logged out', async ({ page }) => {
    await expect(
      page.getByRole('link', { name: /favorites/i }),
    ).toHaveCount(0)
  })
})
