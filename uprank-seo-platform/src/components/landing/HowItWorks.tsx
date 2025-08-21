import React from 'react'
import { motion } from 'framer-motion'
import { Search, Brain, Rocket } from 'lucide-react'

export default function HowItWorks() {
  const steps = [
    {
      icon: Search,
      title: 'Drop Your URL',
      description: 'Just paste your website link. No signup, no hassle.',
      detail: 'Like ordering takeaway - quick, simple, and you get what you want'
    },
    {
      icon: Brain,
      title: 'We Scan Everything',
      description: "Our AI checks your site like Google's nosy cousin - speed, SEO, competitors, the works.",
      detail: 'We investigate your SEO like a digital detective with a magnifying glass'
    },
    {
      icon: Rocket,
      title: 'Get Your Action Plan',
      description: 'See your score, grab quick wins, or unlock the full playbook for the price of a coffee.',
      detail: 'No more hiding on page 47 - time to crash the front page party'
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
            How It Works
            <span className="block text-2xl md:text-3xl text-cyan-400 font-normal mt-2">
              (It's embarrassingly simple)
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We turn website couch potatoes into Google athletes. 
            Here's how we do it without breaking a sweat:
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => {
            const IconComponent = step.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative group"
              >
                {/* Connection Line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-cyan-400/50 to-transparent z-0" />
                )}
                
                <div className="glass-card p-8 rounded-xl text-center relative z-10 h-full group-hover:bg-white/10 transition-all duration-300">
                  {/* Step Number */}
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {index + 1}
                    </div>
                  </div>
                  
                  {/* Icon */}
                  <div className="relative mb-6">
                    <div className="w-16 h-16 mx-auto bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="h-8 w-8 text-cyan-400" />
                    </div>
                    <div className="absolute inset-0 bg-cyan-400/20 rounded-xl filter blur-xl group-hover:bg-cyan-400/30 transition-all duration-300" />
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-xl font-bold text-white mb-4">
                    {step.title}
                  </h3>
                  <p className="text-gray-300 mb-4 text-base leading-relaxed">
                    {step.description}
                  </p>
                  <div className="text-sm text-cyan-400 font-medium italic">
                    {step.detail}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
        
        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="glass-card p-8 rounded-xl max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to stop your website from embarrassing you?
            </h3>
            <p className="text-gray-300 mb-6">
              Join the exclusive club of business owners who actually care about their website 
              (we're a surprisingly small but awesome group)
            </p>
            <button 
              onClick={() => document.getElementById('scan-widget')?.scrollIntoView({ behavior: 'smooth' })}
              className="glow-button text-lg"
            >
              Start Your Free Scan
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}