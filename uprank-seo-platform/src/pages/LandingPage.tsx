import React from 'react'
import HeroSection from '../components/landing/HeroSection'
import HowItWorks from '../components/landing/HowItWorks'
import PricingSection from '../components/landing/PricingSection'
import BlogFeed from '../components/landing/BlogFeed'
import TestimonialSection from '../components/landing/TestimonialSection'
import ScanWidget from '../components/scan/ScanWidget'

export default function LandingPage() {
  return (
    <div className="relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-purple-500/5" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-400/10 rounded-full filter blur-3xl animate-float" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-400/10 rounded-full filter blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      
      <div className="relative z-10">
        <HeroSection />
        <ScanWidget />
        <HowItWorks />
        <PricingSection />
        <TestimonialSection />
        <BlogFeed />
      </div>
    </div>
  )
}