import React from 'react'
import { motion } from 'framer-motion'
import { Check, X, Star, Crown, Zap } from 'lucide-react'

export default function PricingSection() {
  const plans = [
    {
      name: 'Free',
      price: '£0',
      description: 'Perfect for the curious (and slightly worried)',
      icon: Zap,
      features: [
        { text: 'Health Score (0-100)', included: true },
        { text: 'Top 3 Issues (the worst offenders)', included: true },
        { text: '1 Competitor Snapshot', included: true },
        { text: '3 Quick Wins', included: true },
        { text: 'Email Summary', included: true },
        { text: 'Detailed Step-by-Step Guides', included: false },
        { text: 'Full Competitor Analysis', included: false },
        { text: 'Monthly Scans', included: false }
      ],
      cta: 'Start Free Scan',
      popular: false,
      color: 'from-gray-500 to-gray-600'
    },
    {
      name: 'One-Time Report',
      price: '£4.99',
      description: 'Like a health check, but for your website',
      icon: Star,
      features: [
        { text: 'Everything in Free', included: true },
        { text: 'Full SEO Breakdown', included: true },
        { text: 'Top 3 Competitor Deep Analysis', included: true },
        { text: '10-15 Action Steps with Guides', included: true },
        { text: 'Keyword Opportunities', included: true },
        { text: 'Downloadable PDF Report', included: true },
        { text: 'Basic Dashboard Access', included: true },
        { text: 'Detailed Step-by-Step Implementation', included: false }
      ],
      cta: 'Get Full Report',
      popular: true,
      color: 'from-cyan-500 to-blue-600'
    },
    {
      name: 'Pro Dashboard',
      price: '£14.99',
      period: '/month',
      description: 'Your website\'s personal trainer and therapist',
      icon: Crown,
      features: [
        { text: 'Everything in One-Time Report', included: true },
        { text: 'DETAILED Step-by-Step Guides', included: true, highlight: true },
        { text: 'Plain English Implementation', included: true, highlight: true },
        { text: 'Monthly Automated Scans', included: true },
        { text: 'Progress Tracking with Badges', included: true },
        { text: 'Competitor Monitoring Alerts', included: true },
        { text: 'AI-Generated Content Ideas', included: true },
        { text: 'Priority Email Support', included: true }
      ],
      cta: 'Start Pro Trial',
      popular: false,
      color: 'from-purple-500 to-pink-600'
    }
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Simple Pricing
            <span className="block text-2xl md:text-3xl text-cyan-400 font-normal mt-2">
              (No hidden fees, no dodgy sales calls)
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Choose your adventure. From "just curious" to "I want to dominate Google" - 
            we've got something for every level of website owner.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {plans.map((plan, index) => {
            const IconComponent = plan.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative glass-card rounded-xl overflow-hidden ${
                  plan.popular ? 'ring-2 ring-cyan-400/50 scale-105' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </div>
                  </div>
                )}
                
                <div className="p-8">
                  {/* Plan Header */}
                  <div className="text-center mb-6">
                    <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-r ${plan.color} rounded-xl flex items-center justify-center`}>
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {plan.name}
                    </h3>
                    
                    <div className="mb-2">
                      <span className="text-4xl font-bold text-white">
                        {plan.price}
                      </span>
                      {plan.period && (
                        <span className="text-gray-400 text-lg">
                          {plan.period}
                        </span>
                      )}
                    </div>
                    
                    <p className="text-gray-300 text-sm italic">
                      {plan.description}
                    </p>
                  </div>
                  
                  {/* Features */}
                  <div className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start space-x-3">
                        <div className={`mt-1 ${
                          feature.included ? 'text-green-400' : 'text-gray-500'
                        }`}>
                          {feature.included ? (
                            <Check className="h-4 w-4" />
                          ) : (
                            <X className="h-4 w-4" />
                          )}
                        </div>
                        <span className={`text-sm ${
                          feature.included ? 'text-gray-200' : 'text-gray-500'
                        } ${
                          feature.highlight ? 'font-semibold text-cyan-400' : ''
                        }`}>
                          {feature.text}
                        </span>
                      </div>
                    ))}
                  </div>
                  
                  {/* CTA Button */}
                  <button
                    onClick={() => {
                      if (plan.name === 'Free') {
                        document.getElementById('scan-widget')?.scrollIntoView({ behavior: 'smooth' })
                      } else {
                        // Placeholder for payment integration
                        alert(`${plan.name} coming soon! Payment integration will be added.`)
                      }
                    }}
                    className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
                      plan.popular 
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white transform hover:scale-105'
                        : 'bg-white/10 hover:bg-white/20 text-white border border-gray-600 hover:border-gray-500'
                    }`}
                    style={plan.popular ? {
                      boxShadow: '0 0 20px rgba(34, 211, 238, 0.4)',
                    } : {}}
                  >
                    {plan.cta}
                  </button>
                </div>
              </motion.div>
            )
          })}
        </div>
        
        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <div className="glass-card p-6 rounded-xl max-w-2xl mx-auto">
            <p className="text-gray-300 mb-2">
              <span className="text-cyan-400 font-semibold">Pro Tip:</span> The detailed step-by-step guides are like having a tech-savvy friend 
              explain everything while you both laugh at your old website.
            </p>
            <p className="text-sm text-gray-400">
              Example: "Go to your website admin → Find 'Page Settings' → Change your title from 
              'Welcome to Our Business' to 'Manchester Plumber | 24/7 Emergency Repairs'"
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}