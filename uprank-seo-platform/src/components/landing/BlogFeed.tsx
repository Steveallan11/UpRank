import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Clock, ArrowRight, BookOpen } from 'lucide-react'
import { Link } from 'react-router-dom'
import { supabase, type BlogPost as BlogPostType } from '../../lib/supabase'
import { formatDate } from '../../lib/utils'

export default function BlogFeed() {
  const [posts, setPosts] = useState<BlogPostType[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadPosts()
  }, [])

  const loadPosts = async () => {
    try {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('published', true)
        .order('published_at', { ascending: false })
        .limit(3)

      if (error) {
        console.error('Error loading posts:', error)
        // Use fallback posts if database fails
        setPosts(fallbackPosts)
      } else {
        setPosts(data || fallbackPosts)
      }
    } catch (error) {
      console.error('Error loading posts:', error)
      setPosts(fallbackPosts)
    } finally {
      setLoading(false)
    }
  }

  // Fallback posts with funny SEO content
  const fallbackPosts: BlogPostType[] = [
    {
      id: '1',
      title: 'Why Your Website Smells Like Old Socks (And How to Fix It)',
      slug: 'why-your-website-smells-like-old-socks',
      excerpt: 'Your website is giving off some serious bad vibes. Here\'s how to make it smell like roses instead of that gym bag you forgot about.',
      content: '',
      featured_image_url: '/api/placeholder/400/250',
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
      excerpt: 'Think of meta tags as your website\'s dating profile. If they\'re boring, nobody\'s swiping right. Here\'s how to make Google fall in love.',
      content: '',
      featured_image_url: '/api/placeholder/400/250',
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
      excerpt: 'If your website takes longer to load than it takes to heat up leftover pizza, you\'ve got problems. But don\'t worry, we\'ve got solutions.',
      content: '',
      featured_image_url: '/api/placeholder/400/250',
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
    }
  ]

  if (loading) {
    return (
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="h-12 bg-gray-700 rounded-lg mb-6 animate-pulse" />
            <div className="h-6 bg-gray-700 rounded-lg max-w-2xl mx-auto animate-pulse" />
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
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
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Learn While You Laugh
            <span className="block text-2xl md:text-3xl text-cyan-400 font-normal mt-2">
              Weekly posts that explain SEO like you're 5, with cartoons that actually make sense
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            No boring jargon, no complicated theories - just practical tips 
            that'll actually help your website stop being invisible.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {posts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-card rounded-xl overflow-hidden group hover:bg-white/10 transition-all duration-300"
            >
              {/* Featured Image */}
              <div className="relative overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center">
                  <BookOpen className="h-12 w-12 text-cyan-400/50" />
                </div>
                {post.featured && (
                  <div className="absolute top-4 left-4">
                    <span className="achievement-badge">
                      Featured
                    </span>
                  </div>
                )}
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
                  <div className="flex items-center text-xs text-gray-400">
                    <span>{post.view_count} reads</span>
                  </div>
                  
                  <Link
                    to={`/blog/${post.slug}`}
                    className="flex items-center text-cyan-400 hover:text-cyan-300 text-sm font-medium transition-colors group"
                  >
                    <span>Read More</span>
                    <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        
        {/* View All Blog Posts CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="glass-card p-8 rounded-xl max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Want More SEO Wisdom?
            </h3>
            <p className="text-gray-300 mb-6">
              We've got a whole library of articles that'll turn you from SEO zero to SEO hero. 
              Plus, they're actually fun to read (we promise).
            </p>
            <Link
              to="/blog"
              className="glow-button inline-flex items-center space-x-2"
            >
              <BookOpen className="h-5 w-5" />
              <span>Explore All Articles</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}