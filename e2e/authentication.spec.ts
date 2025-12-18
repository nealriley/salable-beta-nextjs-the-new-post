import { test, expect } from "@playwright/test"

test.describe("Authentication", () => {
  test.beforeEach(async ({ page }) => {
    // Clear cookies and storage before each test
    await page.context().clearCookies()
    await page.goto("/")
    await page.evaluate(() => {
      localStorage.clear()
    })
  })

  test("login page displays GitHub OAuth button", async ({ page }) => {
    await page.goto("/login")

    // Verify page title
    await expect(page.getByText("Welcome to The New Post")).toBeVisible()

    // Verify GitHub sign in button exists
    const githubButton = page.getByRole("button", { name: /Sign in with GitHub/i })
    await expect(githubButton).toBeVisible()

    // Verify the button has the GitHub icon (SVG)
    const githubIcon = githubButton.locator("svg")
    await expect(githubIcon).toBeVisible()
  })

  test("login page shows benefits of signing in", async ({ page }) => {
    await page.goto("/login")

    // Verify benefits are listed
    await expect(page.getByText("3 free premium article reads per month")).toBeVisible()
    await expect(page.getByText("Save your reading progress")).toBeVisible()
    await expect(page.getByText("Access to exclusive content")).toBeVisible()
  })

  test("GitHub button initiates OAuth flow", async ({ page }) => {
    await page.goto("/login")

    // Click the GitHub sign in button
    const githubButton = page.getByRole("button", { name: /Sign in with GitHub/i })

    // Listen for navigation to GitHub
    const [response] = await Promise.all([
      page.waitForResponse((resp) => resp.url().includes("github.com") || resp.url().includes("/api/auth")),
      githubButton.click(),
    ])

    // Verify the OAuth flow was initiated (redirects to GitHub or NextAuth handler)
    expect(response.url()).toMatch(/github\.com|\/api\/auth/)
  })

  test("header shows Sign In button when logged out", async ({ page }) => {
    await page.goto("/")

    // Verify Sign In button is visible in header
    const signInButton = page.locator("header").getByRole("link", { name: "Sign In" })
    await expect(signInButton).toBeVisible()

    // Verify Get Started button is visible
    const getStartedButton = page.locator("header").getByRole("link", { name: "Get Started" })
    await expect(getStartedButton).toBeVisible()
  })

  test("login page preserves callback URL", async ({ page }) => {
    // Navigate to login with a callback URL
    await page.goto("/login?callbackUrl=/dashboard")

    // The callback URL should be preserved in the page
    // This is handled client-side, so we check the URL is maintained
    await expect(page).toHaveURL(/callbackUrl.*dashboard/)
  })

  test("protected pages redirect to login", async ({ page }) => {
    // Try to access dashboard without being logged in
    await page.goto("/dashboard")

    // Should redirect to login (client-side redirect)
    await page.waitForURL(/\/login/)
    await expect(page).toHaveURL(/\/login/)
  })

  test("protected account page redirects to login", async ({ page }) => {
    // Try to access account without being logged in
    await page.goto("/account")

    // Should redirect to login
    await page.waitForURL(/\/login/)
    await expect(page).toHaveURL(/\/login/)
  })
})

test.describe("Authentication - Header State", () => {
  test("header navigation shows different links based on auth state", async ({ page }) => {
    // When logged out
    await page.goto("/")

    // Should see Articles and Pricing in nav
    await expect(page.locator("header nav").getByRole("link", { name: "Articles" })).toBeVisible()
    await expect(page.locator("header nav").getByRole("link", { name: "Pricing" })).toBeVisible()

    // Should NOT see Dashboard in nav when logged out
    await expect(page.locator("header nav").getByRole("link", { name: "Dashboard" })).not.toBeVisible()
  })
})
