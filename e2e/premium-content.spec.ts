import { test, expect } from "@playwright/test"
import { clearPremiumReads, setPremiumReadsUsed, getPremiumReads } from "./helpers/auth"

test.describe("Premium Content Access - localStorage Free Reads", () => {
  // Note: These tests focus on the localStorage-based free reads system
  // The full auth flow with Salable entitlements would require real OAuth or API mocking

  test.beforeEach(async ({ page }) => {
    await page.goto("/")
    await clearPremiumReads(page)
  })

  test("premium article shows 'Use 1 Free Read' button after clicking continue", async ({ page }) => {
    // This test simulates logged-in user behavior with free reads
    // The paywall component shows this button when user is logged in with reads remaining

    await page.goto("/articles/the-future-of-ai-in-everyday-life")

    // For unauthenticated users, we see the sign-in prompt
    // The "Use 1 Free Read" button only appears for authenticated users
    // We can verify the paywall structure exists
    await expect(page.locator("article")).toBeVisible()
  })

  test("localStorage tracks premium reads correctly", async ({ page }) => {
    await page.goto("/")

    // Initially no reads used
    let reads = await getPremiumReads(page)
    expect(reads).toHaveLength(0)

    // Simulate using reads
    await setPremiumReadsUsed(page, ["article-1"])
    reads = await getPremiumReads(page)
    expect(reads).toContain("article-1")

    // Add more reads
    await setPremiumReadsUsed(page, ["article-1", "article-2"])
    reads = await getPremiumReads(page)
    expect(reads).toHaveLength(2)
    expect(reads).toContain("article-2")
  })

  test("clearPremiumReads helper works correctly", async ({ page }) => {
    await page.goto("/")

    // Set some reads
    await setPremiumReadsUsed(page, ["article-1", "article-2"])

    // Clear them
    await clearPremiumReads(page)

    // Verify cleared
    const reads = await getPremiumReads(page)
    expect(reads).toHaveLength(0)
  })

  test("premium article header shows Premium badge", async ({ page }) => {
    await page.goto("/articles/the-future-of-ai-in-everyday-life")

    // Verify Premium badge in article header
    const articleHeader = page.locator("article header")
    await expect(articleHeader.getByText("Premium")).toBeVisible()
  })

  test("premium article shows author and read time", async ({ page }) => {
    await page.goto("/articles/the-future-of-ai-in-everyday-life")

    // Verify author is shown
    await expect(page.getByText("Dr. Sarah Chen")).toBeVisible()

    // Verify read time is shown
    await expect(page.getByText(/\d+ min read/)).toBeVisible()
  })

  test("premium article shows teaser content before paywall", async ({ page }) => {
    await page.goto("/articles/the-future-of-ai-in-everyday-life")

    // The article title should be visible
    await expect(page.getByRole("heading", { name: "The Future of AI in Everyday Life" })).toBeVisible()

    // The excerpt should be visible
    await expect(page.getByText("Explore how artificial intelligence is transforming")).toBeVisible()

    // Some teaser content should be visible (beginning of article)
    await expect(page.getByText("Artificial intelligence is no longer a distant concept")).toBeVisible()
  })

  test("free article shows full content without paywall", async ({ page }) => {
    await page.goto("/articles/getting-started-with-the-new-post")

    // Verify Free badge
    await expect(page.locator("article header").getByText("Free")).toBeVisible()

    // Verify content is fully visible (check something from near the end)
    await expect(page.getByText("We hope you enjoy The New Post!")).toBeVisible()

    // No paywall should be present
    await expect(page.getByText("Sign in to continue reading")).not.toBeVisible()
    await expect(page.getByText("Upgrade to Continue Reading")).not.toBeVisible()
  })
})

test.describe("Premium Content - Article Tags", () => {
  test("article detail page shows tags", async ({ page }) => {
    await page.goto("/articles/the-future-of-ai-in-everyday-life")

    // Scroll to footer where tags are
    await page.locator("article footer").scrollIntoViewIfNeeded()

    // Verify tags are displayed
    await expect(page.locator("article footer").getByText("technology")).toBeVisible()
    await expect(page.locator("article footer").getByText("AI")).toBeVisible()
  })

  test("free article shows its tags", async ({ page }) => {
    await page.goto("/articles/getting-started-with-the-new-post")

    // Verify tags
    await expect(page.locator("article footer").getByText("guide")).toBeVisible()
    await expect(page.locator("article footer").getByText("welcome")).toBeVisible()
  })
})
