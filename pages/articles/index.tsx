import { GetStaticProps } from "next"
import Link from "next/link"
import { useSession } from "next-auth/react"
import { getAllArticles, type Article } from "@/lib/articles"
import { ArticleCard } from "@/components/article-card"
import { Badge } from "@/components/ui/badge"
import { useSubscription } from "@/lib/hooks/useSubscription"

interface ArticlesPageProps {
  articles: Article[]
}

export default function ArticlesPage({ articles }: ArticlesPageProps) {
  const { data: session } = useSession()
  const { planType, isLoading } = useSubscription()

  const freeArticles = articles.filter((a) => !a.premium)
  const premiumArticles = articles.filter((a) => a.premium)

  const isUnlimited = planType === "unlimited"

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Articles</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Explore our collection of free and premium articles.
          {!session && " Sign in to unlock 3 free premium reads per month."}
        </p>
      </div>

      {/* Premium Articles */}
      <section className="mb-16">
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-2xl font-semibold">Premium Articles</h2>
          <Badge>Premium</Badge>
          <span className="mx-2 text-muted-foreground">|</span>
          {isLoading ? (
            <Badge variant="outline" className="animate-pulse">Loading...</Badge>
          ) : !session ? (
            <Link href="/login?callbackUrl=/articles">
              <Badge variant="outline" className="cursor-pointer hover:bg-muted">
                Sign in for access
              </Badge>
            </Link>
          ) : isUnlimited ? (
            <Badge variant="default" className="bg-green-600 hover:bg-green-600">
              Unlimited Access
            </Badge>
          ) : (
            <Badge variant="secondary">
              Free Tier - 3 reads/month
            </Badge>
          )}
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {premiumArticles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>

      {/* Free Articles */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-2xl font-semibold">Free Articles</h2>
          <Badge variant="secondary">Free</Badge>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {freeArticles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>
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
