import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border bg-background mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <span className="font-display text-xl font-bold">The New Post</span>
            </Link>
            <p className="font-serif text-sm text-muted-foreground max-w-sm">
              Thoughtful perspectives on technology, culture, and the ideas shaping our world.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground mb-4">
              Content
            </p>
            <nav className="flex flex-col gap-2">
              <Link href="/articles" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                All Articles
              </Link>
              <Link href="/premium" className="text-sm text-[var(--premium)] hover:text-[var(--premium)]/80 transition-colors">
                Premium
              </Link>
              <Link href="/pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Pricing
              </Link>
            </nav>
          </div>

          {/* Account */}
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground mb-4">
              Account
            </p>
            <nav className="flex flex-col gap-2">
              <Link href="/login" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Sign In
              </Link>
              <Link href="/account" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Account
              </Link>
            </nav>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} The New Post. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Powered by{" "}
            <a
              href="https://salable.app"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              Salable
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
