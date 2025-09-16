import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Hero() {
  return (
    <section className="py-24 px-4">
      <div className="container mx-auto text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            Scale Your
            <span className="text-primary"> Reddit </span>
            Presence
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Generate high-quality leads, create engaging content, and grow your community with AI-powered Reddit marketing tools.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <Button size="lg" className="text-lg px-8" asChild>
              <Link href="/signup">Start Growing Today</Link>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent" asChild>
              <Link href="#features">See How It Works</Link>
            </Button>
          </div>
          <div className="pt-12">
            <p className="text-sm text-muted-foreground mb-4">Trusted by 1000+ Reddit marketers</p>
            <div className="flex justify-center items-center space-x-8 opacity-60">
              <div className="h-8 w-24 bg-muted rounded"></div>
              <div className="h-8 w-24 bg-muted rounded"></div>
              <div className="h-8 w-24 bg-muted rounded"></div>
              <div className="h-8 w-24 bg-muted rounded"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}