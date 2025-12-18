import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface PaywallProps {
  isLoggedIn: boolean
  hasReadsRemaining?: boolean
  readsRemaining?: number
  onContinueReading?: () => void
}

export function Paywall({
  isLoggedIn,
  hasReadsRemaining = false,
  readsRemaining = 0,
  onContinueReading
}: PaywallProps) {
  if (!isLoggedIn) {
    return (
      <div className="relative my-12">
        {/* Decorative line */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

        <div className="py-12 text-center">
          <Badge variant="premium-muted" className="mb-4">Premium Content</Badge>

          <h3 className="font-display text-2xl md:text-3xl font-semibold mb-3">
            Sign in to continue reading
          </h3>

          <p className="font-serif text-muted-foreground mb-8 max-w-md mx-auto">
            Create a free account to get 3 premium article reads per month.
          </p>

          <Button size="lg" asChild className="mb-4">
            <Link href="/login">Sign in with GitHub</Link>
          </Button>

          <p className="text-sm text-muted-foreground">
            Want unlimited access?{" "}
            <Link href="/pricing" className="text-[var(--premium)] hover:underline font-medium">
              View plans
            </Link>
          </p>
        </div>

        {/* Decorative line */}
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>
    )
  }

  if (hasReadsRemaining && onContinueReading) {
    return (
      <div className="relative my-12">
        {/* Decorative line */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--premium)]/30 to-transparent" />

        <div className="py-12 text-center">
          <Badge variant="premium-subtle" className="mb-4">Premium</Badge>

          <h3 className="font-display text-2xl md:text-3xl font-semibold mb-3">
            Continue Reading
          </h3>

          <p className="font-serif text-muted-foreground mb-2">
            Use one of your free monthly reads to unlock this article.
          </p>

          <p className="text-sm text-muted-foreground mb-8">
            <span className="font-medium text-foreground">{readsRemaining}</span> {readsRemaining === 1 ? "read" : "reads"} remaining this month
          </p>

          <Button
            size="lg"
            onClick={onContinueReading}
            className="bg-[var(--premium)] hover:bg-[var(--premium)]/90 text-[var(--premium-foreground)] mb-4"
          >
            Unlock Article
          </Button>

          <p className="text-sm text-muted-foreground">
            Or{" "}
            <Link href="/pricing" className="text-[var(--premium)] hover:underline font-medium">
              upgrade to Unlimited
            </Link>{" "}
            for unrestricted access
          </p>
        </div>

        {/* Decorative line */}
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[var(--premium)]/30 to-transparent" />
      </div>
    )
  }

  // No reads remaining - upgrade CTA
  return (
    <div className="relative my-12">
      {/* Decorative line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="py-12 text-center">
        <Badge variant="outline" className="mb-4 text-muted-foreground">No Reads Remaining</Badge>

        <h3 className="font-display text-2xl md:text-3xl font-semibold mb-3">
          Upgrade to Continue
        </h3>

        <p className="font-serif text-muted-foreground mb-8 max-w-md mx-auto">
          You've used all your free premium reads for this month.
          Upgrade for unlimited access to all content.
        </p>

        <Button
          size="lg"
          asChild
          className="bg-[var(--premium)] hover:bg-[var(--premium)]/90 text-[var(--premium-foreground)] mb-4"
        >
          <Link href="/pricing">Upgrade to Unlimited</Link>
        </Button>

        <p className="text-sm text-muted-foreground">
          Starting at <span className="font-medium text-foreground">$12.99/month</span>
        </p>
      </div>

      {/* Decorative line */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
    </div>
  )
}
