import { useState, useEffect, useRef } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/router"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useSubscription } from "@/lib/hooks/useSubscription"

interface Plan {
  name: string
  price: string
  interval: string
  description: string
  features: string[]
  planKey: "free" | "unlimited"
  highlighted?: boolean
}

const plans: Plan[] = [
  {
    name: "Free",
    price: "$0",
    interval: "month",
    description: "Perfect for casual readers",
    features: [
      "Access to all free articles",
      "3 premium article reads per month",
      "Save reading progress",
    ],
    planKey: "free",
  },
  {
    name: "Unlimited",
    price: "$12.99",
    interval: "month",
    description: "For avid readers and professionals",
    features: [
      "Unlimited premium article access",
      "Early access to new content",
      "Priority support",
    ],
    planKey: "unlimited",
    highlighted: true,
  },
]

export default function PricingPage() {
  const { data: session } = useSession()
  const { planType, subscriptionId, isLoading, refetch } = useSubscription()
  const router = useRouter()
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null)
  const [showCancelConfirm, setShowCancelConfirm] = useState(false)
  const [isCancelling, setIsCancelling] = useState(false)
  const [cancelSuccess, setCancelSuccess] = useState(false)
  const cancelConfirmRef = useRef<HTMLDivElement>(null)

  // Scroll to cancel confirmation when it appears
  useEffect(() => {
    if (showCancelConfirm && cancelConfirmRef.current) {
      cancelConfirmRef.current.scrollIntoView({ behavior: "smooth", block: "center" })
    }
  }, [showCancelConfirm])

  // Determine current plan for badge display
  const isFreePlan = session && planType === "free"
  const isUnlimitedPlan = planType === "unlimited"

  const handleCancelSubscription = async () => {
    if (!subscriptionId) return

    setIsCancelling(true)
    try {
      const response = await fetch("/api/cancel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subscriptionId }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || "Failed to cancel subscription")
      }

      setCancelSuccess(true)
      setShowCancelConfirm(false)
      // Refetch subscription data after a brief delay to allow Salable to process
      setTimeout(() => {
        refetch()
      }, 1000)
    } catch (error) {
      console.error("Cancel error:", error)
      alert(error instanceof Error ? error.message : "Failed to cancel subscription. Please try again.")
    } finally {
      setIsCancelling(false)
    }
  }

  const handleSubscribe = async (plan: Plan) => {
    if (!session) {
      router.push(`/login?callbackUrl=${encodeURIComponent("/pricing")}`)
      return
    }

    setLoadingPlan(plan.planKey)

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: plan.planKey }),
      })

      if (!response.ok) {
        throw new Error("Failed to create checkout")
      }

      const { url } = await response.json()
      window.location.href = url
    } catch (error) {
      console.error("Checkout error:", error)
      alert("Failed to start checkout. Please try again.")
    } finally {
      setLoadingPlan(null)
    }
  }

  return (
    <div className="container mx-auto px-4 py-16">
      {/* Header */}
      <header className="text-center mb-16">
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
          Simple, Transparent Pricing
        </h1>
        <p className="font-serif text-lg text-muted-foreground max-w-xl mx-auto">
          Choose the plan that works best for you. Start free and upgrade anytime.
        </p>
      </header>

      {/* Plans */}
      <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto mb-16">
        {plans.map((plan) => {
          const isCurrentPlan =
            (plan.planKey === "free" && isFreePlan) ||
            (plan.planKey === "unlimited" && isUnlimitedPlan)

          return (
            <div
              key={plan.name}
              className={`relative p-8 border rounded-sm ${
                plan.highlighted
                  ? "border-[var(--premium)] bg-[var(--premium-muted)]"
                  : "border-border"
              } ${isCurrentPlan ? "ring-2 ring-[var(--premium)]" : ""}`}
              data-slot="card"
            >
              {/* Badge */}
              {isCurrentPlan ? (
                <Badge variant="premium" className="absolute -top-3 left-6">
                  Current Plan
                </Badge>
              ) : plan.highlighted ? (
                <Badge variant="premium" className="absolute -top-3 left-6">
                  Most Popular
                </Badge>
              ) : null}

              {/* Plan name */}
              <h3 className="font-display text-2xl font-bold mb-1">{plan.name}</h3>
              <p className="text-sm text-muted-foreground mb-6">{plan.description}</p>

              {/* Price */}
              <div className="mb-8">
                <span className="font-display text-5xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground">/{plan.interval}</span>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3 text-sm">
                    <svg
                      className={`h-5 w-5 shrink-0 ${
                        plan.highlighted ? "text-[var(--premium)]" : "text-foreground"
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              {isLoading ? (
                <Button className="w-full" disabled>
                  Loading...
                </Button>
              ) : isCurrentPlan && plan.planKey === "unlimited" ? (
                <div className="space-y-3">
                  <Button className="w-full" variant="secondary" disabled>
                    Current Plan
                  </Button>
                  {!showCancelConfirm && !cancelSuccess && (
                    <Button
                      className="w-full text-muted-foreground hover:text-destructive hover:border-destructive/50"
                      variant="ghost"
                      onClick={() => setShowCancelConfirm(true)}
                    >
                      Cancel Subscription
                    </Button>
                  )}
                </div>
              ) : isCurrentPlan ? (
                <Button className="w-full" variant="secondary" disabled>
                  Current Plan
                </Button>
              ) : plan.planKey === "free" && isUnlimitedPlan ? (
                <Button className="w-full" variant="outline" disabled>
                  Included in Unlimited
                </Button>
              ) : (
                <Button
                  className={`w-full ${
                    plan.highlighted
                      ? "bg-[var(--premium)] hover:bg-[var(--premium)]/90 text-[var(--premium-foreground)]"
                      : ""
                  }`}
                  variant={plan.highlighted ? "default" : "outline"}
                  onClick={() => handleSubscribe(plan)}
                  disabled={loadingPlan !== null}
                >
                  {loadingPlan === plan.planKey
                    ? "Redirecting..."
                    : plan.planKey === "free"
                    ? "Get Started Free"
                    : "Upgrade Now"}
                </Button>
              )}
            </div>
          )
        })}
      </div>

      {/* Cancel Confirmation */}
      {showCancelConfirm && (
        <div
          ref={cancelConfirmRef}
          className="max-w-md mx-auto mb-16 p-6 border border-destructive/50 rounded-sm bg-destructive/5"
        >
          <h3 className="font-display text-xl font-bold mb-2 text-destructive">
            Cancel Subscription?
          </h3>
          <p className="text-sm text-muted-foreground mb-6">
            Are you sure you want to cancel your Unlimited subscription? You&apos;ll lose access to
            unlimited premium articles and will be moved to the Free plan.
          </p>
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => setShowCancelConfirm(false)}
              disabled={isCancelling}
              className="flex-1"
            >
              Keep Subscription
            </Button>
            <Button
              variant="destructive"
              onClick={handleCancelSubscription}
              disabled={isCancelling}
              className="flex-1"
            >
              {isCancelling ? "Cancelling..." : "Yes, Cancel"}
            </Button>
          </div>
        </div>
      )}

      {/* Cancel Success Message */}
      {cancelSuccess && (
        <div className="max-w-md mx-auto mb-16 p-6 border border-primary/30 rounded-sm bg-primary/5">
          <div className="flex items-start gap-3">
            <svg
              className="h-5 w-5 shrink-0 text-primary mt-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            <div>
              <h3 className="font-display text-lg font-bold mb-1">
                Subscription Cancelled
              </h3>
              <p className="text-sm text-muted-foreground">
                Your subscription has been cancelled successfully. You&apos;ve been moved to the Free plan.
                Thank you for being a subscriber!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Footer note */}
      <div className="text-center">
        <p className="text-sm text-muted-foreground">
          30-day money-back guarantee. Cancel anytime.
        </p>
      </div>
    </div>
  )
}
