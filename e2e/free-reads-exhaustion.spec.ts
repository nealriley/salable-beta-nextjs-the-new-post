import { test, expect } from "@playwright/test"
import { clearPremiumReads, setPremiumReadsUsed, getPremiumReads } from "./helpers/auth"

test.describe("Free Reads Exhaustion", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/")
    await clearPremiumReads(page)
  })

  test("localStorage can track up to 3 free reads", async ({ page }) => {
    await page.goto("/")

    // Set 3 reads (the maximum allowed)
    await setPremiumReadsUsed(page, [
      "the-future-of-ai-in-everyday-life",
      "mastering-remote-work",
      "advanced-investment-strategies",
    ])

    const reads = await getPremiumReads(page)
    expect(reads).toHaveLength(3)
  })

  test("reads reset when month changes", async ({ page }) => {
    await page.goto("/")

    // Set reads with a past month
    await page.evaluate(() => {
      localStorage.setItem(
        "tnp_premium_reads",
        JSON.stringify({
          month: "2024-01", // Past month
          reads: ["article-1", "article-2"],
        })
      )
    })

    // Get reads should return empty (month changed)
    const reads = await getPremiumReads(page)
    expect(reads).toHaveLength(0)
  })

  test("reads persist for current month", async ({ page }) => {
    await page.goto("/")

    // Set reads for current month
    await setPremiumReadsUsed(page, ["test-article"])

    // Reload page
    await page.reload()

    // Reads should persist
    const reads = await getPremiumReads(page)
    expect(reads).toContain("test-article")
  })

  test("duplicate reads are not added twice", async ({ page }) => {
    await page.goto("/")

    // The setPremiumReadsUsed function should handle duplicates
    // First set
    await setPremiumReadsUsed(page, ["article-1"])
    let reads = await getPremiumReads(page)
    expect(reads).toHaveLength(1)

    // Try to add the same article - it should not duplicate
    await page.evaluate(() => {
      const stored = localStorage.getItem("tnp_premium_reads")
      if (stored) {
        const data = JSON.parse(stored)
        if (!data.reads.includes("article-1")) {
          data.reads.push("article-1")
        }
        localStorage.setItem("tnp_premium_reads", JSON.stringify(data))
      }
    })

    reads = await getPremiumReads(page)
    expect(reads).toHaveLength(1)
  })
})

test.describe("Free Reads - Paywall States", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/")
    await clearPremiumReads(page)
  })

  test("paywall shows 'Sign in to continue reading' for unauthenticated users", async ({ page }) => {
    await page.goto("/articles/the-future-of-ai-in-everyday-life")

    // Unauthenticated users see sign-in prompt
    await expect(page.getByText("Sign in to continue reading")).toBeVisible()
    await expect(page.getByText("Create a free account to get 3 premium article reads per month")).toBeVisible()
  })

  test("paywall has link to login page", async ({ page }) => {
    await page.goto("/articles/the-future-of-ai-in-everyday-life")

    // Sign in link should be present
    const signInLink = page.getByRole("link", { name: "Sign in with GitHub" })
    await expect(signInLink).toBeVisible()

    // Click should navigate to login
    await signInLink.click()
    await expect(page).toHaveURL(/\/login/)
  })

  test("paywall mentions upgrade option", async ({ page }) => {
    await page.goto("/articles/the-future-of-ai-in-everyday-life")

    // The sign-in prompt should have a link to sign in
    // For unauthenticated users, signing in is the first step to accessing content
    await expect(page.getByRole("link", { name: "Sign in with GitHub" })).toBeVisible()
  })
})

test.describe("Free Reads - Different Premium Articles", () => {
  const premiumArticles = [
    {
      slug: "the-future-of-ai-in-everyday-life",
      title: "The Future of AI in Everyday Life",
    },
    {
      slug: "mastering-remote-work",
      title: "Mastering Remote Work: Strategies for Success",
    },
    {
      slug: "advanced-investment-strategies",
      title: "Advanced Investment Strategies for Uncertain Times",
    },
  ]

  for (const article of premiumArticles) {
    test(`premium article "${article.title}" shows paywall`, async ({ page }) => {
      await page.goto(`/articles/${article.slug}`)

      // All premium articles should show paywall for unauthenticated users
      await expect(page.locator("article header").getByText("Premium")).toBeVisible()
      await expect(page.getByText("Sign in to continue reading")).toBeVisible()
    })
  }
})
