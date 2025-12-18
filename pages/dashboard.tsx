import { useSession } from "next-auth/react"
import { useRouter } from "next/router"
import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useSubscription } from "@/lib/hooks/useSubscription"
import { SubscriptionCard } from "@/components/subscription-card"

// Same storage key as article page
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

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const { planType, hasActiveSubscription, subscriptionId, status: subStatus, isLoading } = useSubscription()
  const router = useRouter()
  const [usedReads, setUsedReads] = useState<string[]>([])

  const isUnlimited = planType === "unlimited"

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/dashboard")
    }
  }, [status, router])

  useEffect(() => {
    setUsedReads(getUsedReads())
  }, [])

  if (status === "loading" || isLoading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded w-1/3" />
          <div className="h-4 bg-muted rounded w-1/2" />
        </div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  const readsRemaining = MAX_FREE_READS - usedReads.length

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Profile</h1>
        <p className="text-muted-foreground">
          Welcome back, {session.user.name || "Reader"}!
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {/* Subscription Status */}
        <SubscriptionCard
          planType={planType}
          hasActiveSubscription={hasActiveSubscription}
          isLoading={isLoading}
          variant="compact"
        />

        {/* Reading Stats */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Premium Reads</CardTitle>
            <CardDescription>This month&apos;s usage</CardDescription>
          </CardHeader>
          <CardContent>
            {isUnlimited ? (
              <p className="text-2xl font-bold text-primary">Unlimited</p>
            ) : (
              <>
                <p className="text-2xl font-bold">
                  {readsRemaining} <span className="text-lg font-normal text-muted-foreground">/ {MAX_FREE_READS}</span>
                </p>
                <p className="text-sm text-muted-foreground">
                  {readsRemaining > 0 ? "free reads remaining" : "No free reads left"}
                </p>
              </>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
            <CardDescription>Common tasks</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button className="w-full" variant="outline" asChild>
              <Link href="/articles">Browse Articles</Link>
            </Button>
            <Button className="w-full" variant="outline" asChild>
              <Link href="/account">Account Settings</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Articles Read */}
      {usedReads.length > 0 && !isUnlimited && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Articles Read This Month</CardTitle>
            <CardDescription>Your premium article reading history</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {usedReads.map((slug) => (
                <li key={slug}>
                  <Link
                    href={`/articles/${slug}`}
                    className="text-primary hover:underline"
                  >
                    {slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
                  </Link>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Upgrade CTA */}
      {!isUnlimited && (
        <Card className="mt-8 bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle>Upgrade to Unlimited</CardTitle>
            <CardDescription>
              Get unlimited access to all premium content for just $12.99/month.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/pricing">View Plans</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
