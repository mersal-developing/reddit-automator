"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import {
  Check,
  Zap,
  Crown,
  Sparkles,
  ArrowRight,
  Star,
  Users,
  TrendingUp,
  Shield
} from 'lucide-react'

const plans = [
  {
    name: "Starter",
    description: "Perfect for individuals getting started with Reddit marketing",
    monthlyPrice: 29,
    yearlyPrice: 24,
    popular: false,
    icon: Zap,
    features: [
      "50 viral templates",
      "Basic analytics dashboard",
      "5 subreddit monitoring",
      "Email support",
      "Content scheduling",
      "Basic lead tracking"
    ],
    limits: {
      posts: "50 posts/month",
      templates: "50 templates",
      subreddits: "5 subreddits"
    },
    cta: "Start Free Trial",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    name: "Growth",
    description: "For growing businesses ready to scale their Reddit presence",
    monthlyPrice: 79,
    yearlyPrice: 65,
    popular: true,
    icon: TrendingUp,
    features: [
      "500+ viral templates",
      "Advanced analytics & ROI tracking",
      "25 subreddit monitoring",
      "AI lead generation",
      "Priority support",
      "Team collaboration",
      "Custom templates",
      "A/B testing tools"
    ],
    limits: {
      posts: "500 posts/month",
      templates: "500+ templates",
      subreddits: "25 subreddits"
    },
    cta: "Start Free Trial",
    gradient: "from-purple-500 to-pink-500"
  },
  {
    name: "Enterprise",
    description: "For large teams and agencies managing multiple clients",
    monthlyPrice: 199,
    yearlyPrice: 165,
    popular: false,
    icon: Crown,
    features: [
      "Unlimited viral templates",
      "White-label dashboard",
      "Unlimited subreddit monitoring",
      "Advanced AI lead generation",
      "Dedicated success manager",
      "Custom integrations",
      "API access",
      "Advanced team management",
      "Custom reporting",
      "SLA guarantee"
    ],
    limits: {
      posts: "Unlimited",
      templates: "Unlimited",
      subreddits: "Unlimited"
    },
    cta: "Contact Sales",
    gradient: "from-emerald-500 to-teal-500"
  }
]

const faq = [
  {
    question: "Can I switch plans anytime?",
    answer: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately."
  },
  {
    question: "Is there a free trial?",
    answer: "Yes, all paid plans come with a 14-day free trial. No credit card required to start."
  },
  {
    question: "Do you offer refunds?",
    answer: "Yes, we offer a 30-day money-back guarantee if you're not satisfied with RedditGrow."
  },
  {
    question: "How does billing work?",
    answer: "You can choose monthly or yearly billing. Yearly plans save you 20% compared to monthly."
  }
]

export function ModernPricing() {
  const [isYearly, setIsYearly] = useState(false)

  return (
    <section className="py-24 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-cyan-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4">
            <Sparkles className="w-4 h-4 mr-2" />
            Simple Pricing
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Choose your
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {" "}growth plan
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
            Start free and scale as you grow. All plans include our core features
            with no hidden fees or setup costs.
          </p>

          {/* Billing toggle */}
          <div className="flex items-center justify-center gap-4">
            <span className={`text-sm ${!isYearly ? 'text-slate-900 font-medium' : 'text-slate-600'}`}>
              Monthly
            </span>
            <Switch
              checked={isYearly}
              onCheckedChange={setIsYearly}
              className="data-[state=checked]:bg-purple-600"
            />
            <span className={`text-sm ${isYearly ? 'text-slate-900 font-medium' : 'text-slate-600'}`}>
              Yearly
            </span>
            <Badge variant="secondary" className="bg-green-100 text-green-700 ml-2">
              Save 20%
            </Badge>
          </div>
        </motion.div>

        {/* Pricing cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-1">
                    <Star className="w-4 h-4 mr-1" />
                    Most Popular
                  </Badge>
                </div>
              )}

              <Card className={`h-full border-2 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 bg-white/80 backdrop-blur-sm ${
                plan.popular ? 'border-purple-200 shadow-xl' : 'border-slate-200 hover:border-purple-200'
              }`}>
                <CardHeader className="pb-8">
                  <div className="flex items-center mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${plan.gradient} p-3 mr-4`}>
                      <plan.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900">{plan.name}</h3>
                      <p className="text-slate-600 text-sm">{plan.description}</p>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline mb-2">
                    <span className="text-4xl font-bold text-slate-900">
                      ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                    </span>
                    <span className="text-slate-600 ml-2">/month</span>
                  </div>

                  {isYearly && (
                    <div className="text-sm text-green-600 font-medium">
                      Save ${(plan.monthlyPrice - plan.yearlyPrice) * 12}/year
                    </div>
                  )}

                  {/* Usage limits */}
                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <div className="text-sm text-slate-600 space-y-1">
                      <div>📊 {plan.limits.posts}</div>
                      <div>📝 {plan.limits.templates}</div>
                      <div>👥 {plan.limits.subreddits}</div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="pt-0">
                  {/* Features list */}
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <Button
                    className={`w-full py-3 font-semibold transition-all duration-300 ${
                      plan.popular
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg hover:shadow-xl'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    {plan.cta}
                    {plan.cta !== 'Contact Sales' && <ArrowRight className="w-4 h-4 ml-2" />}
                  </Button>

                  {plan.cta !== 'Contact Sales' && (
                    <p className="text-xs text-slate-500 text-center mt-3">
                      14-day free trial • No credit card required
                    </p>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Enterprise CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-8 lg:p-12 text-center text-white mb-20"
        >
          <div className="max-w-3xl mx-auto">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-3xl font-bold mb-4">Need a custom solution?</h3>
            <p className="text-xl text-slate-300 mb-8">
              Get custom pricing, dedicated support, and enterprise-grade security
              for your organization's unique needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100">
                <Users className="w-5 h-5 mr-2" />
                Contact Sales
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white">
                Schedule Demo
              </Button>
            </div>
          </div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-3xl font-bold text-slate-900 mb-12">Frequently Asked Questions</h3>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {faq.map((item, index) => (
              <div key={index} className="text-left">
                <h4 className="text-lg font-semibold text-slate-900 mb-2">{item.question}</h4>
                <p className="text-slate-600">{item.answer}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}