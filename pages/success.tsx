import Link from "next/link"
import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function SuccessPage() {
  useEffect(() => {
    // Could trigger a confetti animation here
    // Could also refresh entitlements cache
  }, [])

  return (
    <div className="container mx-auto px-4 py-24 flex items-center justify-center">
      <Card className="w-full max-w-lg text-center">
        <CardHeader>
          <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
            <svg
              className="h-8 w-8 text-primary"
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
          </div>
          <CardTitle className="text-2xl">Welcome to Unlimited!</CardTitle>
          <CardDescription>
            Your subscription has been activated successfully.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-muted-foreground">
            You now have unlimited access to all premium articles on The New Post.
            Start exploring our exclusive content today!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild>
              <Link href="/articles">Browse Articles</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/dashboard">View Profile</Link>
            </Button>
          </div>

          <p className="text-sm text-muted-foreground">
            A confirmation email has been sent to your email address.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
