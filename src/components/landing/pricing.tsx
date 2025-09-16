import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Check } from "lucide-react"
import Link from "next/link"

const plans = [
  {
    name: "Starter",
    price: "$29",
    description: "Perfect for individuals getting started with Reddit marketing",
    features: [
      "5 AI-generated posts per month",
      "Basic analytics dashboard",
      "10 content templates",
      "1 Reddit community",
      "Email support"
    ],
    cta: "Start Free Trial"
  },
  {
    name: "Growth",
    price: "$79",
    description: "Ideal for growing businesses and marketing teams",
    features: [
      "50 AI-generated posts per month",
      "Advanced analytics & insights",
      "100+ content templates",
      "10 Reddit communities",
      "Lead generation tools",
      "Priority support",
      "API access"
    ],
    cta: "Start Free Trial",
    popular: true
  },
  {
    name: "Scale",
    price: "$199",
    description: "For agencies and large teams scaling Reddit marketing",
    features: [
      "Unlimited AI-generated posts",
      "Full analytics suite",
      "All content templates",
      "Unlimited communities",
      "Advanced lead generation",
      "White-label options",
      "Dedicated support",
      "Custom integrations"
    ],
    cta: "Contact Sales"
  }
]

export function Pricing() {
  return (
    <section id="pricing" className="py-24 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect plan to scale your Reddit marketing efforts.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card key={index} className={`relative ${plan.popular ? 'border-primary shadow-lg scale-105' : ''}`}>
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <div className="text-4xl font-bold">{plan.price}<span className="text-lg text-muted-foreground font-normal">/month</span></div>
                <CardDescription className="text-base">{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center">
                    <Check className="h-4 w-4 text-primary mr-3 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full"
                  variant={plan.popular ? "default" : "outline"}
                  asChild
                >
                  <Link href="/dashboard">{plan.cta}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}