import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Zap, TrendingUp, Gamepad2 } from 'lucide-react'

export default function HeroSection() {
  const [isScanning, setIsScanning] = useState(false)
  
  const scrollToScan = () => {
    setIsScanning(true)
    setTimeout(() => {
      const scanSection = document.getElementById('scan-widget')
      scanSection?.scrollIntoView({ behavior: 'smooth' })
      setTimeout(() => setIsScanning(false), 1000)
    }, 1500)
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden bg-space">
      {/* Cyber grid background */}
      <div className="absolute inset-0 bg-neon-grid bg-[size:50px_50px] opacity-20"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-electric-blue rounded-full animate-ping" />
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-cyber-purple rounded-full animate-ping" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-neon-lime rounded-full animate-ping" style={{ animationDelay: '2s' }} />
        
        {/* Radar scan effect when scanning */}
        {isScanning && (
          <div className="absolute inset-0 bg-radar-sweep opacity-30 animate-radar-sweep"></div>
        )}
      </div>
      
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Arcade Style Logo/Badge */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.1 }}
            className="mb-6 inline-block"
          >
            <div className="bg-black p-3 rounded-xl border-2 border-electric-blue inline-flex items-center justify-center">
              <Gamepad2 className="h-8 w-8 text-electric-blue mr-2" />
              <span className="text-2xl font-display font-bold bg-gradient-to-r from-electric-blue to-cyber-purple bg-clip-text text-transparent">
                UpRank
              </span>
            </div>
          </motion.div>
          
          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">
            <span className="block text-white mb-2">
              🚀 Pump Up Your
            </span>
            <span className="block bg-gradient-to-r from-electric-blue via-cyber-purple to-neon-lime bg-clip-text text-transparent">
              Google Rankings
            </span>
          </h1>
          
          {/* Subheadline */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed font-body"
          >
            Run a free scan. See your site's fitness score. Get 
            <span className="text-neon-lime font-semibold"> ripped results</span>.
          </motion.p>
          
          {/* Scan Animation Container */}
          {isScanning && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mb-8"
            >
              <div className="radar-dial">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-electric-blue text-2xl font-display font-bold animate-pulse">SCANNING</span>
                </div>
              </div>
            </motion.div>
          )}
          
          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          >
            <button
              onClick={scrollToScan}
              className="arcade-btn group flex items-center space-x-2"
            >
              <Zap className="h-5 w-5 text-electric-blue" />
              <span>Scan My Website Free</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform text-electric-blue" />
            </button>
            
            <button 
              onClick={scrollToScan}
              className="px-8 py-4 border-2 border-neon-lime/50 text-neon-lime hover:bg-neon-lime/10 font-semibold text-lg rounded-lg transition-all duration-300 flex items-center space-x-2"
              style={{
                boxShadow: '0 0 10px rgba(57, 255, 20, 0.3)',
              }}
            >
              <TrendingUp className="h-5 w-5" />
              <span>See What £4.99 Gets You</span>
            </button>
          </motion.div>
          
          {/* Funny Problem Statements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto"
          >
            <div className="glass-card p-6 rounded-xl">
              <div className="text-red-400 font-semibold mb-2 font-display">The Reality Check</div>
              <p className="text-gray-300 font-body">
                "Your website loads slower than your nan making Sunday dinner"
              </p>
            </div>
            
            <div className="glass-card p-6 rounded-xl">
              <div className="text-yellow-400 font-semibold mb-2 font-display">The Truth Bomb</div>
              <p className="text-gray-300 font-body">
                "Google treats your site like that friend who never replies to texts"
              </p>
            </div>
            
            <div className="glass-card p-6 rounded-xl">
              <div className="text-orange-400 font-semibold mb-2 font-display">The Wake-Up Call</div>
              <p className="text-gray-300 font-body">
                "Your competitors are throwing a party on page 1 while you're stuck in the queue"
              </p>
            </div>
          </motion.div>
          
          {/* Value Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-12 p-8 glass-card rounded-xl max-w-4xl mx-auto"
          >
            <h3 className="text-2xl font-bold text-electric-blue mb-4 font-display">
              Think of us as your site's personal trainer (but funnier and cheaper)
            </h3>
            <p className="text-lg text-gray-300 leading-relaxed font-body">
              Your website is like your shopfront. If it's messy, slow, or confusing, customers walk right past. 
              Most websites are basically invisible to Google. Let's fix that.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}