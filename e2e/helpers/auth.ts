import { Page } from "@playwright/test"

// Mock user data for testing
export const mockUser = {
  id: "test-user-123",
  name: "Test User",
  email: "test@example.com",
  image: "https://avatars.githubusercontent.com/u/1?v=4",
}

// NextAuth session token structure
interface SessionToken {
  name: string
  email: string
  picture: string
  sub: string
  iat: number
  exp: number
  jti: string
}

/**
 * Create a mock NextAuth session by setting the session cookie
 * This approach works because NextAuth uses JWT strategy with cookies
 */
export async function mockAuthSession(page: Page): Promise<void> {
  // For testing purposes, we'll set a mock session in localStorage
  // that our app can check, and also set cookies that NextAuth expects

  // First, navigate to the app to set cookies on the right domain
  await page.goto("/")

  // Set a test session token in localStorage for client-side detection
  await page.evaluate((user) => {
    // Store mock user data that can be used by tests
    localStorage.setItem("test_mock_user", JSON.stringify(user))
  }, mockUser)

  // Set the NextAuth session cookie
  // In a real test, you'd need to generate a proper JWT
  // For this POC, we'll use a simpler approach: API route mocking
  await page.context().addCookies([
    {
      name: "next-auth.session-token",
      value: "mock-session-token",
      domain: "localhost",
      path: "/",
      httpOnly: true,
      secure: false,
      sameSite: "Lax",
    },
  ])
}

/**
 * Clear the auth session
 */
export async function clearAuthSession(page: Page): Promise<void> {
  await page.context().clearCookies()
  await page.evaluate(() => {
    localStorage.removeItem("test_mock_user")
  })
}

/**
 * Check if user appears logged in on the page
 */
export async function isLoggedIn(page: Page): Promise<boolean> {
  // Check for user avatar in header (indicates logged in state)
  const avatar = page.locator('header button[class*="rounded-full"]')
  return await avatar.isVisible().catch(() => false)
}

/**
 * Clear premium reads from localStorage
 */
export async function clearPremiumReads(page: Page): Promise<void> {
  await page.evaluate(() => {
    localStorage.removeItem("tnp_premium_reads")
  })
}

/**
 * Set specific number of premium reads used
 */
export async function setPremiumReadsUsed(page: Page, slugs: string[]): Promise<void> {
  const currentMonth = new Date().toISOString().slice(0, 7)
  await page.evaluate(
    ({ month, reads }) => {
      localStorage.setItem("tnp_premium_reads", JSON.stringify({ month, reads }))
    },
    { month: currentMonth, reads: slugs }
  )
}

/**
 * Get current premium reads from localStorage
 */
export async function getPremiumReads(page: Page): Promise<string[]> {
  return await page.evaluate(() => {
    const stored = localStorage.getItem("tnp_premium_reads")
    if (!stored) return []
    try {
      const data = JSON.parse(stored)
      const currentMonth = new Date().toISOString().slice(0, 7)
      if (data.month !== currentMonth) return []
      return data.reads || []
    } catch {
      return []
    }
  })
}
