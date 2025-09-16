import { Button } from "@/components/ui/button"
import Link from "next/link"

export function CTA() {
  return (
    <section className="py-24 px-4">
      <div className="container mx-auto">
        <div className="bg-primary rounded-2xl px-8 py-16 text-center text-primary-foreground">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold">
              Ready to Scale Your Reddit Marketing?
            </h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Join thousands of businesses using our platform to generate leads and grow their presence on Reddit.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Button size="lg" variant="secondary" className="text-lg px-8" asChild>
                <Link href="/dashboard">Start Your Free Trial</Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
                <Link href="/contact">Talk to Sales</Link>
              </Button>
            </div>
            <p className="text-sm opacity-75 pt-4">
              No credit card required • 14-day free trial • Cancel anytime
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}