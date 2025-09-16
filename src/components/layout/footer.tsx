import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t bg-muted/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">RedditGrowth</h3>
            <p className="text-muted-foreground text-sm">
              Scale your Reddit presence with AI-powered tools for content creation and lead generation.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Product</h4>
            <nav className="space-y-2">
              <Link href="/features" className="text-sm text-muted-foreground hover:text-foreground block">
                Features
              </Link>
              <Link href="/pricing" className="text-sm text-muted-foreground hover:text-foreground block">
                Pricing
              </Link>
              <Link href="/templates" className="text-sm text-muted-foreground hover:text-foreground block">
                Templates
              </Link>
            </nav>
          </div>
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Support</h4>
            <nav className="space-y-2">
              <Link href="/help" className="text-sm text-muted-foreground hover:text-foreground block">
                Help Center
              </Link>
              <Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground block">
                Contact
              </Link>
              <Link href="/status" className="text-sm text-muted-foreground hover:text-foreground block">
                Status
              </Link>
            </nav>
          </div>
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Legal</h4>
            <nav className="space-y-2">
              <Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground block">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-sm text-muted-foreground hover:text-foreground block">
                Terms of Service
              </Link>
            </nav>
          </div>
        </div>
        <div className="border-t mt-8 pt-8">
          <p className="text-center text-sm text-muted-foreground">
            © 2024 RedditGrowth. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}