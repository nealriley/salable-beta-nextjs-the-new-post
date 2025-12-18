import { useState } from "react"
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
  const { planType, isLoading } = useSubscription()
  const router = useRouter()
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null)

  // Determine current plan for badge display
  const isFreePlan = session && planType === "free"
  const isUnlimitedPlan = planType === "unlimited"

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

      {/* Footer note */}
      <div className="text-center">
        <p className="text-sm text-muted-foreground">
          30-day money-back guarantee. Cancel anytime.
        </p>
      </div>
    </div>
  )
}
