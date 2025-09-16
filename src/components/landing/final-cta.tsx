"use client"

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Rocket, Clock, Shield, CheckCircle } from 'lucide-react'

export function FinalCTA() {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-900 via-orange-500 to-slate-800 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -inset-10 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-orange-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
          <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-orange-600 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000"></div>
        </div>
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="h-full w-full bg-gradient-to-br from-white/5 to-transparent"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <Badge variant="outline" className="bg-orange-500/20 border-orange-500/40 text-white backdrop-blur-sm px-6 py-3 text-sm font-medium animate-pulse">
              <Rocket className="w-4 h-4 mr-2" />
              🗣️ Last Chance - Limited Time Offer!
            </Badge>
          </motion.div>

          {/* Main headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Start growing your business
              <span className="bg-gradient-to-r from-orange-500 via-orange-400 to-yellow-500 bg-clip-text text-transparent">
                {" "}on Reddit today
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Join thousands of successful marketers who are already using RedditGrow
              to generate leads, build communities, and scale their businesses.
            </p>
          </motion.div>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-6 text-white"
          >
            <div className="flex items-center bg-orange-500/20 backdrop-blur-sm rounded-full px-6 py-3 hover:bg-orange-500/30 transition-colors">
              <CheckCircle className="w-5 h-5 text-green-400 mr-2" />
              <span className="text-sm font-medium">✅ 14-day FREE trial</span>
            </div>
            <div className="flex items-center bg-orange-500/20 backdrop-blur-sm rounded-full px-6 py-3 hover:bg-orange-500/30 transition-colors">
              <Shield className="w-5 h-5 text-blue-400 mr-2" />
              <span className="text-sm font-medium">🔒 No credit card needed</span>
            </div>
            <div className="flex items-center bg-orange-500/20 backdrop-blur-sm rounded-full px-6 py-3 hover:bg-orange-500/30 transition-colors">
              <Clock className="w-5 h-5 text-yellow-500 mr-2" />
              <span className="text-sm font-medium">⚡ Ready in 60 seconds</span>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
          >
            <Button
              size="lg"
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white border-0 px-12 py-6 text-xl font-bold shadow-2xl hover:shadow-orange-500/50 transition-all duration-300 transform hover:scale-110 hover:-rotate-1 animate-pulse hover:animate-none relative overflow-hidden"
              asChild
            >
              <a href="/signup">
                <span className="relative z-10">
                  🚀 CLAIM YOUR FREE REDDIT EMPIRE
                  <ArrowRight className="ml-3 w-6 h-6 inline" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-orange-400 opacity-0 hover:opacity-20 transition-opacity duration-300"></div>
              </a>
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="border-orange-500/40 bg-orange-500/10 text-white hover:bg-orange-500/25 hover:text-white hover:border-orange-500/60 backdrop-blur-sm px-8 py-6 text-lg transition-all duration-300 hover:scale-105 font-semibold"
              asChild
            >
              <a href="#demo">
                📹 Watch 2-Min Demo
              </a>
            </Button>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            viewport={{ once: true }}
            className="pt-8 text-gray-400"
          >
            <p className="text-sm mb-6">🔥 Join 10,000+ Redditors already dominating with RedditGrow 🔥</p>
            <div className="flex justify-center items-center space-x-2">
              {/* Avatar stack */}
              <div className="flex -space-x-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-orange-400 border-2 border-orange-500/40 flex items-center justify-center text-xs font-bold text-white"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div className="text-sm text-gray-300 ml-4">
                <span className="font-semibold text-yellow-500">⭐ 4.9/5</span> from 2,000+ Redditors
              </div>
            </div>
          </motion.div>

          {/* Guarantee */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center"
          >
            <Shield className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">💰 30-Day Money-Back Guarantee</h3>
            <p className="text-gray-300">
              Not satisfied? Get a full refund within 30 days, no questions asked.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}