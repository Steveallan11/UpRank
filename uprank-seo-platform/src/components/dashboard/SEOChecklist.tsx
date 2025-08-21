import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, ChevronRight, Check, Clock, AlertCircle, Star } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../contexts/AuthContext'
import { toast } from 'sonner'

interface ChecklistItem {
  id: string
  title: string
  description: string
  category: 'technical' | 'content' | 'performance' | 'local'
  priority: 'high' | 'medium' | 'low'
  difficulty: 'easy' | 'medium' | 'hard'
  estimatedTime: string
  steps: string[]
  tips: string[]
  isCompleted?: boolean
  completedAt?: string
}

interface ChecklistProgress {
  checklist_item_id: string
  is_completed: boolean
  completed_at?: string
  notes?: string
}

const checklistData: ChecklistItem[] = [
  // Technical SEO
  {
    id: 'ssl-certificate',
    title: 'SSL Certificate Setup',
    description: 'Ensure your website uses HTTPS for security and SEO benefits',
    category: 'technical',
    priority: 'high',
    difficulty: 'easy',
    estimatedTime: '15 minutes',
    steps: [
      'Check current URL protocol (HTTP vs HTTPS)',
      'Purchase SSL certificate from hosting provider',
      'Install and configure SSL certificate',
      'Set up 301 redirects from HTTP to HTTPS',
      'Update internal links to use HTTPS',
      'Test all pages for mixed content warnings'
    ],
    tips: [
      'Most hosting providers offer free SSL certificates',
      'Use SSL checker tools to verify installation',
      'Update Google Search Console settings'
    ]
  },
  {
    id: 'page-speed-optimization',
    title: 'Page Speed Optimization',
    description: 'Optimize your website loading speed for better user experience and rankings',
    category: 'technical',
    priority: 'high',
    difficulty: 'medium',
    estimatedTime: '2-4 hours',
    steps: [
      'Run Google PageSpeed Insights test',
      'Compress and optimize images (WebP format)',
      'Minify CSS, JavaScript, and HTML',
      'Enable browser caching',
      'Use Content Delivery Network (CDN)',
      'Optimize server response time',
      'Remove unused plugins and code'
    ],
    tips: [
      'Aim for PageSpeed score of 90+ on mobile and desktop',
      'Consider lazy loading for images',
      'Use compressed image formats like WebP'
    ]
  },
  {
    id: 'mobile-responsive',
    title: 'Mobile Responsiveness',
    description: 'Ensure your website works perfectly on all mobile devices',
    category: 'technical',
    priority: 'high',
    difficulty: 'medium',
    estimatedTime: '4-8 hours',
    steps: [
      'Test website on various mobile devices',
      'Use responsive design principles',
      'Optimize touch targets (buttons, links)',
      'Test mobile page speed',
      'Ensure text is readable without zooming',
      'Check that content fits without horizontal scrolling'
    ],
    tips: [
      'Use Google Mobile-Friendly Test tool',
      'Test on real devices, not just browser tools',
      'Consider mobile-first design approach'
    ]
  },
  {
    id: 'xml-sitemap',
    title: 'XML Sitemap Creation',
    description: 'Create and submit XML sitemap to help search engines crawl your site',
    category: 'technical',
    priority: 'medium',
    difficulty: 'easy',
    estimatedTime: '30 minutes',
    steps: [
      'Generate XML sitemap using tools or plugins',
      'Include all important pages in sitemap',
      'Upload sitemap to website root directory',
      'Submit sitemap to Google Search Console',
      'Submit sitemap to Bing Webmaster Tools',
      'Add sitemap location to robots.txt'
    ],
    tips: [
      'Update sitemap regularly when adding new content',
      'Keep sitemap under 50MB and 50,000 URLs',
      'Use sitemap index files for large sites'
    ]
  },
  {
    id: 'robots-txt',
    title: 'Robots.txt Configuration',
    description: 'Configure robots.txt file to guide search engine crawling',
    category: 'technical',
    priority: 'medium',
    difficulty: 'easy',
    estimatedTime: '20 minutes',
    steps: [
      'Create robots.txt file in website root',
      'Allow crawling of important content',
      'Disallow crawling of admin and private areas',
      'Add sitemap location reference',
      'Test robots.txt using Google Search Console',
      'Monitor crawl errors regularly'
    ],
    tips: [
      'Be careful not to block important pages',
      'Test changes before implementing',
      'Keep robots.txt simple and clear'
    ]
  },
  // Content Optimization
  {
    id: 'meta-titles-descriptions',
    title: 'Meta Titles & Descriptions',
    description: 'Optimize meta titles and descriptions for better click-through rates',
    category: 'content',
    priority: 'high',
    difficulty: 'easy',
    estimatedTime: '2-3 hours',
    steps: [
      'Audit all page titles and meta descriptions',
      'Write unique titles for each page (50-60 characters)',
      'Create compelling meta descriptions (150-160 characters)',
      'Include target keywords naturally',
      'Add call-to-action phrases in descriptions',
      'Test snippets in search results'
    ],
    tips: [
      'Use tools like Yoast or Screaming Frog for auditing',
      'Include brand name in titles',
      'Make descriptions compelling and clickable'
    ]
  },
  {
    id: 'heading-structure',
    title: 'Heading Structure (H1-H6)',
    description: 'Organize content with proper heading hierarchy',
    category: 'content',
    priority: 'high',
    difficulty: 'easy',
    estimatedTime: '1-2 hours',
    steps: [
      'Ensure each page has one unique H1 tag',
      'Use heading tags in logical hierarchy (H2, H3, H4)',
      'Include keywords in headings naturally',
      'Keep headings descriptive and relevant',
      'Avoid skipping heading levels',
      'Review heading structure across all pages'
    ],
    tips: [
      'H1 should describe the main topic of the page',
      'Use headings to improve content readability',
      'Consider user experience when structuring headings'
    ]
  },
  {
    id: 'image-alt-tags',
    title: 'Image Alt Tags',
    description: 'Add descriptive alt tags to all images for accessibility and SEO',
    category: 'content',
    priority: 'medium',
    difficulty: 'easy',
    estimatedTime: '1-2 hours',
    steps: [
      'Audit all images on your website',
      'Write descriptive alt text for each image',
      'Keep alt text concise (125 characters or less)',
      'Include keywords naturally when relevant',
      'Leave alt text empty for decorative images',
      'Test alt text with screen readers'
    ],
    tips: [
      'Describe what you see in the image',
      'Avoid keyword stuffing in alt tags',
      'Consider the context where image appears'
    ]
  },
  {
    id: 'internal-linking',
    title: 'Internal Linking Strategy',
    description: 'Create a strong internal linking structure to distribute page authority',
    category: 'content',
    priority: 'medium',
    difficulty: 'medium',
    estimatedTime: '3-5 hours',
    steps: [
      'Map your website content hierarchy',
      'Identify high-authority pages',
      'Create topic clusters and pillar pages',
      'Add contextual internal links',
      'Use descriptive anchor text',
      'Ensure all pages are reachable within 3 clicks'
    ],
    tips: [
      'Link to related content naturally',
      'Use varied anchor text',
      'Prioritize linking to important pages'
    ]
  },
  {
    id: 'content-quality',
    title: 'Content Quality & Depth',
    description: 'Create comprehensive, valuable content that serves user intent',
    category: 'content',
    priority: 'high',
    difficulty: 'hard',
    estimatedTime: '8-16 hours',
    steps: [
      'Research target keywords and user intent',
      'Analyze top-ranking competitors',
      'Create comprehensive content outlines',
      'Write original, valuable content',
      'Include relevant examples and data',
      'Update and refresh existing content regularly'
    ],
    tips: [
      'Focus on solving user problems',
      'Use data and examples to support points',
      'Keep content fresh and up-to-date'
    ]
  },
  // Performance & UX
  {
    id: 'core-web-vitals',
    title: 'Core Web Vitals Optimization',
    description: 'Optimize for Google\'s Core Web Vitals metrics',
    category: 'performance',
    priority: 'high',
    difficulty: 'hard',
    estimatedTime: '4-8 hours',
    steps: [
      'Measure current Core Web Vitals scores',
      'Optimize Largest Contentful Paint (LCP)',
      'Improve First Input Delay (FID)',
      'Minimize Cumulative Layout Shift (CLS)',
      'Optimize images and videos',
      'Remove render-blocking resources',
      'Monitor scores regularly'
    ],
    tips: [
      'Use Google PageSpeed Insights and Search Console',
      'Focus on mobile performance first',
      'Test on real user devices'
    ]
  },
  {
    id: 'user-experience',
    title: 'User Experience Optimization',
    description: 'Improve overall user experience and engagement metrics',
    category: 'performance',
    priority: 'medium',
    difficulty: 'medium',
    estimatedTime: '6-12 hours',
    steps: [
      'Analyze user behavior with analytics',
      'Improve website navigation structure',
      'Optimize form usability',
      'Add search functionality',
      'Implement breadcrumb navigation',
      'Test website accessibility',
      'Optimize for different devices'
    ],
    tips: [
      'Use heatmaps and user session recordings',
      'Conduct user testing sessions',
      'Focus on reducing friction'
    ]
  },
  {
    id: 'navigation-structure',
    title: 'Navigation Structure',
    description: 'Create clear, intuitive navigation for users and search engines',
    category: 'performance',
    priority: 'medium',
    difficulty: 'medium',
    estimatedTime: '3-6 hours',
    steps: [
      'Map current navigation structure',
      'Group related content logically',
      'Create clear menu labels',
      'Implement breadcrumb navigation',
      'Add search functionality',
      'Test navigation on mobile devices',
      'Ensure accessibility compliance'
    ],
    tips: [
      'Keep main navigation simple and clear',
      'Use familiar web conventions',
      'Test navigation with real users'
    ]
  },
  // Local SEO & Analytics
  {
    id: 'google-business-profile',
    title: 'Google Business Profile',
    description: 'Set up and optimize Google Business Profile for local visibility',
    category: 'local',
    priority: 'high',
    difficulty: 'easy',
    estimatedTime: '1 hour',
    steps: [
      'Claim or create Google Business Profile',
      'Verify business ownership',
      'Complete all profile sections',
      'Add high-quality business photos',
      'Set up business hours and contact info',
      'Enable messaging and Q&A features',
      'Monitor and respond to reviews'
    ],
    tips: [
      'Keep information consistent across all platforms',
      'Post regular updates and offers',
      'Encourage satisfied customers to leave reviews'
    ]
  },
  {
    id: 'analytics-setup',
    title: 'Analytics & Tracking Setup',
    description: 'Set up comprehensive tracking to measure SEO performance',
    category: 'local',
    priority: 'high',
    difficulty: 'medium',
    estimatedTime: '2-3 hours',
    steps: [
      'Install Google Analytics 4',
      'Set up Google Search Console',
      'Configure goal tracking and conversions',
      'Set up Google Tag Manager',
      'Install heatmap tracking (Hotjar/Crazy Egg)',
      'Create custom dashboards and reports',
      'Set up automated reporting'
    ],
    tips: [
      'Use UTM parameters for campaign tracking',
      'Set up conversion goals early',
      'Review data regularly and take action'
    ]
  },
  {
    id: 'local-citations',
    title: 'Local Citations & NAP Consistency',
    description: 'Ensure consistent business information across online directories',
    category: 'local',
    priority: 'medium',
    difficulty: 'medium',
    estimatedTime: '4-6 hours',
    steps: [
      'Audit current business listings',
      'Standardize Name, Address, Phone (NAP) format',
      'Claim listings on major directories',
      'Submit to industry-specific directories',
      'Monitor and update listings regularly',
      'Remove or correct inaccurate listings'
    ],
    tips: [
      'Use the exact same format everywhere',
      'Focus on quality over quantity',
      'Monitor listings for unauthorized changes'
    ]
  }
]

const categoryLabels = {
  technical: 'Technical SEO',
  content: 'Content Optimization',
  performance: 'Performance & UX',
  local: 'Local SEO & Analytics'
}

const categoryColors = {
  technical: 'from-cyan-500/10 to-blue-500/10 border-cyan-500/20',
  content: 'from-green-500/10 to-emerald-500/10 border-green-500/20',
  performance: 'from-purple-500/10 to-pink-500/10 border-purple-500/20',
  local: 'from-orange-500/10 to-yellow-500/10 border-orange-500/20'
}

const priorityColors = {
  high: 'text-red-400',
  medium: 'text-yellow-400',
  low: 'text-green-400'
}

const difficultyColors = {
  easy: 'text-green-400',
  medium: 'text-yellow-400',
  hard: 'text-red-400'
}

export default function SEOChecklist() {
  const { user } = useAuth()
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set())
  const [progress, setProgress] = useState<Record<string, ChecklistProgress>>({})
  const [loading, setLoading] = useState(true)
  const [activeCategory, setActiveCategory] = useState<string>('all')

  useEffect(() => {
    if (user) {
      loadProgress()
    }
  }, [user])

  const loadProgress = async () => {
    if (!user) return

    try {
      const { data, error } = await supabase
        .from('seo_checklist_progress')
        .select('*')
        .eq('user_id', user.id)

      if (error) {
        console.error('Error loading checklist progress:', error)
        toast.error('Failed to load checklist progress')
        return
      }

      const progressMap = data?.reduce((acc, item) => {
        acc[item.checklist_item_id] = item
        return acc
      }, {} as Record<string, ChecklistProgress>) || {}

      setProgress(progressMap)
    } catch (error) {
      console.error('Error loading progress:', error)
    } finally {
      setLoading(false)
    }
  }

  const toggleItemCompletion = async (itemId: string) => {
    if (!user) return

    const isCompleted = progress[itemId]?.is_completed || false
    const newStatus = !isCompleted

    try {
      const { error } = await supabase
        .from('seo_checklist_progress')
        .upsert({
          user_id: user.id,
          checklist_item_id: itemId,
          is_completed: newStatus,
          completed_at: newStatus ? new Date().toISOString() : null,
          updated_at: new Date().toISOString()
        }, {
          onConflict: 'user_id,checklist_item_id'
        })

      if (error) {
        console.error('Error updating progress:', error)
        toast.error('Failed to update progress')
        return
      }

      setProgress(prev => ({
        ...prev,
        [itemId]: {
          ...prev[itemId],
          checklist_item_id: itemId,
          is_completed: newStatus,
          completed_at: newStatus ? new Date().toISOString() : undefined
        }
      }))

      toast.success(newStatus ? 'Item marked as completed!' : 'Item marked as incomplete')
    } catch (error) {
      console.error('Error updating progress:', error)
      toast.error('Failed to update progress')
    }
  }

  const toggleExpanded = (itemId: string) => {
    setExpandedItems(prev => {
      const newSet = new Set(prev)
      if (newSet.has(itemId)) {
        newSet.delete(itemId)
      } else {
        newSet.add(itemId)
      }
      return newSet
    })
  }

  const filteredItems = checklistData.filter(item => 
    activeCategory === 'all' || item.category === activeCategory
  )

  const completedCount = Object.values(progress).filter(p => p.is_completed).length
  const totalCount = checklistData.length
  const completionPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0

  if (loading) {
    return (
      <div className="glass-card p-6 rounded-xl">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-700 rounded" />
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-16 bg-gray-800 rounded" />
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="glass-card p-6 rounded-xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold text-white mb-2">SEO Optimization Checklist</h3>
          <p className="text-gray-400">Complete these tasks to improve your website's search rankings</p>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-cyan-400 mb-1">
            {completedCount}/{totalCount}
          </div>
          <div className="text-sm text-gray-400">Completed</div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-400">Overall Progress</span>
          <span className="text-sm font-medium text-white">{completionPercentage}%</span>
        </div>
        <div className="progress-bar">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${completionPercentage}%` }}
            transition={{ duration: 0.8 }}
            className="progress-fill"
          />
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setActiveCategory('all')}
          className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
            activeCategory === 'all'
              ? 'bg-cyan-500 text-white'
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          }`}
        >
          All ({totalCount})
        </button>
        {Object.entries(categoryLabels).map(([key, label]) => {
          const categoryCount = checklistData.filter(item => item.category === key).length
          const categoryCompleted = checklistData.filter(item => 
            item.category === key && progress[item.id]?.is_completed
          ).length
          
          return (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                activeCategory === key
                  ? 'bg-cyan-500 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {label} ({categoryCompleted}/{categoryCount})
            </button>
          )
        })}
      </div>

      {/* Checklist Items */}
      <div className="space-y-4">
        {filteredItems.map((item) => {
          const isCompleted = progress[item.id]?.is_completed || false
          const isExpanded = expandedItems.has(item.id)
          
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`bg-gradient-to-r ${categoryColors[item.category]} border rounded-lg overflow-hidden ${
                isCompleted ? 'opacity-75' : ''
              }`}
            >
              <div 
                className="p-4 cursor-pointer hover:bg-white/5 transition-colors"
                onClick={() => toggleExpanded(item.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleItemCompletion(item.id)
                      }}
                      className={`mt-1 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                        isCompleted
                          ? 'bg-green-500 border-green-500 text-white'
                          : 'border-gray-400 hover:border-green-400'
                      }`}
                    >
                      {isCompleted && <Check className="h-3 w-3" />}
                    </button>
                    
                    <div className="flex-1">
                      <h4 className={`font-semibold mb-2 ${
                        isCompleted ? 'text-gray-400 line-through' : 'text-white'
                      }`}>
                        {item.title}
                      </h4>
                      <p className="text-gray-400 text-sm mb-2">{item.description}</p>
                      
                      <div className="flex items-center space-x-4 text-xs">
                        <span className={`px-2 py-1 rounded ${priorityColors[item.priority]} bg-gray-800`}>
                          {item.priority.toUpperCase()} Priority
                        </span>
                        <span className={`px-2 py-1 rounded ${difficultyColors[item.difficulty]} bg-gray-800`}>
                          {item.difficulty.charAt(0).toUpperCase() + item.difficulty.slice(1)}
                        </span>
                        <span className="flex items-center text-gray-400">
                          <Clock className="h-3 w-3 mr-1" />
                          {item.estimatedTime}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <button className="ml-2 p-1 hover:bg-white/10 rounded">
                    {isExpanded ? (
                      <ChevronDown className="h-5 w-5 text-gray-400" />
                    ) : (
                      <ChevronRight className="h-5 w-5 text-gray-400" />
                    )}
                  </button>
                </div>
              </div>
              
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="border-t border-gray-700 bg-gray-900/30 p-4"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-semibold text-white mb-3 flex items-center">
                        <AlertCircle className="h-4 w-4 mr-2 text-cyan-400" />
                        Step-by-Step Instructions
                      </h5>
                      <ol className="space-y-2">
                        {item.steps.map((step, index) => (
                          <li key={index} className="text-sm text-gray-300 flex items-start">
                            <span className="inline-block w-6 h-6 bg-cyan-500/20 text-cyan-400 rounded-full text-xs flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                              {index + 1}
                            </span>
                            {step}
                          </li>
                        ))}
                      </ol>
                    </div>
                    
                    <div>
                      <h5 className="font-semibold text-white mb-3 flex items-center">
                        <Star className="h-4 w-4 mr-2 text-yellow-400" />
                        Pro Tips
                      </h5>
                      <ul className="space-y-2">
                        {item.tips.map((tip, index) => (
                          <li key={index} className="text-sm text-gray-300 flex items-start">
                            <span className="inline-block w-2 h-2 bg-yellow-400 rounded-full mr-3 mt-2 flex-shrink-0" />
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  {isCompleted && progress[item.id]?.completed_at && (
                    <div className="mt-4 pt-4 border-t border-gray-700">
                      <div className="flex items-center text-sm text-green-400">
                        <Check className="h-4 w-4 mr-2" />
                        Completed on {new Date(progress[item.id].completed_at!).toLocaleDateString()}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </motion.div>
          )
        })}
      </div>
      
      {filteredItems.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">No items found in this category</div>
        </div>
      )}
    </div>
  )
}