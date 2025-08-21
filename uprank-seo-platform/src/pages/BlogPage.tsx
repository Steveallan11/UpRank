import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Search, Clock, ArrowRight, BookOpen, Filter, Calendar } from 'lucide-react'
import { Link } from 'react-router-dom'
import { supabase, type BlogPost as BlogPostType } from '../lib/supabase'
import { formatDate } from '../lib/utils'

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPostType[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [filteredPosts, setFilteredPosts] = useState<BlogPostType[]>([])

  const categories = ['all', 'SEO Tips', 'Website Speed', 'Content Marketing', 'Technical SEO']

  useEffect(() => {
    loadPosts()
  }, [])

  useEffect(() => {
    filterPosts()
  }, [posts, searchTerm, selectedCategory])

  const loadPosts = async () => {
    try {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('published', true)
        .order('published_at', { ascending: false })

      if (error) {
        console.error('Error loading posts:', error)
        setPosts(fallbackPosts)
      } else {
        setPosts(data && data.length > 0 ? data : fallbackPosts)
      }
    } catch (error) {
      console.error('Error loading posts:', error)
      setPosts(fallbackPosts)
    } finally {
      setLoading(false)
    }
  }

  const filterPosts = () => {
    let filtered = posts

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(post => post.category === selectedCategory)
    }

    if (searchTerm) {
      filtered = filtered.filter(post => 
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.excerpt?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    }

    setFilteredPosts(filtered)
  }

  // Fallback posts with funny SEO content
  const fallbackPosts: BlogPostType[] = [
    {
      id: '1',
      title: 'Why Your Website Smells Like Old Socks (And How to Fix It)',
      slug: 'why-your-website-smells-like-old-socks',
      excerpt: 'Your website is giving off some serious bad vibes. Here\'s how to make it smell like roses instead of that gym bag you forgot about for three months.',
      content: 'Full article content here...',
      featured_image_url: null,
      author_id: null,
      category: 'SEO Tips',
      tags: ['seo', 'website-health', 'beginner'],
      seo_title: 'Fix Your Smelly Website: SEO Tips That Actually Work',
      seo_description: 'Learn why your website might be turning visitors away and how to fix common SEO issues with our funny but effective guide.',
      published: true,
      featured: true,
      view_count: 1247,
      reading_time_minutes: 8,
      published_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    },
    {
      id: '2',
      title: 'Meta Tags: The Love Letters You\'re Writing to Robots',
      slug: 'meta-tags-love-letters-to-robots',
      excerpt: 'Think of meta tags as your website\'s dating profile. If they\'re boring, nobody\'s swiping right. Here\'s how to make Google fall head over heels.',
      content: 'Full article content here...',
      featured_image_url: null,
      author_id: null,
      category: 'SEO Tips',
      tags: ['meta-tags', 'seo', 'beginners'],
      seo_title: 'Meta Tags Explained: Write Love Letters Google Actually Reads',
      seo_description: 'Master meta tags with our hilarious guide. Learn how to write descriptions that make both users and search engines swoon.',
      published: true,
      featured: false,
      view_count: 892,
      reading_time_minutes: 6,
      published_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    },
    {
      id: '3',
      title: 'Your Site Loads Slower Than a Microwave Pizza - Here\'s the Fix',
      slug: 'site-loads-slower-than-microwave-pizza',
      excerpt: 'If your website takes longer to load than it takes to heat up leftover pizza, you\'ve got problems. But don\'t worry, we\'ve got solutions that are faster than delivery.',
      content: 'Full article content here...',
      featured_image_url: null,
      author_id: null,
      category: 'Website Speed',
      tags: ['page-speed', 'performance', 'seo'],
      seo_title: 'Fix Slow Website Loading Times: Speed Optimization Guide',
      seo_description: 'Is your website slower than a snail? Learn how to speed up your site with our easy-to-follow performance optimization tips.',
      published: true,
      featured: false,
      view_count: 1156,
      reading_time_minutes: 10,
      published_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    },
    {
      id: '4',
      title: 'Keywords: Stop Stuffing Them Like a Thanksgiving Turkey',
      slug: 'stop-keyword-stuffing-thanksgiving-turkey',
      excerpt: 'Keyword stuffing is like overeating at Christmas dinner - it seemed like a good idea at the time, but now everything hurts and nothing fits properly.',
      content: 'Full article content here...',
      featured_image_url: null,
      author_id: null,
      category: 'SEO Tips',
      tags: ['keywords', 'seo', 'content'],
      seo_title: 'Stop Keyword Stuffing: Natural SEO Content Writing Tips',
      seo_description: 'Learn why keyword stuffing hurts your SEO and discover how to use keywords naturally for better search rankings.',
      published: true,
      featured: false,
      view_count: 743,
      reading_time_minutes: 7,
      published_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    },
    {
      id: '5',
      title: 'Mobile Optimization: Your Site on a Phone Shouldn\'t Look Like a Disaster Movie',
      slug: 'mobile-optimization-disaster-movie',
      excerpt: 'If your website looks like it survived an explosion when viewed on mobile, it\'s time for some emergency reconstruction. Here\'s your rescue plan.',
      content: 'Full article content here...',
      featured_image_url: null,
      author_id: null,
      category: 'Technical SEO',
      tags: ['mobile', 'responsive', 'seo'],
      seo_title: 'Mobile Website Optimization: Fix Your Mobile Disaster',
      seo_description: 'Is your website a mobile disaster? Learn how to create a mobile-friendly site that doesn\'t look like it survived an earthquake.',
      published: true,
      featured: false,
      view_count: 985,
      reading_time_minutes: 9,
      published_at: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    },
    {
      id: '6',
      title: 'Content is King, But Bad Content is a Tyrant',
      slug: 'content-is-king-bad-content-tyrant',
      excerpt: 'Just because content is king doesn\'t mean you should crown any old garbage. Learn how to create content that rules with wisdom, not terror.',
      content: 'Full article content here...',
      featured_image_url: null,
      author_id: null,
      category: 'Content Marketing',
      tags: ['content', 'writing', 'seo'],
      seo_title: 'Content Marketing: Create Content That Rules, Not Ruins',
      seo_description: 'Learn how to create compelling content that engages users and ranks well in search engines. No more tyrannical content!',
      published: true,
      featured: false,
      view_count: 1289,
      reading_time_minutes: 12,
      published_at: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
  ]

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            SEO Tips That Don't Suck
            <span className="block text-2xl md:text-3xl text-cyan-400 font-normal mt-2">
              Learn while you laugh - seriously effective advice without the boring bits
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            No jargon, no fluff, no corporate speak - just practical tips that'll actually 
            help your website stop being invisible to Google.
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search for SEO wisdom..."
                className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-gray-800/50 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Topics' : category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>

        {/* Featured Post */}
        {!loading && filteredPosts.length > 0 && filteredPosts[0].featured && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-12"
          >
            <div className="glass-card rounded-xl overflow-hidden">
              <div className="grid md:grid-cols-2 gap-8 p-8">
                <div className="flex items-center justify-center">
                  <div className="w-full h-64 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-lg flex items-center justify-center">
                    <BookOpen className="h-16 w-16 text-cyan-400/50" />
                  </div>
                </div>
                
                <div className="flex flex-col justify-center">
                  <div className="achievement-badge w-fit mb-4">
                    Featured Article
                  </div>
                  
                  <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                    {filteredPosts[0].title}
                  </h2>
                  
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    {filteredPosts[0].excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center text-sm text-gray-400 space-x-4">
                      <span className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {filteredPosts[0].reading_time_minutes} min read
                      </span>
                      <span className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {formatDate(filteredPosts[0].published_at || filteredPosts[0].created_at)}
                      </span>
                    </div>
                    
                    <div className="text-sm text-gray-400">
                      {filteredPosts[0].view_count} reads
                    </div>
                  </div>
                  
                  <Link
                    to={`/blog/${filteredPosts[0].slug}`}
                    className="glow-button w-fit flex items-center space-x-2"
                  >
                    <span>Read This Masterpiece</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Blog Grid */}
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="glass-card rounded-xl overflow-hidden animate-pulse">
                <div className="h-48 bg-gray-700" />
                <div className="p-6">
                  <div className="h-4 bg-gray-700 rounded mb-2" />
                  <div className="h-6 bg-gray-700 rounded mb-4" />
                  <div className="h-16 bg-gray-700 rounded mb-4" />
                  <div className="h-4 bg-gray-700 rounded w-1/3" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.filter(post => !post.featured).map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="glass-card rounded-xl overflow-hidden group hover:bg-white/10 transition-all duration-300"
              >
                {/* Featured Image */}
                <div className="relative overflow-hidden">
                  <div className="h-48 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <BookOpen className="h-12 w-12 text-cyan-400/50" />
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="bg-black/50 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-400 mb-3">
                    <Clock className="h-4 w-4 mr-1" />
                    <span>{post.reading_time_minutes} min read</span>
                    <span className="mx-2">•</span>
                    <span>{formatDate(post.published_at || post.created_at)}</span>
                  </div>
                  
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-300 text-sm leading-relaxed mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {post.tags.slice(0, 2).map(tag => (
                        <span key={tag} className="text-xs bg-cyan-500/20 text-cyan-400 px-2 py-1 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <Link
                      to={`/blog/${post.slug}`}
                      className="flex items-center text-cyan-400 hover:text-cyan-300 text-sm font-medium transition-colors group"
                    >
                      <span>Read</span>
                      <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {filteredPosts.length === 0 && !loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">No Articles Found</h3>
            <p className="text-gray-400 mb-6">
              Looks like we haven't written about that yet. Time to get our thinking caps on!
            </p>
            <button
              onClick={() => {
                setSearchTerm('')
                setSelectedCategory('all')
              }}
              className="text-cyan-400 hover:text-cyan-300 underline"
            >
              Clear filters
            </button>
          </motion.div>
        )}
      </div>
    </div>
  )
}