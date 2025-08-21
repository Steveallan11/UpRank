import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// User profile types
export interface UserProfile {
  id: string
  email: string
  full_name?: string
  avatar_url?: string
  subscription_tier: 'free' | 'one_time' | 'pro'
  subscription_status: 'active' | 'cancelled' | 'expired'
  total_scans_used: number
  achievements: string[]
  gamification_points: number
  streak_days: number
  level_name: string
  created_at: string
  updated_at: string
}

// Website scan types
export interface WebsiteScan {
  id: string
  user_id?: string
  website_url: string
  scan_type: 'free' | 'paid' | 'pro'
  health_score: number
  scan_results: any
  funny_summary: string
  top_issues: any[]
  competitor_data: any
  quick_wins: any[]
  detailed_analysis?: any
  step_by_step_guides?: any[]
  pdf_url?: string
  scan_status: 'pending' | 'processing' | 'completed' | 'failed'
  email_captured?: string
  created_at: string
  updated_at: string
}

// Blog post types
export interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt?: string
  content: string
  featured_image_url?: string
  author_id?: string
  category: string
  tags: string[]
  seo_title?: string
  seo_description?: string
  published: boolean
  featured: boolean
  view_count: number
  reading_time_minutes: number
  published_at?: string
  created_at: string
  updated_at: string
}

// Achievement types
export interface UserAchievement {
  id: string
  user_id: string
  achievement_type: string
  achievement_name: string
  achievement_description?: string
  achievement_icon?: string
  points_awarded: number
  badge_color: string
  unlocked_at: string
  created_at: string
}