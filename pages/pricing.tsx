import { useState } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/router"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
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
      "Basic support",
    ],
    planKey: "free",
  },
  {
    name: "Unlimited",
    price: "$12.99",
    interval: "month",
    description: "For avid readers and professionals",
    features: [
      "Everything in Free",
      "Unlimited premium article access",
      "Early access to new content",
      "Priority support",
      "No ads",
    ],
    planKey: "unlimited",
    highlighted: true,
  },
]

export default function PricingPage() {
  const { data: session } = useSession()
  const { planType, hasActiveSubscription, isLoading } = useSubscription()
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
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Choose the plan that works best for you. Start free and upgrade anytime.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {plans.map((plan) => {
          const isCurrentPlan =
            (plan.planKey === "free" && isFreePlan) ||
            (plan.planKey === "unlimited" && isUnlimitedPlan)

          return (
          <Card
            key={plan.name}
            className={`relative ${plan.highlighted ? "border-primary shadow-lg" : ""} ${isCurrentPlan ? "ring-2 ring-green-500" : ""}`}
          >
            {isCurrentPlan ? (
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-green-600 hover:bg-green-600">
                Current Plan
              </Badge>
            ) : plan.highlighted ? (
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
                Most Popular
              </Badge>
            ) : null}
            <CardHeader>
              <CardTitle className="text-2xl">{plan.name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground">/{plan.interval}</span>
              </div>
              <ul className="space-y-3">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <svg
                      className="h-5 w-5 text-primary mr-2 shrink-0"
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
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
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
                  className="w-full"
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
            </CardFooter>
          </Card>
          )
        })}
      </div>

      <div className="mt-12 text-center text-sm text-muted-foreground">
        <p>All plans include a 30-day money-back guarantee.</p>
        <p className="mt-2">
          Questions? Contact us at support@thenewpost.example
        </p>
      </div>
    </div>
  )
}
