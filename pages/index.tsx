import Link from "next/link"
import { useSession } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { getAllArticles } from "@/lib/articles"
import { FeaturedArticleCard, ArticleCard } from "@/components/article-card"
import { useSubscription } from "@/lib/hooks/useSubscription"
import type { GetStaticProps } from "next"
import type { Article } from "@/lib/articles"

interface HomeProps {
  featuredArticle: Article
  recentArticles: Article[]
}

export default function Home({ featuredArticle, recentArticles }: HomeProps) {
  const { data: session } = useSession()
  const { planType } = useSubscription()
  const isUnlimited = planType === "unlimited"

  return (
    <div className="flex flex-col">
      {/* Hero Section - Editorial */}
      <section className="container mx-auto px-4 pt-16 pb-12">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-4">
            Independent Journalism
          </p>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6 text-balance">
            The New Post
          </h1>
          <p className="font-serif text-xl md:text-2xl text-muted-foreground leading-relaxed mb-8 max-w-2xl">
            Thoughtful perspectives on technology, culture, and the ideas shaping our world.
            Start with 3 free reads, upgrade anytime.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" asChild>
              <Link href="/articles">Start Reading</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/pricing">View Plans</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="container mx-auto px-4">
        <div className="h-px bg-border" />
      </div>

      {/* Featured Article */}
      <section className="container mx-auto px-4 py-12">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground mb-8">
          Featured
        </p>
        <FeaturedArticleCard article={featuredArticle} />
      </section>

      {/* Recent Articles */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Recent
          </p>
          <Link
            href="/articles"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            View all
          </Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recentArticles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-4 py-16">
        <div className="h-px bg-border mb-16" />

        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Simple, Fair Access
          </h2>
          <p className="font-serif text-lg text-muted-foreground">
            Quality journalism should be accessible. We offer flexible ways to read.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-4xl font-display font-bold mb-3">Free</div>
            <p className="text-sm text-muted-foreground">
              Browse our free articles anytime. No account required.
            </p>
          </div>

          <div className="text-center">
            <div className="text-4xl font-display font-bold mb-3">3/mo</div>
            <p className="text-sm text-muted-foreground">
              Sign up free and unlock 3 premium articles each month.
            </p>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Badge variant="premium">Unlimited</Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              $12.99/month for unrestricted access to everything.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section - only show for non-unlimited users */}
      {!isUnlimited && (
        <section className="container mx-auto px-4 py-16">
          <div className="h-px bg-border mb-16" />

          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display text-3xl font-bold mb-4">
              {session ? "Upgrade to Unlimited" : "Start Reading Today"}
            </h2>
            <p className="font-serif text-muted-foreground mb-8">
              {session
                ? "Get unlimited access to all premium content for $12.99/month."
                : "Join readers who value thoughtful, independent journalism."
              }
            </p>
            <Button size="lg" asChild>
              <Link href={session ? "/pricing" : "/login"}>
                {session ? "View Plans" : "Create Free Account"}
              </Link>
            </Button>
          </div>
        </section>
      )}
    </div>
  )
}

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  const articles = getAllArticles()

  // Get a premium article for featured
  const featuredArticle = articles.find((a) => a.premium) || articles[0]

  // Get remaining articles for recent section (excluding featured)
  const recentArticles = articles
    .filter((a) => a.slug !== featuredArticle.slug)
    .slice(0, 3)

  return {
    props: {
      featuredArticle,
      recentArticles,
    },
  }
}
