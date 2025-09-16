"use client"

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Zap,
  Target,
  BarChart3,
  Sparkles,
  Users,
  TrendingUp,
  MessageSquare,
  Brain,
  ArrowRight,
  CheckCircle
} from 'lucide-react'

const features = [
  {
    icon: Sparkles,
    title: "Viral Template Library",
    description: "Access 500+ proven Reddit post templates that consistently generate thousands of upvotes and engagement.",
    stats: "500+ Templates",
    benefits: [
      "Trending formats updated weekly",
      "Community-specific templates",
      "Engagement score predictions"
    ],
    gradient: "from-orange-500 to-orange-400"
  },
  {
    icon: Brain,
    title: "AI Lead Generation",
    description: "Smart AI identifies high-intent prospects in your target subreddits and crafts personalized outreach messages.",
    stats: "85% Response Rate",
    benefits: [
      "Auto-qualify prospects",
      "Personalized messaging",
      "CRM integration ready"
    ],
    gradient: "from-orange-600 to-yellow-500"
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description: "Track performance, measure ROI, and optimize your Reddit strategy with comprehensive analytics dashboard.",
    stats: "Real-time Insights",
    benefits: [
      "Engagement tracking",
      "Conversion attribution",
      "Competitor analysis"
    ],
    gradient: "from-orange-400 to-orange-500"
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut"
    }
  }
}

export function ModernFeatures() {
  return (
    <section className="py-24 bg-gradient-to-b from-slate-800 to-slate-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-30">
        <div className="h-full w-full bg-gradient-to-br from-orange-500/10 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <Badge variant="outline" className="mb-4 bg-orange-500/20 border-orange-500/40 text-white">
            <Zap className="w-4 h-4 mr-2" />
            💥 Reddit Domination Tools
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Everything you need to
            <span className="bg-gradient-to-r from-orange-500 to-yellow-500 bg-clip-text text-transparent">
              {" "}dominate Reddit
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Our AI-powered platform gives you the tools to create viral content, generate leads,
            and grow your business on Reddit faster than ever before.
          </p>
        </motion.div>

        {/* Features grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid lg:grid-cols-3 gap-8 mb-20"
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full border border-orange-500/20 shadow-xl hover:shadow-2xl hover:shadow-orange-500/20 transition-all duration-500 hover:-translate-y-2 group bg-slate-800/80 backdrop-blur-sm hover:border-orange-500/40">
                <CardContent className="p-8">
                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.gradient} p-4 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Stats badge */}
                  <Badge variant="secondary" className="mb-4 bg-orange-500/20 text-yellow-500 border border-orange-500/30">
                    {feature.stats}
                  </Badge>

                  {/* Title and description */}
                  <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                  <p className="text-gray-300 mb-6 leading-relaxed">{feature.description}</p>

                  {/* Benefits list */}
                  <ul className="space-y-3 mb-6">
                    {feature.benefits.map((benefit, benefitIndex) => (
                      <li key={benefitIndex} className="flex items-center text-gray-300">
                        <CheckCircle className="w-5 h-5 text-orange-500 mr-3 flex-shrink-0" />
                        <span className="text-sm">{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Learn more link */}
                  <Button variant="ghost" className="group/btn p-0 h-auto text-orange-500 hover:text-orange-400">
                    Learn more
                    <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center bg-gradient-to-r from-orange-500 to-orange-600 rounded-3xl p-12 text-white relative overflow-hidden"
        >
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-40 h-40 bg-yellow-500 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-orange-400 rounded-full translate-x-1/2 translate-y-1/2"></div>
          </div>

          <div className="relative z-10">
            <h3 className="text-3xl font-bold mb-4">🚀 Ready to scale your Reddit presence?</h3>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Join thousands of successful marketers who are already using RedditGrow
              to build their businesses on Reddit.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-orange-500 hover:bg-gray-100 font-bold px-8 py-4 shadow-lg hover:shadow-xl transition-all hover:scale-105"
                asChild
              >
                <a href="/signup">
                  🎆 Start Your Free Trial
                  <ArrowRight className="ml-2 w-5 h-5" />
                </a>
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white px-8 py-4 transition-all duration-300 hover:scale-105 backdrop-blur-sm"
                asChild
              >
                <a href="#contact">
                  <MessageSquare className="mr-2 w-5 h-5" />
                  💬 Talk to Sales
                </a>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}