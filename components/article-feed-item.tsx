import Link from "next/link"
import { useSession } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { PremiumIndicator } from "@/components/premium-indicator"
import type { Article } from "@/lib/articles"

interface ArticleFeedItemProps {
  article: Article
  readsRemaining?: number
  hasUnlimitedAccess?: boolean
}

// Extract first few paragraphs from article content for preview
function getContentPreview(content: string, paragraphs: number = 2): string[] {
  const lines = content.split("\n").filter(line => {
    const trimmed = line.trim()
    // Skip headers, lists, code blocks, and empty lines
    if (!trimmed) return false
    if (trimmed.startsWith("#")) return false
    if (trimmed.startsWith("-") || trimmed.startsWith("*")) return false
    if (trimmed.startsWith("1.") || trimmed.startsWith("2.")) return false
    if (trimmed.startsWith("```")) return false
    if (trimmed.startsWith("|")) return false
    return true
  })

  return lines.slice(0, paragraphs)
}

export function ArticleFeedItem({
  article,
  readsRemaining = 0,
  hasUnlimitedAccess = false
}: ArticleFeedItemProps) {
  const { data: session } = useSession()
  const contentPreview = getContentPreview(article.content, 2)

  const showPremiumCTA = article.premium && !hasUnlimitedAccess
  const canUseRead = session && readsRemaining > 0

  return (
    <article className="py-10 border-b border-border last:border-b-0">
      {/* Meta row */}
      <div className="flex items-center gap-3 mb-4">
        {article.premium ? (
          <PremiumIndicator size="md" />
        ) : (
          <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Free
          </span>
        )}
        <span className="text-xs text-muted-foreground uppercase tracking-wide">
          {article.tags[0]}
        </span>
        <span className="text-muted-foreground">·</span>
        <span className="text-xs text-muted-foreground">{article.readTime}</span>
      </div>

      {/* Title - links to full article */}
      <Link href={`/articles/${article.slug}`} className="group block mb-4">
        <h2 className="font-display text-2xl md:text-3xl font-semibold leading-tight group-hover:text-muted-foreground transition-colors">
          {article.title}
        </h2>
      </Link>

      {/* Excerpt */}
      <p className="font-serif text-lg text-muted-foreground leading-relaxed mb-4">
        {article.excerpt}
      </p>

      {/* Content preview */}
      <div className="font-serif text-base text-foreground/80 leading-relaxed space-y-4 mb-6">
        {contentPreview.map((paragraph, i) => (
          <p key={i} className={i === contentPreview.length - 1 && showPremiumCTA ? "line-clamp-3" : ""}>
            {paragraph}
          </p>
        ))}
      </div>

      {/* Premium CTA or Read more */}
      {showPremiumCTA ? (
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
          {!session ? (
            <>
              <Button variant="outline" asChild className="border-[var(--premium)]/30 text-[var(--premium)] hover:bg-[var(--premium)]/5">
                <Link href="/login?callbackUrl=/articles">
                  Sign in for 3 free reads
                </Link>
              </Button>
              <span className="text-sm text-muted-foreground">
                or{" "}
                <Link href="/pricing" className="text-[var(--premium)] hover:underline font-medium">
                  get unlimited access
                </Link>
              </span>
            </>
          ) : canUseRead ? (
            <>
              <Button variant="outline" asChild className="border-[var(--premium)]/30 text-[var(--premium)] hover:bg-[var(--premium)]/5">
                <Link href={`/articles/${article.slug}`}>
                  Use a free read ({readsRemaining} left)
                </Link>
              </Button>
              <span className="text-sm text-muted-foreground">
                or{" "}
                <Link href="/pricing" className="text-[var(--premium)] hover:underline font-medium">
                  upgrade to Unlimited
                </Link>
              </span>
            </>
          ) : (
            <>
              <Button asChild className="bg-[var(--premium)] hover:bg-[var(--premium)]/90 text-[var(--premium-foreground)]">
                <Link href="/pricing">
                  Upgrade to Unlimited
                </Link>
              </Button>
              <span className="text-sm text-muted-foreground">
                You've used all your free reads this month
              </span>
            </>
          )}
        </div>
      ) : (
        <Link
          href={`/articles/${article.slug}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-muted-foreground transition-colors"
        >
          Continue reading
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      )}

      {/* Author & Date footer */}
      <div className="flex items-center gap-2 mt-6 pt-4 text-sm text-muted-foreground">
        <span className="font-medium text-foreground">{article.author}</span>
        <span className="text-border">·</span>
        <time dateTime={article.publishedAt}>
          {new Date(article.publishedAt).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
          })}
        </time>
      </div>
    </article>
  )
}
