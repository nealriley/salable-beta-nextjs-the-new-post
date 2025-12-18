import { GetStaticProps } from "next"
import Link from "next/link"
import { useSession } from "next-auth/react"
import { getAllArticles, type Article } from "@/lib/articles"
import { ArticleCard, FeaturedArticleCard } from "@/components/article-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useSubscription } from "@/lib/hooks/useSubscription"

interface PremiumPageProps {
  articles: Article[]
}

export default function PremiumPage({ articles }: PremiumPageProps) {
  const { data: session } = useSession()
  const { planType, isLoading } = useSubscription()

  const featuredArticle = articles[0]
  const otherArticles = articles.slice(1)

  const isUnlimited = planType === "unlimited"

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <header className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <Badge variant="premium">Premium</Badge>
          {isLoading ? (
            <Badge variant="outline" className="animate-pulse">Loading...</Badge>
          ) : !session ? (
            <Link href="/login?callbackUrl=/premium">
              <Badge variant="premium-muted" className="cursor-pointer">
                Sign in for 3 free reads
              </Badge>
            </Link>
          ) : isUnlimited ? (
            <Badge variant="premium-outline">
              Unlimited Access
            </Badge>
          ) : (
            <Badge variant="premium-outline">
              3 reads/month
            </Badge>
          )}
        </div>

        <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
          Premium Articles
        </h1>
        <p className="font-serif text-lg text-muted-foreground max-w-2xl mb-6">
          In-depth analysis, expert insights, and exclusive content for discerning readers.
        </p>

        {!session && (
          <div className="flex gap-4">
            <Button asChild>
              <Link href="/login?callbackUrl=/premium">Sign in for Free Reads</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/pricing">View Plans</Link>
            </Button>
          </div>
        )}

        {session && !isUnlimited && (
          <Button
            asChild
            className="bg-[var(--premium)] hover:bg-[var(--premium)]/90 text-[var(--premium-foreground)]"
          >
            <Link href="/pricing">Upgrade to Unlimited</Link>
          </Button>
        )}
      </header>

      {/* Featured Article */}
      {featuredArticle && (
        <section className="mb-12">
          <FeaturedArticleCard article={featuredArticle} />
        </section>
      )}

      {/* Other Articles */}
      {otherArticles.length > 0 && (
        <section>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherArticles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </section>
      )}

      {/* Empty state */}
      {articles.length === 0 && (
        <div className="text-center py-16">
          <p className="text-muted-foreground">No premium articles available yet.</p>
        </div>
      )}
    </div>
  )
}

export const getStaticProps: GetStaticProps<PremiumPageProps> = async () => {
  const allArticles = getAllArticles()
  const premiumArticles = allArticles.filter((a) => a.premium)

  return {
    props: {
      articles: premiumArticles,
    },
  }
}
