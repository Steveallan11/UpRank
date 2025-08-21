import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Loader, AlertCircle, CheckCircle, ArrowRight, Zap, Gauge, Trophy, Clock, Server, Shield, Settings, X, Phone, Mail, User, MessageSquare, Sparkles, Target, TrendingUp, Users, Building, BarChart3, Star } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { toast } from 'sonner'
import { getRandomLoadingMessage } from '../../lib/utils'
import { SocialMediaReport } from './SocialMediaReport'

import { ScanResult as ScanResultType } from '../../types/scanResult'

interface TechnicalMetrics {
  responseTime: number
  hasSSL: boolean
  hasRobotsTxt: boolean
  hasSitemap: boolean
  pagesCrawled: number
  platform: string
}

// Enhanced interface to match the new backend data structure
interface EnhancedScanResult extends ScanResultType {
  // Core analysis
  businessName: string
  industry: string
  platform: string
  targetAudience?: string
  businessNiche?: string
  competitors?: string[]
  
  // Enhanced social media report (extends existing or provides new structure)
  enhancedSocialMediaReport?: {
    platforms: Record<string, boolean>
    hasOpenGraph: boolean
    hasTwitterCards: boolean
    missingPlatforms: string[]
    opportunities: string[]
    shareabilityScore: number
    recommendations: Array<{
      platform: string
      action: string
      impact: 'high' | 'medium' | 'low'
      effort: 'easy' | 'medium' | 'hard'
    }>
  }
  
  // Enhanced guides with detailed structure
  implementationGuides?: Array<{
    title: string
    steps: string[]
    timeframe: string
    difficulty: 'easy' | 'medium' | 'hard'
    impact: 'high' | 'medium' | 'low'
    technicalDetails?: string
    resources?: string[]
  }>
  
  // Enhanced competitor analysis
  competitorAnalysis?: {
    competitors: Array<{
      name: string
      strengths: string[]
      weaknesses: string[]
      opportunities: string[]
    }>
    gaps: string[]
    positioningAdvice: string
  }
  
  // Legacy properties for backward compatibility
  socialMediaScore: number
  socialMediaIssues: Array<{
    issue: string
    explanation: string
    impact: string
    quickFix: string
  }>
  socialMediaPlatforms: string[]
  socialMediaAnalysis: {
    platforms: Record<string, boolean>
    hasOpenGraph: boolean
    hasTwitterCards: boolean
    opportunities: string[]
  }
}

export default function ScanWidget() {
  const [url, setUrl] = useState('')
  const [email, setEmail] = useState('')
  const [isScanning, setIsScanning] = useState(false)
  const [scanResult, setScanResult] = useState<EnhancedScanResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loadingMessage, setLoadingMessage] = useState('')
  const [showEmailCapture, setShowEmailCapture] = useState(false)
  const [scanProgress, setScanProgress] = useState(0)
  const [currentPhase, setCurrentPhase] = useState('')
  const [scanStartTime, setScanStartTime] = useState(0)
  
  // New state for enhanced features
  const [isDemoMode, setIsDemoMode] = useState(false)
  const [showFixItModal, setShowFixItModal] = useState(false)
  const [fixItFormData, setFixItFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })
  const [isSubmittingFixIt, setIsSubmittingFixIt] = useState(false)
  
  // Enhanced scan progress with phases
  const scanPhases = [
    { name: 'URL Normalization', progress: 15 },
    { name: 'Site Discovery', progress: 25 },
    { name: 'Crawling Pages', progress: 50 },
    { name: 'Competitor Analysis', progress: 70 },
    { name: 'Keyword Analysis', progress: 85 },
    { name: 'Generating Report', progress: 95 },
    { name: 'Complete', progress: 100 }
  ]
  
  // Simulated scan progress with realistic phases
  useEffect(() => {
    if (isScanning) {
      let phaseIndex = 0
      const progressInterval = setInterval(() => {
        if (phaseIndex < scanPhases.length - 1) {
          setCurrentPhase(scanPhases[phaseIndex].name)
          setScanProgress(scanPhases[phaseIndex].progress)
          phaseIndex++
        } else {
          clearInterval(progressInterval)
        }
      }, 2000) // Each phase takes ~2 seconds
      
      return () => {
        clearInterval(progressInterval)
        setScanProgress(0)
        setCurrentPhase('')
      }
    }
  }, [isScanning])

  const handleScan = async () => {
    if (!url.trim()) {
      toast.error('Please enter a website URL')
      return
    }

    setIsScanning(true)
    setError(null)
    setScanResult(null)
    setLoadingMessage(getRandomLoadingMessage())
    setScanProgress(0)
    setCurrentPhase('Initializing...')
    setScanStartTime(Date.now())

    try {
      // Call the enhanced website analyzer edge function with proper demo mode handling
      const { data, error } = await supabase.functions.invoke('website-analyzer', {
        body: {
          websiteUrl: url,
          isDemoMode: isDemoMode, // Properly pass the demo mode parameter
          scanType: isDemoMode ? 'demo' : 'free',
          userEmail: email || null,
          requestFullAnalysis: isDemoMode, // Request comprehensive analysis in demo mode
          includeCompetitorAnalysis: isDemoMode,
          includeDetailedGuides: isDemoMode
        }
      })

      if (error) {
        throw new Error(error.message || 'Scan failed')
      }

      if (data && data.data) {
        setCurrentPhase('Complete')
        setScanProgress(100)
        
        // Enhanced data processing and validation
        const resultData = data.data
        
        // Ensure we have the required data structure
        if (!resultData.healthScore && !resultData.seoScore) {
          throw new Error('Invalid scan result: missing core metrics')
        }
        
        setTimeout(() => {
          setScanResult(resultData)
          if (!email) {
            setShowEmailCapture(true)
          }
          
          // Enhanced success message with business context
          const businessName = resultData.businessName || 'your website'
          const industry = resultData.industry ? ` (${resultData.industry})` : ''
          toast.success(`SEO analysis completed for ${businessName}${industry}! Found ${resultData.topIssues?.length || 0} optimization opportunities.`)
        }, 500)
      } else {
        throw new Error('Invalid response from scanner')
      }
    } catch (error: any) {
      console.error('Scan error:', error)
      setError(error.message || 'Something went wrong during the comprehensive scan')
      toast.error('Scan failed. Please check the URL and try again.')
    } finally {
      setIsScanning(false)
    }
  }

  const handleEmailSubmit = async () => {
    if (!email.trim()) {
      toast.error('Please enter your email address')
      return
    }

    try {
      // Trigger email automation with enhanced data
      const { error } = await supabase.functions.invoke('email-automation', {
        body: {
          emailAddress: email,
          sequenceType: 'free_scan_followup',
          userData: { 
            websiteUrl: scanResult?.websiteUrl,
            businessName: scanResult?.businessName,
            industry: scanResult?.industry,
            platform: scanResult?.platform
          },
          triggerData: scanResult
        }
      })

      if (error) {
        console.error('Email automation error:', error)
      }

      toast.success(`Report sent to your email! Keep an eye out for personalized tips for ${scanResult?.businessName || 'your business'}.`)
      setShowEmailCapture(false)
    } catch (error) {
      console.error('Email capture error:', error)
      toast.error('Failed to send email. Please try again.')
    }
  }

  const handleFixItSubmit = async () => {
    if (!fixItFormData.name.trim() || !fixItFormData.email.trim()) {
      toast.error('Please fill in your name and email')
      return
    }

    setIsSubmittingFixIt(true)

    try {
      // Submit to fix-it-for-me edge function
      const { error } = await supabase.functions.invoke('fix-it-for-me', {
        body: {
          name: fixItFormData.name,
          email: fixItFormData.email,
          phone: fixItFormData.phone,
          message: fixItFormData.message || `Please help fix the SEO issues for ${scanResult?.websiteUrl}`,
          scanId: scanResult?.websiteUrl,
          reportData: scanResult
        }
      })

      if (error) {
        throw new Error(error.message || 'Failed to submit request')
      }

      // Trigger confirmation email
      await supabase.functions.invoke('email-automation', {
        body: {
          emailAddress: fixItFormData.email,
          sequenceType: 'fix_it_for_me_confirmation',
          userData: {
            name: fixItFormData.name,
            website: scanResult?.websiteUrl,
            businessName: scanResult?.businessName
          },
          triggerData: {
            reportData: scanResult,
            requestDate: new Date().toISOString()
          }
        }
      })

      toast.success('🎯 Mission accepted! We\'ll contact you within 24 hours to discuss your website upgrade.')
      setShowFixItModal(false)
      setFixItFormData({ name: '', email: '', phone: '', message: '' })
    } catch (error: any) {
      console.error('Fix It submission error:', error)
      toast.error(error.message || 'Failed to submit request. Please try again.')
    } finally {
      setIsSubmittingFixIt(false)
    }
  }

  const getFitnessLevel = (score: number) => {
    if (score >= 80) return { level: 'Ripped', className: 'fitness-level ripped' }
    if (score >= 60) return { level: 'Fit', className: 'fitness-level fit' }
    if (score >= 40) return { level: 'Average', className: 'fitness-level average' }
    return { level: 'Flabby', className: 'fitness-level flabby' }
  }

  const getFitnessDescription = (score: number) => {
    if (score >= 90) return "Your website is hitting the gym daily!"
    if (score >= 80) return "Looking good, but skip leg day sometimes"
    if (score >= 70) return "Needs more protein and less carbs"
    if (score >= 60) return "You've missed a few workout sessions"
    if (score >= 50) return "Time to dust off that gym membership"
    if (score >= 30) return "Struggles to climb a flight of stairs"
    return "Your website is out of breath typing this message"
  }

  return (
    <section id="scan-widget" className="py-20 px-4 sm:px-6 lg:px-8 relative bg-space overflow-hidden">
      {/* Enhanced cyberpunk background with advanced animations */}
      <div className="absolute inset-0">
        {/* Layered grid backgrounds */}
        <div className="absolute inset-0 bg-neon-grid bg-[size:50px_50px] opacity-10"></div>
        <div className="absolute inset-0 bg-neon-grid bg-[size:100px_100px] opacity-5" style={{ transform: 'rotate(45deg)' }}></div>
        
        {/* Enhanced particle system */}
        <div className="absolute inset-0">
          {/* Main particles */}
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-cyan-400 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -120, 0],
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0]
              }}
              transition={{
                duration: 4 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 3,
                ease: "easeInOut"
              }}
            />
          ))}
          
          {/* Secondary glow particles */}
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={`glow-${i}`}
              className="absolute w-2 h-2 bg-purple-400 rounded-full blur-sm"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                x: [0, 50, -50, 0],
                y: [0, -80, 0],
                opacity: [0, 0.6, 0],
                scale: [0, 1, 0]
              }}
              transition={{
                duration: 6 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 4,
                ease: "easeInOut"
              }}
            />
          ))}
          
          {/* Neon green accent particles */}
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={`neon-${i}`}
              className="absolute w-0.5 h-0.5 bg-neon-lime rounded-full shadow-lg shadow-neon-lime/50"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -100, 0],
                opacity: [0, 1, 0],
                scale: [0, 2, 0]
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 3,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
        
        {/* Enhanced scanning lines */}
        <motion.div 
          className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-60"
          animate={{ x: ['-100%', '100%'] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="absolute top-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-400 to-transparent opacity-40"
          animate={{ x: ['100%', '-100%'] }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-neon-lime to-transparent opacity-60"
          animate={{ x: ['100%', '-100%'] }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Enhanced floating geometric shapes */}
        <motion.div 
          className="absolute top-20 right-20 w-20 h-20 border border-cyan-400 rounded-lg opacity-20"
          animate={{ 
            rotate: 360, 
            scale: [1, 1.2, 1],
            borderWidth: [1, 2, 1]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="absolute bottom-32 left-16 w-16 h-16 border border-purple-400 opacity-20"
          animate={{ 
            rotate: -360, 
            y: [0, -20, 0],
            borderWidth: [1, 3, 1]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}
        />
        <motion.div 
          className="absolute top-1/2 left-10 w-12 h-12 bg-gradient-to-r from-cyan-400/20 to-purple-400/20 rounded-full"
          animate={{ 
            x: [0, 100, 0], 
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.5, 1]
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* New cyberpunk elements */}
        <motion.div 
          className="absolute top-1/3 right-1/4 w-8 h-8 border border-neon-lime opacity-30"
          animate={{ 
            rotate: [0, 180, 360],
            scale: [1, 0.8, 1]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          style={{ clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)' }}
        />
        
        {/* Data stream lines */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={`stream-${i}`}
              className="absolute h-px bg-gradient-to-r from-transparent via-electric-blue/50 to-transparent"
              style={{
                top: `${20 + i * 15}%`,
                width: '100%'
              }}
              animate={{
                x: ['-100%', '100%']
              }}
              transition={{
                duration: 8 + i * 2,
                repeat: Infinity,
                delay: i * 1.5,
                ease: "linear"
              }}
            />
          ))}
        </div>
        
        {/* Corner accent elements */}
        <div className="absolute top-0 left-0 w-32 h-32 border-l-2 border-t-2 border-cyan-400/30"></div>
        <div className="absolute top-0 right-0 w-32 h-32 border-r-2 border-t-2 border-cyan-400/30"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 border-l-2 border-b-2 border-cyan-400/30"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 border-r-2 border-b-2 border-cyan-400/30"></div>
      </div>
      
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
            Ready for Your Site's Fitness Test?
          </h2>
          <p className="text-lg text-gray-300 font-body">
            Drop your website URL below and our SEO trainer will check your digital gains
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="glass-card p-8 rounded-xl border-electric-blue/20 border"
        >
          {!scanResult ? (
            <div className="space-y-6">
              {/* Free Demo Access Toggle */}
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between p-4 bg-gradient-to-r from-cyber-purple/10 to-electric-blue/10 border border-cyber-purple/30 rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  <Settings className="h-5 w-5 text-cyber-purple" />
                  <div>
                    <div className="text-white font-semibold font-display">Free Demo Access</div>
                    <div className="text-sm text-gray-400 font-body">Get full paid report access for testing</div>
                  </div>
                </div>
                <button
                  onClick={() => setIsDemoMode(!isDemoMode)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-cyber-purple focus:ring-offset-2 focus:ring-offset-gray-900 ${
                    isDemoMode ? 'bg-cyber-purple' : 'bg-gray-600'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      isDemoMode ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </motion.div>
              
              {isDemoMode && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-cyber-purple/5 border border-cyber-purple/20 rounded-lg p-4"
                >
                  <div className="flex items-center space-x-2 mb-2">
                    <Sparkles className="h-4 w-4 text-cyber-purple" />
                    <span className="text-cyber-purple font-semibold font-display">Demo Mode Active</span>
                  </div>
                  <p className="text-sm text-gray-300 font-body">
                    You'll receive the complete paid analysis including competitor deep-dive, 
                    advanced technical audits, and step-by-step implementation guides - all for free!
                  </p>
                </motion.div>
              )}
              {/* URL Input */}
              <div className="relative">
                <input
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://yourawesome website.com"
                  className="w-full px-4 py-4 bg-black/50 border border-electric-blue/30 rounded-lg text-white placeholder-gray-400 focus:border-electric-blue focus:outline-none focus:ring-2 focus:ring-electric-blue/20 transition-all"
                  disabled={isScanning}
                />
                <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-electric-blue" />
              </div>

              {/* Email Input */}
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@domain.com (optional, but recommended)"
                  className="w-full px-4 py-4 bg-black/50 border border-electric-blue/30 rounded-lg text-white placeholder-gray-400 focus:border-electric-blue focus:outline-none focus:ring-2 focus:ring-electric-blue/20 transition-all"
                  disabled={isScanning}
                />
              </div>

              {/* Scan Button */}
              <button
                onClick={handleScan}
                disabled={isScanning || !url.trim()}
                className="arcade-btn w-full py-4 text-lg flex items-center justify-center space-x-2"
              >
                {isScanning ? (
                  <>
                    <Loader className="h-5 w-5 animate-spin text-electric-blue" />
                    <span>Scanning...</span>
                  </>
                ) : (
                  <>
                    <Zap className="h-5 w-5 text-electric-blue" />
                    <span>Scan My Website Free</span>
                  </>
                )}
              </button>

              {/* Enhanced Loading Message with Phases */}
              <AnimatePresence>
                {isScanning && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-center p-6 bg-electric-blue/5 rounded-lg border border-electric-blue/20"
                  >
                    <div className="mb-4">
                      <Loader className="h-8 w-8 animate-spin text-electric-blue mx-auto mb-2" />
                      <p className="text-electric-blue font-bold text-lg font-display">
                        {currentPhase}
                      </p>
                      <p className="text-gray-300 font-body mt-1">
                        {loadingMessage}
                      </p>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="w-full bg-black rounded-full h-4 border border-electric-blue/20 overflow-hidden relative">
                      <div 
                        className="bg-gradient-to-r from-electric-blue via-cyber-purple to-neon-lime h-4 rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${scanProgress}%` }}
                      >
                        <div className="absolute inset-0 bg-white/20 animate-pulse" />
                      </div>
                    </div>
                    
                    <div className="mt-3 flex justify-between items-center">
                      <div className="text-sm text-electric-blue font-semibold font-display">
                        {Math.round(scanProgress)}% Complete
                      </div>
                      <div className="text-sm text-gray-400 font-body">
                        {scanStartTime > 0 ? `${Math.round((Date.now() - scanStartTime) / 1000)}s` : '0s'}
                      </div>
                    </div>
                    
                    {/* Phase indicators */}
                    <div className="mt-4 flex justify-center space-x-2">
                      {scanPhases.slice(0, -1).map((phase, index) => (
                        <div
                          key={phase.name}
                          className={`w-2 h-2 rounded-full transition-all duration-300 ${
                            scanProgress >= phase.progress 
                              ? 'bg-neon-lime shadow-lg shadow-neon-lime/50' 
                              : 'bg-gray-600'
                          }`}
                        />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Error Display */}
              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center space-x-2 p-4 bg-red-500/10 border border-red-500/20 rounded-lg"
                  >
                    <AlertCircle className="h-5 w-5 text-red-400" />
                    <p className="text-red-400">{error}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="text-center text-sm text-gray-400">
                <p>No signup required • Results in 60 seconds • Completely free</p>
              </div>
            </div>
          ) : (
            /* Enhanced Scan Results */
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              {/* Enhanced Business Context Header */}
              <div className="text-center border-b border-electric-blue/20 pb-6">
                <motion.h3 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-2xl font-bold text-white mb-2 font-display"
                >
                  {scanResult.businessName} - SEO Fitness Report
                </motion.h3>
                
                {/* Enhanced context information */}
                <div className="flex justify-center items-center space-x-6 text-sm text-gray-300 mb-3">
                  <div className="flex items-center space-x-1">
                    <Building className="h-4 w-4 text-electric-blue" />
                    <span>{scanResult.industry || 'Business'}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Server className="h-4 w-4 text-electric-blue" />
                    <span>{scanResult.platform}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4 text-electric-blue" />
                    <span>{scanResult.technicalMetrics.responseTime}ms</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Shield className="h-4 w-4 text-electric-blue" />
                    <span>{scanResult.technicalMetrics.hasSSL ? 'Secure' : 'Not Secure'}</span>
                  </div>
                </div>
                
                {/* Additional business context */}
                {(scanResult.targetAudience || scanResult.businessNiche) && (
                  <div className="flex justify-center items-center space-x-4 text-xs text-gray-400">
                    {scanResult.targetAudience && (
                      <div className="flex items-center space-x-1">
                        <Users className="h-3 w-3 text-cyber-purple" />
                        <span>Target: {scanResult.targetAudience}</span>
                      </div>
                    )}
                    {scanResult.businessNiche && (
                      <div className="flex items-center space-x-1">
                        <Target className="h-3 w-3 text-cyber-purple" />
                        <span>Niche: {scanResult.businessNiche}</span>
                      </div>
                    )}
                  </div>
                )}
                
                {/* Competitors display */}
                {scanResult.competitors && scanResult.competitors.length > 0 && (
                  <div className="mt-3 text-center">
                    <div className="text-xs text-gray-500 mb-1">Key Competitors Analyzed:</div>
                    <div className="flex justify-center flex-wrap gap-1">
                      {scanResult.competitors.slice(0, 3).map((competitor, index) => (
                        <span key={index} className="bg-cyber-purple/20 text-cyber-purple px-2 py-1 rounded text-xs">
                          {competitor}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Health Score */}
              <div className="text-center">
                <div className="relative inline-block">
                  <div className="w-48 h-48 rounded-full border-8 border-gray-800 flex items-center justify-center relative mx-auto mb-6 overflow-hidden animate-score-bounce">
                    <div 
                      className="absolute inset-0 bg-gradient-to-b from-electric-blue to-cyber-purple rounded-full opacity-20"
                      style={{ 
                        clipPath: `inset(${100 - scanResult.healthScore}% 0 0 0)` 
                      }}
                    />
                    <div className="text-center z-10">
                      <Gauge className="h-8 w-8 text-electric-blue mx-auto mb-1" />
                      <div className="text-5xl font-bold text-white">
                        {scanResult.healthScore}
                      </div>
                      <div className="text-lg text-electric-blue font-semibold">
                        / 100
                      </div>
                    </div>
                  </div>
                  
                  <div className="absolute -right-2 -bottom-2 bg-black border-2 border-neon-lime rounded-full p-2 animate-float">
                    <Trophy className="h-8 w-8 text-neon-lime" />
                  </div>
                </div>
                
                <div className={getFitnessLevel(scanResult.healthScore).className + " inline-flex mx-auto mb-2"}>
                  <span className="font-display font-bold">
                    Site Fitness Level: {getFitnessLevel(scanResult.healthScore).level}
                  </span>
                </div>
                
                <div className="text-xl text-gray-300 mb-2 font-display">
                  {getFitnessDescription(scanResult.healthScore)}
                </div>
                <div className="text-gray-400 italic font-body max-w-2xl mx-auto">
                  {scanResult.funnySummary}
                </div>
                {scanResult.personalizedInsight && (
                  <div className="mt-3 p-3 bg-electric-blue/10 border border-electric-blue/20 rounded-lg">
                    <p className="text-electric-blue text-sm font-body">
                      <strong className="font-display">Personalized Insight:</strong> {scanResult.personalizedInsight}
                    </p>
                  </div>
                )}
              </div>

              {/* Technical Metrics Dashboard */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gray-800/50 border border-electric-blue/20 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-electric-blue">{scanResult.technicalMetrics.pagesCrawled}</div>
                  <div className="text-sm text-gray-300 font-display">Pages Crawled</div>
                </div>
                <div className="bg-gray-800/50 border border-electric-blue/20 rounded-lg p-4 text-center">
                  <div className={`text-2xl font-bold ${
                    scanResult.technicalMetrics.responseTime < 1000 ? 'text-neon-lime' : 
                    scanResult.technicalMetrics.responseTime < 3000 ? 'text-electric-blue' : 'text-red-400'
                  }`}>{scanResult.technicalMetrics.responseTime}ms</div>
                  <div className="text-sm text-gray-300 font-display">Load Time</div>
                </div>
                <div className="bg-gray-800/50 border border-electric-blue/20 rounded-lg p-4 text-center">
                  <div className={`text-2xl font-bold ${scanResult.technicalMetrics.hasSSL ? 'text-neon-lime' : 'text-red-400'}`}>
                    {scanResult.technicalMetrics.hasSSL ? 'Yes' : 'No'}
                  </div>
                  <div className="text-sm text-gray-300 font-display">SSL Secure</div>
                </div>
                <div className="bg-gray-800/50 border border-electric-blue/20 rounded-lg p-4 text-center">
                  <div className={`text-2xl font-bold ${scanResult.technicalMetrics.hasSitemap ? 'text-neon-lime' : 'text-red-400'}`}>
                    {scanResult.technicalMetrics.hasSitemap ? 'Found' : 'Missing'}
                  </div>
                  <div className="text-sm text-gray-300 font-display">Sitemap</div>
                </div>
              </div>

              {/* Enhanced Social Media Report Component */}
              {scanResult.enhancedSocialMediaReport && (
                <div className="bg-gradient-to-br from-cyber-purple/10 via-electric-blue/10 to-neon-lime/10 border border-cyber-purple/20 rounded-xl p-6 relative overflow-hidden">
                  {/* Animated background elements */}
                  <div className="absolute inset-0 opacity-5">
                    <div className="absolute top-6 right-6 w-12 h-12 border border-cyber-purple rounded-full animate-pulse delay-500" />
                    <div className="absolute bottom-6 left-6 w-8 h-8 border border-neon-lime rounded-full animate-pulse delay-1000" />
                    <div className="absolute top-1/2 left-1/2 w-6 h-6 border border-electric-blue rounded-full animate-pulse" />
                  </div>
                  
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className="text-xl font-bold text-cyber-purple mb-2 font-display flex items-center">
                          <MessageSquare className="h-6 w-6 mr-2" />
                          Social Media Power Analysis
                        </h3>
                        <p className="text-gray-300 text-sm font-body">
                          Your digital networking and shareability game analysis
                        </p>
                      </div>
                      <div className="text-center">
                        <div className={`text-4xl font-bold mb-1 ${scanResult.enhancedSocialMediaReport.shareabilityScore >= 70 ? 'text-neon-lime' : scanResult.enhancedSocialMediaReport.shareabilityScore >= 40 ? 'text-electric-blue' : 'text-red-400'}`}>
                          {scanResult.enhancedSocialMediaReport.shareabilityScore}
                        </div>
                        <div className="text-sm text-gray-400 font-display">Share Score</div>
                      </div>
                    </div>
                    
                    {/* Enhanced Social Platforms Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                      {Object.entries(scanResult.enhancedSocialMediaReport.platforms).map(([platform, isConnected]) => (
                        <div key={platform} className={`p-3 rounded-lg border text-center transition-all duration-300 ${isConnected ? 'bg-neon-lime/10 border-neon-lime/30 text-neon-lime hover:bg-neon-lime/20' : 'bg-gray-800/50 border-gray-600/30 text-gray-500 hover:border-gray-500/50'}`}>
                          <div className="text-xs font-semibold font-display capitalize">{platform}</div>
                          <div className="text-xs mt-1">{isConnected ? 'Connected' : 'Missing'}</div>
                        </div>
                      ))}
                    </div>
                    
                    {/* Social Media Features Status */}
                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                      <div className={`p-3 rounded-lg border transition-all duration-300 ${scanResult.enhancedSocialMediaReport.hasOpenGraph ? 'bg-neon-lime/10 border-neon-lime/30 hover:bg-neon-lime/20' : 'bg-red-500/10 border-red-500/30 hover:bg-red-500/20'}`}>
                        <div className="text-sm font-semibold font-display mb-1">
                          Open Graph Tags
                        </div>
                        <div className={`text-xs ${scanResult.enhancedSocialMediaReport.hasOpenGraph ? 'text-neon-lime' : 'text-red-400'}`}>
                          {scanResult.enhancedSocialMediaReport.hasOpenGraph ? 'Optimized for sharing' : 'Missing - links look boring when shared'}
                        </div>
                      </div>
                      <div className={`p-3 rounded-lg border transition-all duration-300 ${scanResult.enhancedSocialMediaReport.hasTwitterCards ? 'bg-neon-lime/10 border-neon-lime/30 hover:bg-neon-lime/20' : 'bg-red-500/10 border-red-500/30 hover:bg-red-500/20'}`}>
                        <div className="text-sm font-semibold font-display mb-1">
                          Twitter Cards
                        </div>
                        <div className={`text-xs ${scanResult.enhancedSocialMediaReport.hasTwitterCards ? 'text-neon-lime' : 'text-red-400'}`}>
                          {scanResult.enhancedSocialMediaReport.hasTwitterCards ? 'Twitter ready for rich previews' : 'Missing - plain links on Twitter'}
                        </div>
                      </div>
                    </div>
                    
                    {/* Missing Platforms Alert */}
                    {scanResult.enhancedSocialMediaReport.missingPlatforms && scanResult.enhancedSocialMediaReport.missingPlatforms.length > 0 && (
                      <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                        <div className="text-sm font-semibold text-red-400 mb-1 font-display">Missing Platform Connections:</div>
                        <div className="flex flex-wrap gap-1">
                          {scanResult.enhancedSocialMediaReport.missingPlatforms.map((platform, index) => (
                            <span key={index} className="bg-red-500/20 text-red-300 px-2 py-1 rounded text-xs">
                              {platform}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {/* Social Media Opportunities */}
                    {scanResult.enhancedSocialMediaReport.opportunities && scanResult.enhancedSocialMediaReport.opportunities.length > 0 && (
                      <div className="mb-4 p-3 bg-electric-blue/5 border border-electric-blue/20 rounded-lg">
                        <div className="text-sm font-semibold text-electric-blue mb-2 font-display">Growth Opportunities:</div>
                        <ul className="text-xs text-gray-300 space-y-1">
                          {scanResult.enhancedSocialMediaReport.opportunities.map((opp, index) => (
                            <li key={index} className="flex items-start space-x-2">
                              <div className="w-1.5 h-1.5 bg-electric-blue rounded-full mt-1.5 flex-shrink-0" />
                              <span>{opp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    
                    {/* Action Recommendations */}
                    {scanResult.enhancedSocialMediaReport.recommendations && scanResult.enhancedSocialMediaReport.recommendations.length > 0 && (
                      <div>
                        <h4 className="text-sm font-bold text-cyber-purple mb-3 font-display">Recommended Actions:</h4>
                        <div className="space-y-3">
                          {scanResult.enhancedSocialMediaReport.recommendations.slice(0, 3).map((rec, index) => (
                            <motion.div 
                              key={index}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.1 }}
                              className="bg-cyber-purple/5 border border-cyber-purple/20 rounded-lg p-3 hover:border-cyber-purple/40 transition-all duration-300"
                            >
                              <div className="flex items-start justify-between mb-2">
                                <div className="font-semibold text-cyber-purple text-sm font-display capitalize">
                                  {rec.platform} Optimization
                                </div>
                                <div className="flex space-x-1">
                                  <div className={`text-xs px-2 py-1 rounded ${rec.impact === 'high' ? 'bg-purple-500/20 text-purple-300' : rec.impact === 'medium' ? 'bg-blue-500/20 text-blue-300' : 'bg-gray-500/20 text-gray-300'}`}>
                                    {rec.impact} impact
                                  </div>
                                  <div className={`text-xs px-2 py-1 rounded ${rec.effort === 'easy' ? 'bg-green-500/20 text-green-300' : rec.effort === 'medium' ? 'bg-yellow-500/20 text-yellow-300' : 'bg-red-500/20 text-red-300'}`}>
                                    {rec.effort}
                                  </div>
                                </div>
                              </div>
                              <div className="text-gray-300 text-xs font-body">
                                {rec.action}
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
              
              {/* Fallback to existing SocialMediaReport component if enhanced not available */}
              {!scanResult.enhancedSocialMediaReport && scanResult.socialMediaReport && (
                <SocialMediaReport socialMediaReport={scanResult.socialMediaReport} />
              )}

              {/* Fallback to legacy social media display */}
              {!scanResult.socialMediaReport && (scanResult.socialMediaScore > 0 || scanResult.socialMediaIssues?.length > 0) && (
              <div className="bg-gradient-to-br from-cyber-purple/10 via-electric-blue/10 to-neon-lime/10 border border-cyber-purple/20 rounded-xl p-6 relative overflow-hidden">
                {/* Animated background elements */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute top-6 right-6 w-12 h-12 border border-cyber-purple rounded-full animate-pulse delay-500" />
                  <div className="absolute bottom-6 left-6 w-8 h-8 border border-neon-lime rounded-full animate-pulse delay-1000" />
                  <div className="absolute top-1/2 left-1/2 w-6 h-6 border border-electric-blue rounded-full animate-pulse" />
                </div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-xl font-bold text-cyber-purple mb-2 font-display flex items-center">
                        <MessageSquare className="h-6 w-6 mr-2" />
                        Social Media Power Level
                      </h3>
                      <p className="text-gray-300 text-sm font-body">
                        Your digital networking game analysis
                      </p>
                    </div>
                    <div className="text-center">
                      <div className={`text-4xl font-bold mb-1 ${
                        (scanResult.socialMediaScore || 0) >= 70 ? 'text-neon-lime' :
                        (scanResult.socialMediaScore || 0) >= 40 ? 'text-electric-blue' : 'text-red-400'
                      }`}>
                        {scanResult.socialMediaScore || 0}
                      </div>
                      <div className="text-sm text-gray-400 font-display">Social XP</div>
                    </div>
                  </div>
                  
                  {/* Social Platforms Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                    {['Facebook', 'Twitter', 'Instagram', 'LinkedIn'].map((platform) => {
                      const isFound = scanResult.socialMediaPlatforms?.includes(platform.toLowerCase()) || 
                                     scanResult.socialMediaAnalysis?.platforms?.[platform.toLowerCase()];
                      return (
                        <div key={platform} className={`p-3 rounded-lg border text-center ${
                          isFound 
                            ? 'bg-neon-lime/10 border-neon-lime/30 text-neon-lime' 
                            : 'bg-gray-800/50 border-gray-600/30 text-gray-500'
                        }`}>
                          <div className="text-xs font-semibold font-display">{platform}</div>
                          <div className="text-xs mt-1">{isFound ? 'Connected' : 'Missing'}</div>
                        </div>
                      );
                    })}
                  </div>
                  
                  {/* Social Media Features Status */}
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div className={`p-3 rounded-lg border ${
                      scanResult.socialMediaAnalysis?.hasOpenGraph 
                        ? 'bg-neon-lime/10 border-neon-lime/30' 
                        : 'bg-red-500/10 border-red-500/30'
                    }`}>
                      <div className="text-sm font-semibold font-display mb-1">
                        Open Graph Tags
                      </div>
                      <div className={`text-xs ${
                        scanResult.socialMediaAnalysis?.hasOpenGraph ? 'text-neon-lime' : 'text-red-400'
                      }`}>
                        {scanResult.socialMediaAnalysis?.hasOpenGraph ? 'Optimized for sharing' : 'Missing - links look boring'}
                      </div>
                    </div>
                    <div className={`p-3 rounded-lg border ${
                      scanResult.socialMediaAnalysis?.hasTwitterCards 
                        ? 'bg-neon-lime/10 border-neon-lime/30' 
                        : 'bg-red-500/10 border-red-500/30'
                    }`}>
                      <div className="text-sm font-semibold font-display mb-1">
                        Twitter Cards
                      </div>
                      <div className={`text-xs ${
                        scanResult.socialMediaAnalysis?.hasTwitterCards ? 'text-neon-lime' : 'text-red-400'
                      }`}>
                        {scanResult.socialMediaAnalysis?.hasTwitterCards ? 'Twitter ready' : 'Missing - plain links'}
                      </div>
                    </div>
                  </div>
                  
                  {/* Social Media Issues */}
                  {scanResult.socialMediaIssues && scanResult.socialMediaIssues.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="text-sm font-bold text-cyber-purple mb-2 font-display">Social Network Power-Ups Needed:</h4>
                      {scanResult.socialMediaIssues.slice(0, 3).map((issue, index) => (
                        <div key={index} className="bg-cyber-purple/10 border border-cyber-purple/20 rounded-lg p-3">
                          <div className="flex items-start justify-between mb-1">
                            <div className="font-semibold text-cyber-purple text-sm font-display">
                              {issue.issue}
                            </div>
                            <div className={`text-xs px-2 py-1 rounded ${
                              issue.impact === 'high' ? 'bg-red-500/20 text-red-300' :
                              issue.impact === 'medium' ? 'bg-yellow-500/20 text-yellow-300' :
                              'bg-blue-500/20 text-blue-300'
                            }`}>
                              {issue.impact} impact
                            </div>
                          </div>
                          <div className="text-gray-300 text-xs mb-1 font-body">
                            {issue.explanation}
                          </div>
                          <div className="text-electric-blue text-xs font-body">
                            <strong className="font-display">Quick Level-Up:</strong> {issue.quickFix}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {/* Social Media Opportunities */}
                  {scanResult.socialMediaAnalysis?.opportunities && scanResult.socialMediaAnalysis.opportunities.length > 0 && (
                    <div className="mt-4 p-3 bg-electric-blue/5 border border-electric-blue/20 rounded-lg">
                      <div className="text-sm font-semibold text-electric-blue mb-2 font-display">Networking Opportunities:</div>
                      <ul className="text-xs text-gray-300 space-y-1">
                        {scanResult.socialMediaAnalysis.opportunities.slice(0, 3).map((opp, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <div className="w-1.5 h-1.5 bg-electric-blue rounded-full mt-1.5 flex-shrink-0" />
                            <span>{opp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
              )}

              {/* Top Issues */}
              <div>
                <h3 className="text-xl font-bold text-white mb-4 flex items-center font-display">
                  <AlertCircle className="h-5 w-5 text-red-400 mr-2" />
                  Critical Issues Detected
                </h3>
                <div className="space-y-3">
                  {scanResult.topIssues.slice(0, 3).map((issue, index) => (
                    <div key={index} className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div className="font-semibold text-red-400 font-display">
                          {issue.issue}
                        </div>
                        <div className={`text-xs px-2 py-1 rounded ${
                          issue.impact === 'high' ? 'bg-red-500/20 text-red-300' :
                          issue.impact === 'medium' ? 'bg-yellow-500/20 text-yellow-300' :
                          'bg-blue-500/20 text-blue-300'
                        }`}>
                          {issue.impact} impact
                        </div>
                      </div>
                      <div className="text-gray-300 text-sm mb-2 font-body">
                        {issue.explanation}
                      </div>
                      <div className="text-electric-blue text-sm mb-2 font-body">
                        <strong className="font-display">Quick fix:</strong> {issue.quickFix}
                      </div>
                      {issue.technicalDetails && (
                        <div className="text-gray-400 text-xs font-mono bg-black/20 p-2 rounded">
                          {issue.technicalDetails}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Wins */}
              <div>
                <h3 className="text-xl font-bold text-white mb-4 flex items-center font-display">
                  <CheckCircle className="h-5 w-5 text-neon-lime mr-2" />
                  Quick Wins Available
                </h3>
                <div className="space-y-3">
                  {scanResult.quickWins.map((win, index) => (
                    <div key={index} className="bg-neon-lime/5 border border-neon-lime/20 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div className="font-semibold text-neon-lime font-display">
                          {win.title}
                        </div>
                        <div className="flex space-x-2">
                          <div className={`text-xs px-2 py-1 rounded ${
                            win.effort === 'easy' ? 'bg-green-500/20 text-green-300' :
                            win.effort === 'medium' ? 'bg-yellow-500/20 text-yellow-300' :
                            'bg-red-500/20 text-red-300'
                          }`}>
                            {win.effort}
                          </div>
                          <div className={`text-xs px-2 py-1 rounded ${
                            win.impact === 'high' ? 'bg-purple-500/20 text-purple-300' :
                            win.impact === 'medium' ? 'bg-blue-500/20 text-blue-300' :
                            'bg-gray-500/20 text-gray-300'
                          }`}>
                            {win.impact} impact
                          </div>
                        </div>
                      </div>
                      <div className="text-gray-300 text-sm mb-2 font-body">
                        {win.description}
                      </div>
                      {win.implementation && (
                        <div className="text-electric-blue text-sm font-body">
                          <strong className="font-display">How to implement:</strong> {win.implementation}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Enhanced Implementation Guides (New Structure) */}
              {scanResult.implementationGuides && scanResult.implementationGuides.length > 0 && (
                <div className="bg-gradient-to-br from-neon-lime/5 via-electric-blue/5 to-cyber-purple/5 border border-neon-lime/20 rounded-xl p-6 relative overflow-hidden">
                  {/* Animated background elements */}
                  <div className="absolute inset-0 opacity-5">
                    <div className="absolute top-4 right-4 w-16 h-16 border border-neon-lime animate-pulse" style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }} />
                    <div className="absolute bottom-4 left-4 w-12 h-12 border border-electric-blue animate-pulse delay-500" style={{ clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)' }} />
                  </div>
                  
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold text-neon-lime mb-4 font-display flex items-center">
                      <BarChart3 className="h-6 w-6 mr-2" />
                      Step-by-Step Implementation Roadmap
                    </h3>
                    <p className="text-gray-300 text-sm mb-6 font-body">
                      Detailed action plans to transform your website's performance
                    </p>
                    
                    <div className="space-y-6">
                      {scanResult.implementationGuides.map((guide, index) => (
                        <motion.div 
                          key={index}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="bg-black/20 border border-neon-lime/20 rounded-lg p-4 hover:border-neon-lime/40 transition-all duration-300"
                        >
                          <div className="flex items-start justify-between mb-3">
                            <h4 className="text-lg font-semibold text-neon-lime font-display">
                              {guide.title}
                            </h4>
                            <div className="flex space-x-2">
                              <div className={`text-xs px-2 py-1 rounded ${guide.difficulty === 'easy' ? 'bg-green-500/20 text-green-300' : guide.difficulty === 'medium' ? 'bg-yellow-500/20 text-yellow-300' : 'bg-red-500/20 text-red-300'}`}>
                                {guide.difficulty}
                              </div>
                              <div className={`text-xs px-2 py-1 rounded ${guide.impact === 'high' ? 'bg-purple-500/20 text-purple-300' : guide.impact === 'medium' ? 'bg-blue-500/20 text-blue-300' : 'bg-gray-500/20 text-gray-300'}`}>
                                {guide.impact} impact
                              </div>
                              <div className="text-xs px-2 py-1 rounded bg-electric-blue/20 text-electric-blue">
                                {guide.timeframe}
                              </div>
                            </div>
                          </div>
                          
                          <div className="space-y-3">
                            {guide.steps.map((step, stepIndex) => (
                              <div key={stepIndex} className="flex items-start space-x-3">
                                <div className="flex-shrink-0 w-6 h-6 bg-neon-lime text-black rounded-full flex items-center justify-center text-xs font-bold">
                                  {stepIndex + 1}
                                </div>
                                <p className="text-gray-300 text-sm font-body flex-1">{step}</p>
                              </div>
                            ))}
                          </div>
                          
                          {guide.technicalDetails && (
                            <div className="mt-3 p-2 bg-electric-blue/5 border border-electric-blue/20 rounded text-xs text-gray-400 font-mono">
                              <strong className="text-electric-blue">Technical:</strong> {guide.technicalDetails}
                            </div>
                          )}
                          
                          {guide.resources && guide.resources.length > 0 && (
                            <div className="mt-3">
                              <div className="text-xs font-semibold text-cyber-purple mb-1">Resources:</div>
                              <ul className="text-xs text-gray-400 space-y-1">
                                {guide.resources.map((resource, rIndex) => (
                                  <li key={rIndex} className="flex items-start space-x-2">
                                    <Star className="h-3 w-3 text-cyber-purple mt-0.5 flex-shrink-0" />
                                    <span>{resource}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Enhanced Competitor Analysis (New Structure) */}
              {scanResult.competitorAnalysis && (
                <div className="bg-gradient-to-br from-cyber-purple/10 via-electric-blue/10 to-pink-500/10 border border-cyber-purple/20 rounded-xl p-6 relative overflow-hidden">
                  {/* Animated background */}
                  <div className="absolute inset-0 opacity-5">
                    <motion.div 
                      className="absolute top-6 right-6 w-12 h-12 border border-cyber-purple"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                      style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
                    />
                  </div>
                  
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold text-cyber-purple mb-4 font-display flex items-center">
                      <TrendingUp className="h-6 w-6 mr-2" />
                      Advanced Competitor Intelligence
                    </h3>
                    
                    {scanResult.competitorAnalysis.competitors && scanResult.competitorAnalysis.competitors.length > 0 && (
                      <div className="mb-6">
                        <h4 className="text-lg font-semibold text-cyber-purple mb-3 font-display">Competitor Deep-Dive Analysis</h4>
                        <div className="grid md:grid-cols-2 gap-4">
                          {scanResult.competitorAnalysis.competitors.map((competitor, index) => (
                            <div key={index} className="bg-black/20 border border-cyber-purple/20 rounded-lg p-4">
                              <h5 className="font-semibold text-cyber-purple mb-2 font-display">{competitor.name}</h5>
                              
                              <div className="space-y-2 text-xs">
                                <div>
                                  <div className="text-neon-lime font-semibold mb-1">Strengths:</div>
                                  <ul className="text-gray-300 space-y-1">
                                    {competitor.strengths.map((strength, sIndex) => (
                                      <li key={sIndex} className="flex items-start space-x-1">
                                        <div className="w-1 h-1 bg-neon-lime rounded-full mt-1.5 flex-shrink-0" />
                                        <span>{strength}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                                
                                <div>
                                  <div className="text-red-400 font-semibold mb-1">Weaknesses:</div>
                                  <ul className="text-gray-300 space-y-1">
                                    {competitor.weaknesses.map((weakness, wIndex) => (
                                      <li key={wIndex} className="flex items-start space-x-1">
                                        <div className="w-1 h-1 bg-red-400 rounded-full mt-1.5 flex-shrink-0" />
                                        <span>{weakness}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                                
                                <div>
                                  <div className="text-electric-blue font-semibold mb-1">Opportunities:</div>
                                  <ul className="text-gray-300 space-y-1">
                                    {competitor.opportunities.map((opportunity, oIndex) => (
                                      <li key={oIndex} className="flex items-start space-x-1">
                                        <div className="w-1 h-1 bg-electric-blue rounded-full mt-1.5 flex-shrink-0" />
                                        <span>{opportunity}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {scanResult.competitorAnalysis.gaps && scanResult.competitorAnalysis.gaps.length > 0 && (
                      <div className="mb-4">
                        <h4 className="text-lg font-semibold text-neon-lime mb-2 font-display">Market Gap Opportunities</h4>
                        <div className="grid md:grid-cols-2 gap-2">
                          {scanResult.competitorAnalysis.gaps.map((gap, index) => (
                            <div key={index} className="bg-neon-lime/5 border border-neon-lime/20 rounded p-3 text-sm text-gray-300">
                              {gap}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {scanResult.competitorAnalysis.positioningAdvice && (
                      <div className="p-4 bg-electric-blue/5 border border-electric-blue/20 rounded-lg">
                        <div className="text-sm font-semibold text-electric-blue mb-2 font-display">Strategic Positioning Advice:</div>
                        <p className="text-gray-300 text-sm font-body">{scanResult.competitorAnalysis.positioningAdvice}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
              
              {/* Fallback to legacy competitor analysis if new structure not available */}
              {!scanResult.competitorAnalysis && scanResult.competitorSnapshot && (
                <div className="bg-cyber-purple/10 border border-cyber-purple/20 rounded-lg p-6">
                  <h3 className="text-lg font-bold text-cyber-purple mb-4 font-display">
                    Competitor Battle Report
                  </h3>
                  <p className="text-gray-300 text-sm mb-3 font-body">
                    {scanResult.competitorSnapshot.analysis}
                  </p>
                  {scanResult.competitorSnapshot.specificCompetitors && scanResult.competitorSnapshot.specificCompetitors.length > 0 && (
                    <div className="mb-3">
                      <div className="text-sm font-semibold text-cyber-purple mb-1 font-display">Key Competitors:</div>
                      <div className="flex flex-wrap gap-2">
                        {scanResult.competitorSnapshot.specificCompetitors.map((competitor, index) => (
                          <span key={index} className="bg-cyber-purple/20 text-cyber-purple px-2 py-1 rounded text-xs">
                            {competitor}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  <p className="text-electric-blue text-sm font-body">
                    <strong className="font-display">Strategic Move:</strong> {scanResult.competitorSnapshot.suggestion}
                  </p>
                  {scanResult.competitorSnapshot.gapOpportunities && scanResult.competitorSnapshot.gapOpportunities.length > 0 && (
                    <div className="mt-3">
                      <div className="text-sm font-semibold text-neon-lime mb-1 font-display">Gap Opportunities:</div>
                      <ul className="list-disc list-inside text-sm text-gray-300 space-y-1">
                        {scanResult.competitorSnapshot.gapOpportunities.map((opp, index) => (
                          <li key={index}>{opp}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* Industry-Specific Tips */}
              {scanResult.industrySpecificTips.length > 0 && (
                <div className="bg-gradient-to-r from-electric-blue/5 to-cyber-purple/5 border border-electric-blue/20 rounded-lg p-6">
                  <h3 className="text-lg font-bold text-white mb-4 font-display">
                    {scanResult.industry.charAt(0).toUpperCase() + scanResult.industry.slice(1)} Industry Tips
                  </h3>
                  <div className="space-y-2">
                    {scanResult.industrySpecificTips.map((tip, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-electric-blue rounded-full mt-2 flex-shrink-0" />
                        <p className="text-gray-300 text-sm font-body">{tip}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Premium Content - Detailed Analysis (Demo Mode / Paid Only) */}
              {(isDemoMode || scanResult.scanType === 'paid' || scanResult.scanType === 'demo') && scanResult.detailedAnalysis && (
                <div className="bg-gradient-to-br from-neon-lime/10 via-electric-blue/10 to-cyber-purple/10 border border-neon-lime/20 rounded-xl p-6 relative">
                  <div className="absolute top-4 right-4 bg-neon-lime text-black text-xs font-bold py-1 px-3 rounded-full">
                    PREMIUM
                  </div>
                  <h3 className="text-xl font-bold text-neon-lime mb-4 font-display flex items-center">
                    <Target className="h-6 w-6 mr-2" />
                    Advanced Battle Analysis
                  </h3>
                  <div className="space-y-4">
                    {Object.entries(scanResult.detailedAnalysis).map(([key, value], index) => (
                      <div key={index} className="bg-black/20 border border-neon-lime/20 rounded-lg p-4">
                        <h4 className="text-lg font-semibold text-neon-lime mb-2 font-display capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </h4>
                        <div className="text-gray-300 text-sm font-body">
                          {typeof value === 'string' ? value : JSON.stringify(value, null, 2)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Premium Content - Step by Step Guides (Demo Mode / Paid Only) */}
              {(isDemoMode || scanResult.scanType === 'paid' || scanResult.scanType === 'demo') && scanResult.stepByStepGuides && (
                <div className="bg-gradient-to-br from-pink-500/10 via-purple-500/10 to-blue-500/10 border border-pink-500/20 rounded-xl p-6 relative">
                  <div className="absolute top-4 right-4 bg-pink-400 text-black text-xs font-bold py-1 px-3 rounded-full">
                    PREMIUM
                  </div>
                  <h3 className="text-xl font-bold text-pink-400 mb-4 font-display flex items-center">
                    <Settings className="h-6 w-6 mr-2" />
                    Level-Up Implementation Guide
                  </h3>
                  <div className="space-y-4">
                    {Object.entries(scanResult.stepByStepGuides).map(([key, steps], index) => (
                      <div key={index} className="bg-black/20 border border-pink-500/20 rounded-lg p-4">
                        <h4 className="text-lg font-semibold text-pink-400 mb-3 font-display capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </h4>
                        <div className="space-y-2">
                          {Array.isArray(steps) ? steps.map((step, stepIndex) => (
                            <div key={stepIndex} className="flex items-start space-x-3">
                              <div className="flex-shrink-0 w-6 h-6 bg-pink-400 text-black rounded-full flex items-center justify-center text-xs font-bold">
                                {stepIndex + 1}
                              </div>
                              <p className="text-gray-300 text-sm font-body">{step}</p>
                            </div>
                          )) : (
                            <div className="text-gray-300 text-sm font-body">
                              {typeof steps === 'string' ? steps : JSON.stringify(steps, null, 2)}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Demo Mode Indicator */}
              {isDemoMode && (
                <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/30 rounded-lg p-4 text-center">
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <Sparkles className="h-5 w-5 text-cyan-400" />
                    <span className="text-cyan-400 font-bold font-display">DEMO MODE ACTIVE</span>
                    <Sparkles className="h-5 w-5 text-cyan-400" />
                  </div>
                  <p className="text-cyan-300 text-sm font-body">
                    You're viewing the complete premium analysis! This includes advanced competitor insights, 
                    detailed technical audits, and step-by-step implementation guides.
                  </p>
                </div>
              )}

              {/* Fix It For Me CTA */}
              <div className="relative bg-gradient-to-br from-electric-blue/10 via-cyber-purple/10 to-neon-lime/10 border border-electric-blue/20 rounded-xl p-6 overflow-hidden">
                {/* Discount Banner */}
                <div className="absolute -top-1 -right-1 bg-gradient-to-r from-neon-lime to-electric-blue text-black text-xs font-bold py-1 px-3 rounded-bl-lg font-display">
                  50% OFF TODAY!
                </div>
                
                {/* Animated background elements */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute top-4 left-4 w-8 h-8 border-2 border-electric-blue rounded-full animate-pulse" />
                  <div className="absolute bottom-4 right-4 w-6 h-6 border-2 border-neon-lime rounded-full animate-pulse delay-1000" />
                  <div className="absolute top-1/2 left-1/2 w-4 h-4 border-2 border-cyber-purple rounded-full animate-pulse delay-500" />
                </div>
                
                <div className="relative z-10 text-center">
                  <motion.div
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Target className="h-12 w-12 text-electric-blue mx-auto mb-4 animate-bounce" />
                    <h3 className="text-2xl font-bold text-white mb-2 font-display">
                      Don't Want to DIY? We'll Fix It For You!
                    </h3>
                    <p className="text-gray-300 mb-4 font-body">
                      Let our SEO experts handle all the technical fixes while you focus on running your business.
                    </p>
                    
                    {/* Pricing */}
                    <div className="flex justify-center items-center space-x-4 mb-4">
                      <div className="text-gray-500 line-through text-lg font-display">£199</div>
                      <div className="text-4xl font-bold text-neon-lime font-display">£99</div>
                      <div className="text-sm text-gray-400 font-body">one-time</div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-4 mb-6 text-left">
                      <div>
                        <div className="text-sm font-semibold text-neon-lime mb-2 font-display">We'll Handle:</div>
                        <ul className="text-xs text-gray-400 space-y-1 font-body">
                          <li>• All {scanResult.topIssues.length} critical issues identified</li>
                          <li>• Technical SEO optimization</li>
                          <li>• Content improvements</li>
                          <li>• Speed & performance fixes</li>
                        </ul>
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-electric-blue mb-2 font-display">You Get:</div>
                        <ul className="text-xs text-gray-400 space-y-1 font-body">
                          <li>• Complete implementation</li>
                          <li>• Before/after reports</li>
                          <li>• 30-day monitoring</li>
                          <li>• Results guarantee</li>
                        </ul>
                      </div>
                    </div>
                    
                    <motion.button
                      onClick={() => setShowFixItModal(true)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="arcade-btn-special w-full py-4 text-lg flex items-center justify-center space-x-2 bg-gradient-to-r from-neon-lime via-electric-blue to-cyber-purple text-black font-bold relative overflow-hidden"
                    >
                      <motion.div
                        className="absolute inset-0 bg-white/20"
                        animate={{ x: ['-100%', '100%'] }}
                        transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                      />
                      <Zap className="h-5 w-5 z-10" />
                      <span className="z-10">Fix It For Me - £99</span>
                    </motion.button>
                    
                    <p className="text-xs text-gray-500 mt-2 font-body">
                      🔒 Secure payment • 📞 Contact within 24h • 💰 Money-back guarantee
                    </p>
                  </motion.div>
                </div>
              </div>

              {/* Start Over */}
              <div className="text-center pt-4">
                <button
                  onClick={() => {
                    setScanResult(null)
                    setUrl('')
                    setEmail('')
                    setError(null)
                    setShowEmailCapture(false)
                    setCurrentPhase('')
                    setScanProgress(0)
                    setScanStartTime(0)
                    setShowFixItModal(false)
                    setFixItFormData({ name: '', email: '', phone: '', message: '' })
                    setIsDemoMode(false)
                  }}
                  className="text-electric-blue hover:text-neon-lime transition-colors underline font-medium"
                >
                  Scan Another Website
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Fix It For Me Modal */}
        <AnimatePresence>
          {showFixItModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="glass-card p-8 rounded-xl max-w-lg w-full border border-electric-blue/30 relative overflow-hidden"
              >
                {/* Close button */}
                <button
                  onClick={() => setShowFixItModal(false)}
                  className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
                
                {/* Animated background */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute top-8 left-8 w-16 h-16 border border-electric-blue rounded-full animate-spin" style={{ animationDuration: '8s' }} />
                  <div className="absolute bottom-8 right-8 w-12 h-12 border border-neon-lime rounded-full animate-spin" style={{ animationDuration: '6s', animationDirection: 'reverse' }} />
                </div>
                
                <div className="relative z-10">
                  <div className="text-center mb-6">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2 }}
                      className="w-16 h-16 bg-gradient-to-r from-neon-lime to-electric-blue rounded-full flex items-center justify-center mx-auto mb-4"
                    >
                      <Target className="h-8 w-8 text-black" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-white mb-2 font-display">
                      Let's Fix {scanResult?.businessName || 'Your Website'}!
                    </h3>
                    <p className="text-gray-300 font-body">
                      Our SEO experts will handle all {scanResult?.topIssues?.length || 'the'} issues we found. 
                      Just £99 and we'll transform your site's performance.
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-1 font-display">Your Name *</label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <input
                            type="text"
                            value={fixItFormData.name}
                            onChange={(e) => setFixItFormData({ ...fixItFormData, name: e.target.value })}
                            placeholder="John Smith"
                            className="w-full pl-10 pr-4 py-3 bg-black/50 border border-electric-blue/30 rounded-lg text-white placeholder-gray-400 focus:border-electric-blue focus:outline-none focus:ring-2 focus:ring-electric-blue/20 transition-all"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-1 font-display">Email *</label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <input
                            type="email"
                            value={fixItFormData.email}
                            onChange={(e) => setFixItFormData({ ...fixItFormData, email: e.target.value })}
                            placeholder="john@company.com"
                            className="w-full pl-10 pr-4 py-3 bg-black/50 border border-electric-blue/30 rounded-lg text-white placeholder-gray-400 focus:border-electric-blue focus:outline-none focus:ring-2 focus:ring-electric-blue/20 transition-all"
                          />
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-1 font-display">Phone (Optional)</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <input
                          type="tel"
                          value={fixItFormData.phone}
                          onChange={(e) => setFixItFormData({ ...fixItFormData, phone: e.target.value })}
                          placeholder="+44 20 1234 5678"
                          className="w-full pl-10 pr-4 py-3 bg-black/50 border border-electric-blue/30 rounded-lg text-white placeholder-gray-400 focus:border-electric-blue focus:outline-none focus:ring-2 focus:ring-electric-blue/20 transition-all"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-1 font-display">Specific Requirements (Optional)</label>
                      <div className="relative">
                        <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <textarea
                          value={fixItFormData.message}
                          onChange={(e) => setFixItFormData({ ...fixItFormData, message: e.target.value })}
                          placeholder="Any specific goals or priorities for your website improvement?"
                          rows={3}
                          className="w-full pl-10 pr-4 py-3 bg-black/50 border border-electric-blue/30 rounded-lg text-white placeholder-gray-400 focus:border-electric-blue focus:outline-none focus:ring-2 focus:ring-electric-blue/20 transition-all resize-none"
                        />
                      </div>
                    </div>
                    
                    {/* Summary */}
                    <div className="bg-electric-blue/5 border border-electric-blue/20 rounded-lg p-4">
                      <div className="text-sm text-electric-blue font-semibold mb-2 font-display">What happens next:</div>
                      <ul className="text-xs text-gray-400 space-y-1 font-body">
                        <li>✅ We'll contact you within 24 hours</li>
                        <li>✅ Discuss your website goals and timeline</li>
                        <li>✅ Begin fixing all identified SEO issues</li>
                        <li>✅ Provide before/after reports and monitoring</li>
                      </ul>
                    </div>
                    
                    <div className="flex space-x-3 pt-2">
                      <button
                        onClick={() => setShowFixItModal(false)}
                        className="flex-1 px-4 py-3 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg transition-colors border border-gray-700 font-display"
                      >
                        Maybe Later
                      </button>
                      <button
                        onClick={handleFixItSubmit}
                        disabled={isSubmittingFixIt || !fixItFormData.name.trim() || !fixItFormData.email.trim()}
                        className="flex-1 arcade-btn py-3 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmittingFixIt ? (
                          <>
                            <Loader className="h-4 w-4 animate-spin" />
                            <span>Submitting...</span>
                          </>
                        ) : (
                          <>
                            <Target className="h-4 w-4" />
                            <span>Start My Upgrade - £99</span>
                          </>
                        )}
                      </button>
                    </div>
                    
                    <p className="text-xs text-center text-gray-500 font-body">
                      🔒 Secure & confidential • 💰 Money-back guarantee • 📞 UK-based team
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Email Capture Modal */}
        <AnimatePresence>
          {showEmailCapture && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="glass-card p-8 rounded-xl max-w-md w-full border border-electric-blue/30"
              >
                <h3 className="text-xl font-bold text-white mb-4 text-center font-display">
                  Get Your Complete {scanResult?.businessName || 'SEO'} Report
                </h3>
                <p className="text-gray-300 mb-6 text-center font-body">
                  Get your {scanResult?.technicalMetrics?.pagesCrawled || 'comprehensive'} page analysis plus 
                  {scanResult?.industry ? ` ${scanResult.industry}-specific` : ''} bonus tips sent straight to your inbox
                </p>
                
                <div className="space-y-4">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your.email@domain.com"
                    className="w-full px-4 py-3 bg-black/50 border border-electric-blue/30 rounded-lg text-white placeholder-gray-400 focus:border-electric-blue focus:outline-none focus:ring-2 focus:ring-electric-blue/20 transition-all"
                  />
                  
                  <div className="flex space-x-3">
                    <button
                      onClick={() => setShowEmailCapture(false)}
                      className="flex-1 px-4 py-3 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg transition-colors border border-gray-700"
                    >
                      Skip
                    </button>
                    <button
                      onClick={handleEmailSubmit}
                      className="flex-1 arcade-btn"
                    >
                      Send Report
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}