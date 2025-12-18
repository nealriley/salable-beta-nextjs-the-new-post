import { test, expect } from "@playwright/test"

test.describe("Pricing Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.context().clearCookies()
    await page.goto("/")
    await page.evaluate(() => {
      localStorage.clear()
    })
  })

  test("displays pricing page with title", async ({ page }) => {
    await page.goto("/pricing")

    await expect(page.getByRole("heading", { name: "Simple, Transparent Pricing" })).toBeVisible()
    await expect(page.getByText("Choose the plan that works best for you")).toBeVisible()
  })

  test("displays Free plan with correct details", async ({ page }) => {
    await page.goto("/pricing")

    // Verify plan cards exist - look for the plan card structure
    // The CardTitle renders as a div, not a heading, so we use text locator
    const planCards = page.locator('[data-slot="card"]')
    await expect(planCards).toHaveCount(2)

    // Verify Free plan name appears
    await expect(page.locator("text=Free >> nth=0")).toBeVisible()

    // Verify price ($0 text)
    await expect(page.getByText("$0", { exact: true })).toBeVisible()

    // Verify features
    await expect(page.getByText("Access to all free articles")).toBeVisible()
    await expect(page.getByText("3 premium article reads per month")).toBeVisible()
  })

  test("displays Unlimited plan with correct details", async ({ page }) => {
    await page.goto("/pricing")

    // Verify Unlimited plan name appears
    await expect(page.locator("text=Unlimited >> nth=0")).toBeVisible()

    // Verify price - look for the price text
    await expect(page.getByText("$12.99")).toBeVisible()

    // Verify features
    await expect(page.getByText("Unlimited premium article access")).toBeVisible()
    await expect(page.getByText("Early access to new content")).toBeVisible()
    await expect(page.getByText("Priority support")).toBeVisible()
  })

  test("Unlimited plan is highlighted as Most Popular", async ({ page }) => {
    await page.goto("/pricing")

    // Verify Most Popular badge
    await expect(page.getByText("Most Popular")).toBeVisible()
  })

  test("displays money-back guarantee", async ({ page }) => {
    await page.goto("/pricing")

    await expect(page.getByText("30-day money-back guarantee")).toBeVisible()
  })

  test("Free plan has 'Get Started Free' button", async ({ page }) => {
    await page.goto("/pricing")

    const freeButton = page.getByRole("button", { name: "Get Started Free" })
    await expect(freeButton).toBeVisible()
  })

  test("Unlimited plan has 'Upgrade Now' button", async ({ page }) => {
    await page.goto("/pricing")

    const upgradeButton = page.getByRole("button", { name: "Upgrade Now" })
    await expect(upgradeButton).toBeVisible()
  })
})

test.describe("Checkout Flow - Unauthenticated", () => {
  test.beforeEach(async ({ page }) => {
    await page.context().clearCookies()
    await page.goto("/")
    await page.evaluate(() => {
      localStorage.clear()
    })
  })

  test("clicking Upgrade Now redirects to login when not authenticated", async ({ page }) => {
    await page.goto("/pricing")

    // Click the Upgrade Now button
    const upgradeButton = page.getByRole("button", { name: "Upgrade Now" })
    await upgradeButton.click()

    // Should redirect to login with callback to pricing
    await page.waitForURL(/\/login/)
    await expect(page).toHaveURL(/\/login.*callbackUrl.*pricing/)
  })

  test("clicking Get Started Free redirects to login when not authenticated", async ({ page }) => {
    await page.goto("/pricing")

    // Click the Get Started Free button
    const freeButton = page.getByRole("button", { name: "Get Started Free" })
    await freeButton.click()

    // Should redirect to login
    await page.waitForURL(/\/login/)
  })
})

test.describe("Pricing Page - Navigation", () => {
  test("can access pricing page from homepage", async ({ page }) => {
    await page.goto("/")

    // Click View Pricing button
    await page.getByRole("link", { name: "View Pricing" }).click()

    await expect(page).toHaveURL("/pricing")
    await expect(page.getByRole("heading", { name: "Simple, Transparent Pricing" })).toBeVisible()
  })

  test("can access pricing page from header", async ({ page }) => {
    await page.goto("/")

    // Click Pricing link in header
    await page.locator("header").getByRole("link", { name: "Pricing" }).click()

    await expect(page).toHaveURL("/pricing")
  })

  test("can access pricing page from Get Started button", async ({ page }) => {
    await page.goto("/")

    // Click Get Started button in header
    await page.locator("header").getByRole("link", { name: "Get Started" }).click()

    await expect(page).toHaveURL("/pricing")
  })
})

test.describe("Success Page", () => {
  test("success page displays confirmation message", async ({ page }) => {
    await page.goto("/success")

    // The CardTitle uses h3 or h2 - search for the text content
    await expect(page.getByText("Welcome to Unlimited!")).toBeVisible()
    await expect(page.getByText("Your subscription has been activated successfully")).toBeVisible()
  })

  test("success page has navigation buttons", async ({ page }) => {
    await page.goto("/success")

    await expect(page.getByRole("link", { name: "Browse Articles" })).toBeVisible()
    await expect(page.getByRole("link", { name: "View Dashboard" })).toBeVisible()
  })

  test("Browse Articles link works from success page", async ({ page }) => {
    await page.goto("/success")

    await page.getByRole("link", { name: "Browse Articles" }).click()

    await expect(page).toHaveURL("/articles")
  })
})
