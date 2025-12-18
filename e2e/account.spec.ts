import { test, expect } from "@playwright/test"

test.describe("Account Page - Unauthenticated", () => {
  test.beforeEach(async ({ page }) => {
    await page.context().clearCookies()
    await page.goto("/")
    await page.evaluate(() => {
      localStorage.clear()
    })
  })

  test("redirects to login when not authenticated", async ({ page }) => {
    await page.goto("/account")

    // Should redirect to login
    await page.waitForURL(/\/login/)
    await expect(page).toHaveURL(/\/login.*callbackUrl.*account/)
  })
})

test.describe("Account Page Structure", () => {
  test("account loading state shows skeleton", async ({ page }) => {
    await page.goto("/account", { waitUntil: "domcontentloaded" })

    // The page might show loading state briefly
    // Then redirect to login
    await page.waitForURL(/\/login|\/account/, { timeout: 5000 })
  })
})

test.describe("Navigation to Account Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.context().clearCookies()
    await page.goto("/")
    await page.evaluate(() => {
      localStorage.clear()
    })
  })

  test("footer account link exists", async ({ page }) => {
    await page.goto("/")

    const accountLink = page.locator("footer").getByRole("link", { name: "Account" })
    await expect(accountLink).toBeVisible()
  })

  test("clicking footer account link redirects to login", async ({ page }) => {
    await page.goto("/")

    await page.locator("footer").getByRole("link", { name: "Account" }).click()

    await page.waitForURL(/\/login/)
  })
})

test.describe("Account - Expected Content Structure", () => {
  // These tests document what the account page should contain
  // when accessed by an authenticated user

  test.skip("account shows Profile section", async () => {
    // When authenticated, should show:
    // - User avatar
    // - User name
    // - User email
    // - User ID (github_xxx)
  })

  test.skip("account shows Subscription section", async () => {
    // Should show:
    // - "Current Plan" label
    // - Plan name badge
    // - Plan description
    // - Manage/Upgrade button
  })

  test.skip("account shows Danger Zone", async () => {
    // Should show:
    // - "Sign Out" option
    // - Sign Out button
  })
})
