import { GetStaticProps } from "next"
import Link from "next/link"
import { useSession } from "next-auth/react"
import { useState, useEffect } from "react"
import { getAllArticles, type Article } from "@/lib/articles"
import { ArticleFeedItem } from "@/components/article-feed-item"
import { useSubscription } from "@/lib/hooks/useSubscription"

interface ArticlesPageProps {
  articles: Article[]
}

// Storage key for tracking used reads (matches article page)
const READS_STORAGE_KEY = "tnp_premium_reads"
const MAX_FREE_READS = 3

function getUsedReads(): string[] {
  if (typeof window === "undefined") return []
  const stored = localStorage.getItem(READS_STORAGE_KEY)
  if (!stored) return []
  try {
    const data = JSON.parse(stored)
    const currentMonth = new Date().toISOString().slice(0, 7)
    if (data.month !== currentMonth) {
      return []
    }
    return data.reads || []
  } catch {
    return []
  }
}

// Interleave articles to create a mixed feed
// Pattern: 1 premium, 2 free, 1 premium, 2 free...
function interleaveArticles(articles: Article[]): Article[] {
  const premium = articles.filter(a => a.premium)
  const free = articles.filter(a => !a.premium)

  const result: Article[] = []
  let premiumIndex = 0
  let freeIndex = 0

  while (premiumIndex < premium.length || freeIndex < free.length) {
    // Add 1 premium article
    if (premiumIndex < premium.length) {
      result.push(premium[premiumIndex++])
    }

    // Add 2 free articles
    for (let i = 0; i < 2 && freeIndex < free.length; i++) {
      result.push(free[freeIndex++])
    }
  }

  return result
}

export default function ArticlesPage({ articles }: ArticlesPageProps) {
  const { data: session, status } = useSession()
  const { planType, isLoading: subscriptionLoading } = useSubscription()
  const [usedReads, setUsedReads] = useState<string[]>([])

  useEffect(() => {
    setUsedReads(getUsedReads())
  }, [])

  const isLoading = status === "loading" || subscriptionLoading
  const hasUnlimitedReading = planType === "unlimited"
  const readsRemaining = Math.max(0, MAX_FREE_READS - usedReads.length)

  // Create interleaved feed
  const feedArticles = interleaveArticles(articles)

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="container mx-auto px-4 pt-12 pb-8 max-w-3xl">
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
          The Feed
        </h1>
        <p className="font-serif text-lg text-muted-foreground">
          Long-form articles on software engineering, technology, and the future of computing.
          {!session && (
            <>
              {" "}
              <Link href="/login" className="text-[var(--premium)] hover:underline">
                Sign in
              </Link>{" "}
              for 3 free premium reads each month.
            </>
          )}
        </p>

        {/* Status bar for logged-in users */}
        {session && !isLoading && (
          <div className="mt-6 flex items-center gap-4 text-sm">
            {hasUnlimitedReading ? (
              <span className="inline-flex items-center gap-2 text-[var(--premium)]">
                <span className="h-2 w-2 rounded-full bg-[var(--premium)]" />
                Unlimited Access
              </span>
            ) : (
              <span className="text-muted-foreground">
                <span className="font-medium text-foreground">{readsRemaining}</span> free {readsRemaining === 1 ? "read" : "reads"} remaining
                {readsRemaining === 0 && (
                  <>
                    {" · "}
                    <Link href="/pricing" className="text-[var(--premium)] hover:underline">
                      Upgrade to Unlimited
                    </Link>
                  </>
                )}
              </span>
            )}
          </div>
        )}
      </header>

      {/* Article feed */}
      <main className="container mx-auto px-4 max-w-3xl">
        {isLoading ? (
          // Loading skeleton
          <div className="space-y-8 py-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="animate-pulse space-y-4 py-8 border-b border-border">
                <div className="flex gap-2">
                  <div className="h-5 w-12 bg-muted rounded" />
                  <div className="h-5 w-20 bg-muted rounded" />
                </div>
                <div className="h-8 bg-muted rounded w-3/4" />
                <div className="h-5 bg-muted rounded w-full" />
                <div className="space-y-2">
                  <div className="h-4 bg-muted rounded w-full" />
                  <div className="h-4 bg-muted rounded w-full" />
                  <div className="h-4 bg-muted rounded w-2/3" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="divide-y divide-border">
            {feedArticles.map((article) => (
              <ArticleFeedItem
                key={article.slug}
                article={article}
                readsRemaining={readsRemaining}
                hasUnlimitedAccess={hasUnlimitedReading}
              />
            ))}
          </div>
        )}

        {/* End of feed CTA */}
        {!isLoading && (
          <div className="py-16 text-center border-t border-border">
            <p className="font-serif text-muted-foreground mb-4">
              You've reached the end of our current articles.
            </p>
            {!hasUnlimitedReading && (
              <p className="text-sm text-muted-foreground">
                Want unlimited access to all content?{" "}
                <Link href="/pricing" className="text-[var(--premium)] hover:underline font-medium">
                  Upgrade to Unlimited
                </Link>
              </p>
            )}
          </div>
        )}
      </main>
    </div>
  )
}

export const getStaticProps: GetStaticProps<ArticlesPageProps> = async () => {
  const articles = getAllArticles()

  return {
    props: {
      articles,
    },
  }
}
