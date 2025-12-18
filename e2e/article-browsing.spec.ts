import { test, expect } from "@playwright/test"

test.describe("Article Browsing", () => {
  test.beforeEach(async ({ page }) => {
    // Clear any stored state before each test
    await page.goto("/")
    await page.evaluate(() => {
      localStorage.clear()
    })
  })

  test("displays articles page with free and premium sections", async ({ page }) => {
    await page.goto("/articles")

    // Verify page title
    await expect(page.locator("h1")).toContainText("Articles")

    // Verify premium articles section exists
    await expect(page.getByRole("heading", { name: "Premium Articles" })).toBeVisible()

    // Verify free articles section exists
    await expect(page.getByRole("heading", { name: "Free Articles" })).toBeVisible()

    // Verify premium badges are visible (the badge next to the heading)
    await expect(page.locator("section").first().getByText("Premium", { exact: true }).first()).toBeVisible()

    // Verify free badges are visible
    await expect(page.locator("section").last().getByText("Free", { exact: true }).first()).toBeVisible()
  })

  test("free article is fully readable without login", async ({ page }) => {
    await page.goto("/articles")

    // Find and click a free article (one without Premium badge in its card)
    // "Getting Started with The New Post" is a free article
    await page.click('text="Getting Started with The New Post"')

    // Verify we're on the article page
    await expect(page).toHaveURL(/\/articles\/getting-started/)

    // Verify the free badge is shown in the header (more specific selector)
    await expect(page.locator("article header").getByText("Free", { exact: true })).toBeVisible()

    // Verify full content is visible (check for content that appears later in the article)
    await expect(page.getByText("Our Content Tiers")).toBeVisible()

    // Verify no paywall is shown
    await expect(page.getByText("Sign in to continue reading")).not.toBeVisible()
  })

  test("premium article shows paywall for unauthenticated users", async ({ page }) => {
    await page.goto("/articles")

    // Click on a premium article
    // "The Future of AI in Everyday Life" is a premium article
    await page.click('text="The Future of AI in Everyday Life"')

    // Verify we're on the article page
    await expect(page).toHaveURL(/\/articles\/the-future-of-ai/)

    // Verify the premium badge is shown
    await expect(page.locator("article").getByText("Premium").first()).toBeVisible()

    // Verify paywall appears for unauthenticated users
    await expect(page.getByText("Sign in to continue reading")).toBeVisible()

    // Verify the sign in button is present
    await expect(page.getByRole("link", { name: "Sign in with GitHub" })).toBeVisible()

    // Verify full content is NOT visible (content that would appear after the teaser)
    // The article talks about "Self-driving vehicles" which is later in the content
    await expect(page.getByText("Self-driving vehicles are just the beginning")).not.toBeVisible()
  })

  test("article cards show correct metadata", async ({ page }) => {
    await page.goto("/articles")

    // Find an article card
    const articleCard = page.locator('a[href*="/articles/"]').first()

    // Verify read time is displayed
    await expect(articleCard.getByText(/min read/)).toBeVisible()

    // Verify author is displayed (check for any of the authors)
    const authorNames = ["Editorial Team", "Dr. Sarah Chen", "Maya Rodriguez", "James Mitchell", "Alex Thompson", "Victoria Walsh"]
    let foundAuthor = false
    for (const author of authorNames) {
      const authorElement = articleCard.getByText(author)
      if (await authorElement.isVisible().catch(() => false)) {
        foundAuthor = true
        break
      }
    }
    expect(foundAuthor).toBe(true)

    // Verify tags are displayed
    const tags = articleCard.locator('[data-slot="badge"]')
    await expect(tags.first()).toBeVisible()
  })

  test("clicking article card navigates to article detail", async ({ page }) => {
    await page.goto("/articles")

    // Get the first article link
    const firstArticle = page.locator('a[href*="/articles/"]').first()
    const href = await firstArticle.getAttribute("href")

    // Click the article
    await firstArticle.click()

    // Verify navigation occurred
    await expect(page).toHaveURL(href!)

    // Verify article content loads
    await expect(page.locator("article")).toBeVisible()
  })
})
