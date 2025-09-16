import { ModernHero } from '@/components/landing/modern-hero'
import { ModernFeatures } from '@/components/landing/modern-features'
import { Testimonials } from '@/components/landing/testimonials'
import { ModernPricing } from '@/components/landing/modern-pricing'
import { FinalCTA } from '@/components/landing/final-cta'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <Header />
      <main>
        <ModernHero />
        <ModernFeatures />
        <Testimonials />
        <ModernPricing />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}