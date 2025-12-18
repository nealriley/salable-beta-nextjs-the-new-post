import { GetStaticPaths, GetStaticProps } from "next"
import { useSession } from "next-auth/react"
import { useState, useEffect } from "react"
import { getAllArticles, getArticleBySlug, type Article } from "@/lib/articles"
import { Badge } from "@/components/ui/badge"
import { Paywall } from "@/components/paywall"
import { useEntitlements } from "@/lib/hooks/useEntitlements"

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

export default function ArticlePage({ article }: ArticlePageProps) {
  const { data: session, status } = useSession()
  const { hasUnlimitedReading, isLoading: entitlementsLoading } = useEntitlements()
  const [hasAccess, setHasAccess] = useState(false)
  const [usedReads, setUsedReads] = useState<string[]>([])

  useEffect(() => {
    setUsedReads(getUsedReads())
  }, [])

  const readsRemaining = Math.max(0, MAX_FREE_READS - usedReads.length)
  const hasAlreadyReadThis = usedReads.includes(article.slug)

  const isLoading = status === "loading" || entitlementsLoading
  const isLoggedIn = !!session

  // Free articles are always accessible
  // Premium articles require: unlimited subscription OR available free reads OR already read this article
  const canViewContent = !article.premium || hasUnlimitedReading || hasAccess || hasAlreadyReadThis

  const handleContinueReading = () => {
    markArticleAsRead(article.slug)
    setUsedReads(getUsedReads())
    setHasAccess(true)
  }

  return (
    <article className="container mx-auto px-4 py-12 max-w-3xl">
      {/* Article Header */}
      <header className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <Badge variant={article.premium ? "default" : "secondary"}>
            {article.premium ? "Premium" : "Free"}
          </Badge>
          <span className="text-sm text-muted-foreground">{article.readTime}</span>
        </div>
        <h1 className="text-4xl font-bold mb-4">{article.title}</h1>
        <p className="text-xl text-muted-foreground mb-4">{article.excerpt}</p>
        <div className="flex items-center justify-between text-sm text-muted-foreground border-b pb-4">
          <span>By {article.author}</span>
          <span>{new Date(article.publishedAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric"
          })}</span>
        </div>
      </header>

      {/* Article Content or Paywall */}
      {isLoading ? (
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-muted rounded w-full" />
          <div className="h-4 bg-muted rounded w-5/6" />
          <div className="h-4 bg-muted rounded w-4/6" />
        </div>
      ) : canViewContent ? (
        <div className="prose prose-gray dark:prose-invert max-w-none">
          {/* Render markdown content */}
          {article.content.split("\n").map((paragraph, i) => {
            if (paragraph.startsWith("# ")) {
              return <h1 key={i} className="text-3xl font-bold mt-8 mb-4">{paragraph.slice(2)}</h1>
            }
            if (paragraph.startsWith("## ")) {
              return <h2 key={i} className="text-2xl font-semibold mt-6 mb-3">{paragraph.slice(3)}</h2>
            }
            if (paragraph.startsWith("### ")) {
              return <h3 key={i} className="text-xl font-semibold mt-4 mb-2">{paragraph.slice(4)}</h3>
            }
            if (paragraph.startsWith("- ")) {
              return <li key={i} className="ml-4">{paragraph.slice(2)}</li>
            }
            if (paragraph.startsWith("1. ") || paragraph.startsWith("2. ") || paragraph.startsWith("3. ")) {
              return <li key={i} className="ml-4 list-decimal">{paragraph.slice(3)}</li>
            }
            if (paragraph.startsWith("---")) {
              return <hr key={i} className="my-8" />
            }
            if (paragraph.startsWith("*") && paragraph.endsWith("*")) {
              return <p key={i} className="italic text-muted-foreground">{paragraph.slice(1, -1)}</p>
            }
            if (paragraph.trim() === "") {
              return <br key={i} />
            }
            return <p key={i} className="mb-4">{paragraph}</p>
          })}
        </div>
      ) : (
        <>
          {/* Show teaser content */}
          <div className="prose prose-gray dark:prose-invert max-w-none mb-8">
            {article.content
              .split("\n")
              .slice(0, 15)
              .map((paragraph, i) => {
                if (paragraph.startsWith("# ")) {
                  return <h1 key={i} className="text-3xl font-bold mt-8 mb-4">{paragraph.slice(2)}</h1>
                }
                if (paragraph.startsWith("## ")) {
                  return <h2 key={i} className="text-2xl font-semibold mt-6 mb-3">{paragraph.slice(3)}</h2>
                }
                if (paragraph.startsWith("### ")) {
                  return <h3 key={i} className="text-xl font-semibold mt-4 mb-2">{paragraph.slice(4)}</h3>
                }
                if (paragraph.trim() === "") {
                  return <br key={i} />
                }
                return <p key={i} className="mb-4">{paragraph}</p>
              })}
          </div>

          {/* Gradient fade effect */}
          <div className="relative">
            <div className="absolute inset-x-0 -top-20 h-20 bg-gradient-to-t from-background to-transparent" />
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
      <footer className="mt-12 pt-6 border-t">
        <div className="flex flex-wrap gap-2">
          {article.tags.map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>
      </footer>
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
