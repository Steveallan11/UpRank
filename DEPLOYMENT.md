# Deployment Guide for UpRank SEO Platform

This guide outlines the steps to deploy the UpRank SEO Platform, including both the React frontend and Supabase edge functions.

## Prerequisites
- Node.js 18+ and npm/pnpm
- Supabase account
- OpenAI API key

## Frontend Deployment

### 1. Environment Setup
Create a `.env` file in the `uprank-seo-platform` directory with:

```
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 2. Install Dependencies
```bash
cd uprank-seo-platform
pnpm install
```

### 3. Build for Production
```bash
pnpm build
```

### 4. Deploy to Hosting Platform
The `dist` directory contains the built application that can be deployed to:
- Netlify
- Vercel
- GitHub Pages
- Any static hosting service

## Supabase Setup

### 1. Create Supabase Project
- Sign up for Supabase
- Create a new project
- Note your project URL and API keys

### 2. Database Setup
Run the following SQL to create the necessary tables:

```sql
-- Create website_scans table
CREATE TABLE public.website_scans (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id),
    website_url TEXT NOT NULL,
    scan_type TEXT NOT NULL,
    health_score INTEGER,
    business_info JSONB,
    scan_results JSONB,
    funny_summary TEXT,
    personalized_insight TEXT,
    top_issues JSONB,
    competitor_data JSONB,
    quick_wins JSONB,
    industry_tips JSONB[],
    detailed_analysis JSONB,
    step_by_step_guides JSONB,
    scan_status TEXT DEFAULT 'processing',
    email_captured TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create user_achievements table
CREATE TABLE public.user_achievements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id),
    achievement_name TEXT NOT NULL,
    achievement_description TEXT,
    points_awarded INTEGER DEFAULT 0,
    unlocked_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create Row Level Security policies
ALTER TABLE public.website_scans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_achievements ENABLE ROW LEVEL SECURITY;

-- Allow users to read their own scans
CREATE POLICY "Users can read their own scans"
    ON public.website_scans
    FOR SELECT
    USING (auth.uid() = user_id);
    
-- Allow users to read their own achievements
CREATE POLICY "Users can read their own achievements"
    ON public.user_achievements
    FOR SELECT
    USING (auth.uid() = user_id);
    
-- Allow service role to read/write all data
CREATE POLICY "Service role can do everything"
    ON public.website_scans
    FOR ALL
    USING (auth.jwt() ->> 'role' = 'service_role');
    
CREATE POLICY "Service role can do everything with achievements"
    ON public.user_achievements
    FOR ALL
    USING (auth.jwt() ->> 'role' = 'service_role');
```

### 3. Edge Function Deployment

Deploy the website-analyzer edge function:

```bash
cd supabase/functions
supabase functions deploy website-analyzer --project-ref your-project-ref
```

Set the required secrets:

```bash
supabase secrets set OPENAI_API_KEY=your-openai-api-key --project-ref your-project-ref
```

## Authentication Setup

1. Enable Email Authentication in Supabase Auth settings
2. Configure email templates for user verification
3. Set up OAuth providers if needed (Google, GitHub, etc.)

## Testing the Deployment

1. Navigate to your deployed frontend URL
2. Try scanning a website without logging in
3. Create an account and test the scan history functionality
4. Verify email delivery of reports
5. Test the demo mode for full report access

## Troubleshooting

### Common Issues

1. **Edge Function Errors**
   - Check Supabase logs for detailed error messages
   - Verify that all environment variables are set correctly

2. **Email Delivery Problems**
   - Ensure email templates are correctly configured
   - Check spam folders for test emails

3. **API Limits**
   - Monitor OpenAI API usage for rate limiting issues
   - Implement appropriate error handling for API failures

4. **Database Connection Issues**
   - Verify Supabase URL and API keys
   - Check network connectivity from frontend to Supabase

## Monitoring

Monitor your deployment using:
- Supabase dashboard for database and function metrics
- Frontend hosting platform analytics
- OpenAI API usage dashboard
