"use client"

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Star, Quote, TrendingUp, Users, Target } from 'lucide-react'

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Growth Marketing Manager",
    company: "TechFlow",
    image: "/api/placeholder/64/64",
    content: "RedditGrow helped us generate 2.5M impressions and 50k qualified leads in just 3 months. The viral templates are pure gold!",
    rating: 5,
    metrics: {
      growth: "300%",
      leads: "50k+",
      time: "3 months"
    }
  },
  {
    name: "Michael Rodriguez",
    role: "Founder & CEO",
    company: "StartupLab",
    image: "/api/placeholder/64/64",
    content: "I went from 0 to 100k Reddit karma and generated $500k in revenue using their AI lead generation. Game changer.",
    rating: 5,
    metrics: {
      revenue: "$500k",
      karma: "100k",
      time: "6 months"
    }
  },
  {
    name: "Emma Thompson",
    role: "Digital Marketing Director",
    company: "EcoTech Solutions",
    image: "/api/placeholder/64/64",
    content: "The analytics dashboard is incredible. We can finally track our Reddit ROI and optimize our strategy in real-time.",
    rating: 5,
    metrics: {
      roi: "450%",
      engagement: "12x",
      time: "4 months"
    }
  },
  {
    name: "David Park",
    role: "Marketing Manager",
    company: "FinanceApp",
    image: "/api/placeholder/64/64",
    content: "Our conversion rate from Reddit traffic increased by 8x after implementing their proven templates and strategies.",
    rating: 5,
    metrics: {
      conversion: "8x",
      traffic: "500%",
      time: "2 months"
    }
  },
  {
    name: "Lisa Johnson",
    role: "Growth Hacker",
    company: "SaaS Startup",
    image: "/api/placeholder/64/64",
    content: "RedditGrow's AI found prospects I never would have discovered. Our sales team is overwhelmed with qualified leads!",
    rating: 5,
    metrics: {
      qualified: "95%",
      response: "67%",
      time: "1 month"
    }
  },
  {
    name: "Alex Kumar",
    role: "Marketing Director",
    company: "DevTools Inc",
    image: "/api/placeholder/64/64",
    content: "From struggling to get upvotes to hitting the front page regularly. This platform transformed our Reddit presence.",
    rating: 5,
    metrics: {
      frontpage: "12x",
      upvotes: "10k+",
      time: "5 months"
    }
  }
]

const stats = [
  { number: "10,000+", label: "Happy Customers", icon: Users },
  { number: "2.5M+", label: "Upvotes Generated", icon: TrendingUp },
  { number: "50k+", label: "Leads Captured", icon: Target },
  { number: "4.9/5", label: "Customer Rating", icon: Star }
]

export function Testimonials() {
  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-200/30 rounded-full blur-3xl"></div>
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
          <Badge variant="outline" className="mb-4">
            <Star className="w-4 h-4 mr-2" />
            Social Proof
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Trusted by
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {" "}10,000+ marketers
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            See how successful companies are using RedditGrow to scale their business
            and dominate their markets on Reddit.
          </p>
        </motion.div>

        {/* Stats section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl lg:text-4xl font-bold text-slate-900 mb-2">{stat.number}</div>
              <div className="text-slate-600">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Testimonials grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-8">
                  {/* Quote icon */}
                  <Quote className="w-8 h-8 text-purple-500 mb-4 opacity-50" />

                  {/* Rating */}
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>

                  {/* Testimonial content */}
                  <p className="text-slate-700 mb-6 leading-relaxed font-medium">
                    "{testimonial.content}"
                  </p>

                  {/* Metrics */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {Object.entries(testimonial.metrics).map(([key, value]) => (
                      <Badge key={key} variant="secondary" className="bg-purple-100 text-purple-700">
                        {value} {key}
                      </Badge>
                    ))}
                  </div>

                  {/* Author */}
                  <div className="flex items-center">
                    <Avatar className="w-12 h-12 mr-4">
                      <AvatarImage src={testimonial.image} alt={testimonial.name} />
                      <AvatarFallback className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold text-slate-900">{testimonial.name}</div>
                      <div className="text-sm text-slate-600">{testimonial.role}</div>
                      <div className="text-sm text-purple-600 font-medium">{testimonial.company}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <p className="text-slate-600 mb-8">Trusted by leading companies</p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-60">
            {/* Company logos placeholder */}
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-12 w-32 bg-slate-300 rounded-lg flex items-center justify-center">
                <span className="text-slate-500 font-semibold">Company {i}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}