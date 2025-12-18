import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { PremiumIndicator } from "@/components/premium-indicator"
import type { Article } from "@/lib/articles"

interface ArticleCardProps {
  article: Article
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Link href={`/articles/${article.slug}`} className="group block">
      <article className="h-full border-b border-border pb-6 transition-colors">
        {/* Meta row */}
        <div className="flex items-center gap-3 mb-3">
          {article.premium ? (
            <PremiumIndicator />
          ) : (
            <Badge variant="outline" className="text-muted-foreground">Free</Badge>
          )}
          <span className="text-xs text-muted-foreground uppercase tracking-wide">
            {article.tags[0]}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-display text-xl font-semibold leading-tight mb-2 group-hover:text-muted-foreground transition-colors">
          {article.title}
        </h3>

        {/* Excerpt */}
        <p className="font-serif text-muted-foreground leading-relaxed line-clamp-2 mb-4">
          {article.excerpt}
        </p>

        {/* Footer */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">{article.author}</span>
          <span className="text-border">·</span>
          <time dateTime={article.publishedAt}>
            {new Date(article.publishedAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </time>
          <span className="text-border">·</span>
          <span>{article.readTime}</span>
        </div>
      </article>
    </Link>
  )
}

// Featured article card with larger typography
export function FeaturedArticleCard({ article }: ArticleCardProps) {
  return (
    <Link href={`/articles/${article.slug}`} className="group block">
      <article className="border-b-2 border-foreground pb-8">
        {/* Meta row */}
        <div className="flex items-center gap-3 mb-4">
          {article.premium ? (
            <PremiumIndicator size="md" />
          ) : (
            <Badge variant="outline" className="text-muted-foreground">Free</Badge>
          )}
          <span className="text-xs text-muted-foreground uppercase tracking-wide">
            {article.tags[0]}
          </span>
        </div>

        {/* Title */}
        <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight mb-4 group-hover:text-muted-foreground transition-colors text-balance">
          {article.title}
        </h2>

        {/* Excerpt */}
        <p className="font-serif text-lg text-muted-foreground leading-relaxed mb-6 max-w-2xl">
          {article.excerpt}
        </p>

        {/* Footer */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">{article.author}</span>
          <span className="text-border">·</span>
          <time dateTime={article.publishedAt}>
            {new Date(article.publishedAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </time>
          <span className="text-border">·</span>
          <span>{article.readTime}</span>
        </div>
      </article>
    </Link>
  )
}
