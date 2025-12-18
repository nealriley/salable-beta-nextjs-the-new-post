import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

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
      <Card className="my-8 border-primary/20 bg-primary/5">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Sign in to continue reading</CardTitle>
          <CardDescription>
            Create a free account to get 3 premium article reads per month.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4">
          <Button size="lg" asChild>
            <Link href="/login">Sign in with GitHub</Link>
          </Button>
          <p className="text-sm text-muted-foreground text-center">
            Already have an account?{" "}
            <Link href="/login" className="underline">
              Sign in
            </Link>
          </p>
        </CardContent>
      </Card>
    )
  }

  if (hasReadsRemaining && onContinueReading) {
    return (
      <Card className="my-8 border-primary/20 bg-primary/5">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Premium Article</CardTitle>
          <CardDescription>
            You have {readsRemaining} free {readsRemaining === 1 ? "read" : "reads"} remaining this month.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4">
          <Button size="lg" onClick={onContinueReading}>
            Use 1 Free Read
          </Button>
          <p className="text-sm text-muted-foreground text-center">
            Or{" "}
            <Link href="/pricing" className="underline">
              upgrade to Unlimited
            </Link>{" "}
            for unrestricted access.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="my-8 border-destructive/20 bg-destructive/5">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">Upgrade to Continue Reading</CardTitle>
        <CardDescription>
          You've used all your free premium reads for this month.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-4">
        <Button size="lg" asChild>
          <Link href="/pricing">Upgrade to Unlimited - $12.99/mo</Link>
        </Button>
        <p className="text-sm text-muted-foreground text-center">
          Get unlimited access to all premium content.
        </p>
      </CardContent>
    </Card>
  )
}
