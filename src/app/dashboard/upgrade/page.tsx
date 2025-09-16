'use client'

import { useSession } from 'next-auth/react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Check, Zap, Crown, Star } from 'lucide-react'

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: '/month',
    description: 'Perfect for getting started',
    features: [
      '5 Reddit templates',
      'Basic analytics',
      'Manual posting',
      'Community support'
    ],
    tier: 'FREE',
    current: false,
    popular: false,
    icon: Star
  },
  {
    name: 'Premium',
    price: '$29',
    period: '/month',
    description: 'For growing businesses',
    features: [
      'Unlimited templates',
      'AI lead generation',
      'Advanced analytics',
      'Auto-scheduling',
      'Response suggestions',
      'Email support',
      'Custom subreddit monitoring'
    ],
    tier: 'PREMIUM',
    current: false,
    popular: true,
    icon: Zap
  },
  {
    name: 'Enterprise',
    price: '$99',
    period: '/month',
    description: 'For large organizations',
    features: [
      'Everything in Premium',
      'Team collaboration',
      'White-label reports',
      'API access',
      'Custom integrations',
      'Dedicated support',
      'Advanced compliance'
    ],
    tier: 'ENTERPRISE',
    current: false,
    popular: false,
    icon: Crown
  }
]

export default function UpgradePage() {
  const { data: session } = useSession()
  const currentTier = session?.user?.subscriptionTier || 'FREE'

  const handleUpgrade = (tier: string) => {
    // In a real app, this would integrate with Stripe
    console.log(`Upgrading to ${tier}`)
    // Redirect to Stripe Checkout or handle payment
  }

  return (
    <div className="container max-w-6xl mx-auto p-6">
      <div className="text-center space-y-4 mb-8">
        <h1 className="text-4xl font-bold">Upgrade Your Plan</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Unlock powerful features to grow your Reddit presence and generate more leads
        </p>
        {currentTier !== 'FREE' && (
          <Badge variant="secondary" className="text-sm">
            Current Plan: {currentTier}
          </Badge>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan) => {
          const Icon = plan.icon
          const isCurrent = plan.tier === currentTier

          return (
            <Card key={plan.name} className={`relative ${plan.popular ? 'border-primary' : ''}`}>
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground">
                    Most Popular
                  </Badge>
                </div>
              )}

              <CardHeader className="text-center">
                <div className="flex justify-center mb-2">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
                <div className="text-center">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className="w-full"
                  variant={isCurrent ? 'secondary' : plan.popular ? 'default' : 'outline'}
                  disabled={isCurrent}
                  onClick={() => handleUpgrade(plan.tier)}
                >
                  {isCurrent ? 'Current Plan' :
                   plan.tier === 'FREE' ? 'Downgrade' :
                   `Upgrade to ${plan.name}`}
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="mt-12 text-center space-y-4">
        <h2 className="text-2xl font-bold">Why Upgrade?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="text-center">
            <Zap className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="font-semibold mb-2">AI-Powered Features</h3>
            <p className="text-sm text-muted-foreground">
              Let AI help you find leads and generate engaging responses
            </p>
          </div>
          <div className="text-center">
            <Star className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="font-semibold mb-2">Advanced Analytics</h3>
            <p className="text-sm text-muted-foreground">
              Track your performance with detailed insights and reports
            </p>
          </div>
          <div className="text-center">
            <Crown className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="font-semibold mb-2">Priority Support</h3>
            <p className="text-sm text-muted-foreground">
              Get help when you need it with dedicated customer support
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}