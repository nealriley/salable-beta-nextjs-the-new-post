import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2">
            <span className="font-semibold">The New Post</span>
            <span className="text-muted-foreground text-sm">
              - Premium content platform
            </span>
          </div>

          <nav className="flex items-center space-x-6 text-sm text-muted-foreground">
            <Link href="/articles" className="hover:text-foreground transition-colors">
              Articles
            </Link>
            <Link href="/pricing" className="hover:text-foreground transition-colors">
              Pricing
            </Link>
            <Link href="/dashboard" className="hover:text-foreground transition-colors">
              Profile
            </Link>
          </nav>
        </div>

        <div className="mt-8 pt-4 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} The New Post. Built with Salable.</p>
        </div>
      </div>
    </footer>
  )
}
