import { GetStaticPaths, GetStaticProps } from "next"
import { useSession } from "next-auth/react"
import { useState, useEffect } from "react"
import { getAllArticles, getArticleBySlug, type Article } from "@/lib/articles"
import { Badge } from "@/components/ui/badge"
import { PremiumIndicator } from "@/components/premium-indicator"
import { Paywall } from "@/components/paywall"
import { useSubscription } from "@/lib/hooks/useSubscription"

interface ArticlePageProps {
  article: Article
}

// Simple local storage for tracking free reads (POC - would use Salable meters in production)
const READS_STORAGE_KEY = "tnp_premium_reads"
const MAX_FREE_READS = 3

function getUsedReads(): string[] {
  if (typeof window === "undefined") return []
  const stored = localStorage.getItem(READS_STORAGE_KEY)
  if (!stored) return []
  try {
    const data = JSON.parse(stored)
    // Reset if month changed
    const currentMonth = new Date().toISOString().slice(0, 7)
    if (data.month !== currentMonth) {
      return []
    }
    return data.reads || []
  } catch {
    return []
  }
}

function markArticleAsRead(slug: string): void {
  if (typeof window === "undefined") return
  const currentMonth = new Date().toISOString().slice(0, 7)
  const reads = getUsedReads()
  if (!reads.includes(slug)) {
    reads.push(slug)
  }
  localStorage.setItem(READS_STORAGE_KEY, JSON.stringify({ month: currentMonth, reads }))
}

// Simple markdown renderer for article content
function renderContent(content: string) {
  return content.split("\n").map((line, i) => {
    if (line.startsWith("# ")) {
      return <h2 key={i}>{line.slice(2)}</h2>
    }
    if (line.startsWith("## ")) {
      return <h2 key={i}>{line.slice(3)}</h2>
    }
    if (line.startsWith("### ")) {
      return <h3 key={i}>{line.slice(4)}</h3>
    }
    if (line.startsWith("- ")) {
      return <li key={i}>{line.slice(2)}</li>
    }
    if (line.startsWith("1. ") || line.startsWith("2. ") || line.startsWith("3. ")) {
      return <li key={i}>{line.slice(3)}</li>
    }
    if (line.startsWith("---")) {
      return <hr key={i} />
    }
    if (line.startsWith("*") && line.endsWith("*")) {
      return <p key={i} className="italic text-muted-foreground">{line.slice(1, -1)}</p>
    }
    if (line.trim() === "") {
      return null
    }
    return <p key={i}>{line}</p>
  })
}

export default function ArticlePage({ article }: ArticlePageProps) {
  const { data: session, status } = useSession()
  const { planType, isLoading: subscriptionLoading } = useSubscription()
  const [hasAccess, setHasAccess] = useState(false)
  const [usedReads, setUsedReads] = useState<string[]>([])

  useEffect(() => {
    setUsedReads(getUsedReads())
  }, [])

  const readsRemaining = Math.max(0, MAX_FREE_READS - usedReads.length)
  const hasAlreadyReadThis = usedReads.includes(article.slug)

  const isLoading = status === "loading" || subscriptionLoading
  const isLoggedIn = !!session
  const hasUnlimitedReading = planType === "unlimited"

  // Free articles are always accessible
  // Premium articles require: unlimited subscription OR available free reads OR already read this article
  const canViewContent = !article.premium || hasUnlimitedReading || hasAccess || hasAlreadyReadThis

  const handleContinueReading = () => {
    markArticleAsRead(article.slug)
    setUsedReads(getUsedReads())
    setHasAccess(true)
  }

  return (
    <article className="min-h-screen">
      {/* Article Header */}
      <header className="container mx-auto px-4 pt-12 pb-8 max-w-2xl">
        {/* Category & Meta */}
        <div className="flex items-center gap-3 mb-6">
          {article.premium && <PremiumIndicator size="md" />}
          <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {article.tags[0]}
          </span>
          <span className="text-muted-foreground">·</span>
          <span className="text-xs text-muted-foreground">{article.readTime}</span>
        </div>

        {/* Title */}
        <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-6 text-balance">
          {article.title}
        </h1>

        {/* Excerpt */}
        <p className="font-serif text-xl text-muted-foreground leading-relaxed mb-8">
          {article.excerpt}
        </p>

        {/* Author & Date */}
        <div className="flex items-center gap-4 pb-8 border-b border-border">
          <div className="flex-1">
            <p className="font-medium">{article.author}</p>
            <time className="text-sm text-muted-foreground" dateTime={article.publishedAt}>
              {new Date(article.publishedAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric"
              })}
            </time>
          </div>
        </div>
      </header>

      {/* Article Content */}
      <div className="container mx-auto px-4 max-w-2xl">
        {isLoading ? (
          <div className="animate-pulse space-y-4 py-8">
            <div className="h-4 bg-muted rounded w-full" />
            <div className="h-4 bg-muted rounded w-full" />
            <div className="h-4 bg-muted rounded w-5/6" />
            <div className="h-4 bg-muted rounded w-full" />
            <div className="h-4 bg-muted rounded w-4/6" />
          </div>
        ) : canViewContent ? (
          <div className="prose py-8">
            {renderContent(article.content)}
          </div>
        ) : (
          <>
            {/* Teaser content with fade */}
            <div className="prose py-8 content-fade">
              {renderContent(article.content.split("\n").slice(0, 15).join("\n"))}
            </div>

            {/* Paywall */}
            <Paywall
              isLoggedIn={isLoggedIn}
              hasReadsRemaining={readsRemaining > 0}
              readsRemaining={readsRemaining}
              onContinueReading={handleContinueReading}
            />
          </>
        )}

        {/* Tags */}
        <footer className="py-12 border-t border-border">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground mb-4">
            Topics
          </p>
          <div className="flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="font-normal">
                {tag}
              </Badge>
            ))}
          </div>
        </footer>
      </div>
    </article>
  )
}

export const getStaticPaths: GetStaticPaths = async () => {
  const articles = getAllArticles()
  const paths = articles.map((article) => ({
    params: { slug: article.slug },
  }))

  return {
    paths,
    fallback: false,
  }
}

export const getStaticProps: GetStaticProps<ArticlePageProps> = async ({ params }) => {
  const slug = params?.slug as string
  const article = getArticleBySlug(slug)

  if (!article) {
    return { notFound: true }
  }

  return {
    props: {
      article,
    },
  }
}
