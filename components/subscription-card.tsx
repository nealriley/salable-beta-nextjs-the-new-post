import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { SubscriptionBadge } from "./subscription-badge"

interface SubscriptionCardProps {
  planType: "free" | "unlimited" | null
  hasActiveSubscription: boolean
  subscriptionId?: string | null
  status?: string | null
  isLoading?: boolean
  variant?: "compact" | "full"
}

export function SubscriptionCard({
  planType,
  hasActiveSubscription,
  subscriptionId,
  status,
  isLoading,
  variant = "full",
}: SubscriptionCardProps) {
  const isUnlimited = planType === "unlimited"

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Your Plan</CardTitle>
          <CardDescription>Loading subscription status...</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="animate-pulse h-6 bg-muted rounded w-24" />
        </CardContent>
      </Card>
    )
  }

  if (variant === "compact") {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Your Plan</CardTitle>
          <CardDescription>Current subscription status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <SubscriptionBadge planType={planType} />
            {!isUnlimited && (
              <Button size="sm" variant="outline" asChild>
                <Link href="/pricing">Upgrade</Link>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Subscription</CardTitle>
        <CardDescription>Manage your subscription plan</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Current Plan</p>
            <p className="text-sm text-muted-foreground">
              {isUnlimited
                ? "Unlimited access to all content"
                : "3 free premium reads per month"}
            </p>
          </div>
          <SubscriptionBadge planType={planType} />
        </div>

        {/* Subscription Details */}
        {hasActiveSubscription && (
          <div className="pt-4 border-t space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Status</span>
              <Badge variant="outline" className="capitalize">
                {status || "active"}
              </Badge>
            </div>
            {subscriptionId && (
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subscription ID</span>
                <code className="text-xs bg-muted px-2 py-0.5 rounded">
                  {subscriptionId.slice(0, 20)}...
                </code>
              </div>
            )}
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Billing</span>
              <span>Monthly</span>
            </div>
          </div>
        )}

        <div className="pt-4 border-t flex gap-4">
          {isUnlimited ? (
            <Button variant="outline" asChild>
              <Link href="/pricing">View Plans</Link>
            </Button>
          ) : (
            <Button asChild>
              <Link href="/pricing">Upgrade to Unlimited</Link>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
