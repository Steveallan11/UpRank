import React, { useState, useEffect } from 'react'
import { useParams, Navigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Clock, Calendar, ArrowLeft, Share, Eye, Tag } from 'lucide-react'
import { supabase, type BlogPost as BlogPostType } from '../lib/supabase'
import { formatDate } from '../lib/utils'
import { toast } from 'sonner'

export default function BlogPost() {
  const { slug } = useParams()
  const [post, setPost] = useState<BlogPostType | null>(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    if (slug) {
      loadPost(slug)
    }
  }, [slug])

  const loadPost = async (postSlug: string) => {
    try {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('slug', postSlug)
        .eq('published', true)
        .maybeSingle()

      if (error) {
        console.error('Error loading post:', error)
        setNotFound(true)
      } else if (data) {
        setPost(data)
        // Increment view count
        await supabase
          .from('blog_posts')
          .update({ view_count: data.view_count + 1 })
          .eq('id', data.id)
      } else {
        // Try fallback posts
        const fallbackPost = getFallbackPost(postSlug)
        if (fallbackPost) {
          setPost(fallbackPost)
        } else {
          setNotFound(true)
        }
      }
    } catch (error) {
      console.error('Error loading post:', error)
      setNotFound(true)
    } finally {
      setLoading(false)
    }
  }

  const getFallbackPost = (postSlug: string): BlogPostType | null => {
    const fallbackPosts: { [key: string]: BlogPostType } = {
      'why-your-website-smells-like-old-socks': {
        id: '1',
        title: 'Why Your Website Smells Like Old Socks (And How to Fix It)',
        slug: 'why-your-website-smells-like-old-socks',
        excerpt: 'Your website is giving off some serious bad vibes. Here\'s how to make it smell like roses instead of that gym bag you forgot about.',
        content: `
# Why Your Website Smells Like Old Socks (And How to Fix It)

Let's be honest - your website might be giving off some seriously bad vibes. You know that feeling when you open your gym bag after forgetting about it for three months? That's what visitors experience when they land on a poorly optimized website.

## The Smell Test: Common Website Stinkers

### 1. The "Loading... Loading... Still Loading" Stench

If your website takes longer to load than it takes to make a cup of coffee, you've got a problem. In the time it takes your site to appear, your visitor has already:
- Checked their phone
- Made a sandwich
- Questioned their life choices
- Gone to your competitor instead

**The Fix:** Compress your images, choose better hosting, and stop loading 47 different fonts nobody will notice.

### 2. The "Where Am I and What Do You Want From Me?" Confusion

Visitors should know what your business does within 3 seconds. If they're scratching their heads trying to figure out if you sell insurance or artisanal cheese, you're doing it wrong.

**The Fix:** Write a headline that your nan would understand. If she can't figure out what you do, neither can Google.

### 3. The "This Looks Like It Was Made in 2003" Vibe

Websites age like milk, not wine. If your site looks like it survived Y2K, it's time for a refresh.

**The Fix:** Modern, clean design doesn't have to cost a fortune. Sometimes less is more (shocking, we know).

## The Fresh Website Checklist

- [ ] **Page Speed:** Under 3 seconds loading time
- [ ] **Clear Purpose:** Visitors know what you do immediately
- [ ] **Mobile Friendly:** Doesn't look like a disaster on phones
- [ ] **Contact Info:** People can actually reach you
- [ ] **Recent Content:** Shows you're still alive and kicking

## The Bottom Line

A fresh, fast, clear website is like a good first impression - you only get one chance to make it count. Don't let your website be the digital equivalent of that gym bag.

*Ready to give your website a proper makeover? Start with our free scan and we'll tell you exactly what's making visitors run away.*
        `,
        featured_image_url: null,
        author_id: null,
        category: 'SEO Tips',
        tags: ['seo', 'website-health', 'beginner', 'speed'],
        seo_title: 'Fix Your Smelly Website: SEO Tips That Actually Work',
        seo_description: 'Learn why your website might be turning visitors away and how to fix common SEO issues with our funny but effective guide.',
        published: true,
        featured: true,
        view_count: 1247,
        reading_time_minutes: 8,
        published_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    }

    return fallbackPosts[postSlug] || null
  }

  const handleShare = async () => {
    if (navigator.share && post) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt,
          url: window.location.href
        })
      } catch (error) {
        // Fallback to clipboard
        copyToClipboard()
      }
    } else {
      copyToClipboard()
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href)
    toast.success('Link copied to clipboard!')
  }

  if (loading) {
    return (
      <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-700 rounded mb-4" />
            <div className="h-12 bg-gray-700 rounded mb-6" />
            <div className="h-6 bg-gray-700 rounded mb-8" />
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className="h-4 bg-gray-700 rounded" />
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (notFound || !post) {
    return <Navigate to="/blog" replace />
  }

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            to="/blog"
            className="inline-flex items-center text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            <span>Back to Blog</span>
          </Link>
        </motion.div>

        {/* Article Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center mb-4">
            <span className="bg-cyan-500/20 text-cyan-400 text-sm px-3 py-1 rounded-full">
              {post.category}
            </span>
            {post.featured && (
              <span className="achievement-badge ml-2">
                Featured
              </span>
            )}
          </div>
          
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
            {post.title}
          </h1>
          
          {post.excerpt && (
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              {post.excerpt}
            </p>
          )}
          
          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400">
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-1" />
              <span>{post.reading_time_minutes} min read</span>
            </div>
            
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-1" />
              <span>{formatDate(post.published_at || post.created_at)}</span>
            </div>
            
            <div className="flex items-center">
              <Eye className="h-4 w-4 mr-1" />
              <span>{post.view_count} views</span>
            </div>
            
            <button
              onClick={handleShare}
              className="flex items-center text-gray-400 hover:text-cyan-400 transition-colors"
            >
              <Share className="h-4 w-4 mr-1" />
              <span>Share</span>
            </button>
          </div>
        </motion.header>

        {/* Article Content */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-8 rounded-xl mb-12"
        >
          <div 
            className="prose prose-invert prose-lg prose-cyan max-w-none"
            dangerouslySetInnerHTML={{ 
              __html: post.content.replace(/\n/g, '<br />').replace(/#{1,6} /g, (match) => {
                const level = match.length - 1
                return `<h${level} class="text-white font-bold mb-4 mt-8">`
              }).replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>')
            }}
          />
        </motion.article>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-12"
          >
            <div className="flex items-center flex-wrap gap-2">
              <Tag className="h-4 w-4 text-gray-400 mr-2" />
              {post.tags.map(tag => (
                <span 
                  key={tag} 
                  className="bg-gray-800/50 text-gray-300 text-sm px-3 py-1 rounded-full border border-gray-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        )}

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-8 rounded-xl text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-4">
            Ready to Fix Your Website?
          </h3>
          <p className="text-gray-300 mb-6">
            Don't let your website continue embarrassing you. Get a free health check 
            and see what needs fixing.
          </p>
          <Link
            to="/#scan-widget"
            className="glow-button inline-flex items-center space-x-2"
          >
            <span>Scan My Website Free</span>
          </Link>
        </motion.div>
      </div>
    </div>
  )
}