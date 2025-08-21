// Enhanced Comprehensive SEO Analysis Pipeline for UpRank Platform v2.0

Deno.serve(async (req) => {
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS, PUT, DELETE, PATCH',
    'Access-Control-Max-Age': '86400',
    'Access-Control-Allow-Credentials': 'false'
  };

  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const { websiteUrl, scanType = 'free', userEmail = null } = await req.json();

    console.log('Enhanced SEO analysis request:', { websiteUrl, scanType, userEmail });

    if (!websiteUrl || !websiteUrl.trim()) {
      throw new Error('Website URL is required');
    }

    // Get environment variables
    const openaiApiKey = Deno.env.get('OPENAI_API_KEY');
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    const supabaseUrl = Deno.env.get('SUPABASE_URL');

    if (!openaiApiKey) {
      throw new Error('OpenAI API key not configured');
    }

    if (!serviceRoleKey || !supabaseUrl) {
      throw new Error('Supabase configuration missing');
    }

    // ============= PHASE 1: URL NORMALIZATION & SITE DISCOVERY =============
    console.log('Phase 1: URL normalization and site discovery');
    
    // Clean and validate URL
    let cleanUrl = websiteUrl.trim();
    if (!cleanUrl.startsWith('http://') && !cleanUrl.startsWith('https://')) {
      cleanUrl = 'https://' + cleanUrl;
    }

    // Parse URL and normalize
    const urlObj = new URL(cleanUrl);
    const domain = urlObj.hostname;
    const apexDomain = domain.replace(/^www\./, '');
    const wwwDomain = domain.startsWith('www.') ? domain : `www.${domain}`;
    
    // Enhanced site profile initialization
    let siteProfile = {
      originalUrl: cleanUrl,
      normalizedUrl: '',
      canonicalRoot: '',
      apexDomain,
      wwwDomain,
      isLive: false,
      hasSSL: false,
      hasRobotsTxt: false,
      hasSitemap: false,
      platform: 'unknown',
      businessContext: {
        name: '',
        industry: '',
        location: '',
        services: [],
        contactInfo: {},
        targetAudience: '',
        businessNiche: ''
      },
      redirectChain: [],
      responseTime: 0
    };

    // Test both www and apex versions to find canonical
    const testUrls = [cleanUrl, `https://${apexDomain}`, `https://${wwwDomain}`];
    let bestResponse = null;
    let bestUrl = cleanUrl;
    
    for (const testUrl of testUrls) {
      try {
        const startTime = Date.now();
        const response = await fetch(testUrl, {
          method: 'HEAD',
          headers: {
            'User-Agent': 'UpRank SEO Bot/2.0 (Enhanced Analysis)'
          },
          signal: AbortSignal.timeout(10000),
          redirect: 'follow'
        });
        
        const responseTime = Date.now() - startTime;
        
        if (response.ok) {
          bestResponse = response;
          bestUrl = testUrl;
          siteProfile.responseTime = responseTime;
          siteProfile.isLive = true;
          siteProfile.hasSSL = testUrl.startsWith('https://');
          break;
        }
      } catch (error) {
        console.log(`Failed to reach ${testUrl}:`, error.message);
      }
    }

    if (!bestResponse) {
      throw new Error('Website is not accessible or does not respond');
    }

    siteProfile.normalizedUrl = bestUrl;
    siteProfile.canonicalRoot = new URL(bestUrl).origin;

    // ============= PHASE 2: ENHANCED SITE CRAWLING & EVIDENCE COLLECTION =============
    console.log('Phase 2: Enhanced site crawling and evidence collection');
    
    // Fetch full homepage content
    let homepageContent = '';
    let crawlData = [];
    
    try {
      const homepageResponse = await fetch(bestUrl, {
        headers: {
          'User-Agent': 'UpRank SEO Bot/2.0 (Enhanced Analysis)'
        },
        signal: AbortSignal.timeout(15000)
      });
      
      if (homepageResponse.ok) {
        homepageContent = await homepageResponse.text();
        
        // Extract enhanced page data with social media analysis
        const pageData = extractEnhancedPageData(bestUrl, homepageContent);
        crawlData.push(pageData);
        
        // Update business context with AI analysis
        siteProfile.businessContext = await extractEnhancedBusinessContext(homepageContent, domain, openaiApiKey);
        siteProfile.platform = detectPlatform(homepageContent);
      }
    } catch (error) {
      console.error('Error fetching homepage:', error.message);
      throw new Error('Could not access website for analysis');
    }

    // Check for robots.txt
    try {
      const robotsResponse = await fetch(`${siteProfile.canonicalRoot}/robots.txt`, {
        signal: AbortSignal.timeout(5000)
      });
      siteProfile.hasRobotsTxt = robotsResponse.ok;
    } catch (error) {
      siteProfile.hasRobotsTxt = false;
    }

    // Check for sitemap
    const sitemapUrls = [
      `${siteProfile.canonicalRoot}/sitemap.xml`,
      `${siteProfile.canonicalRoot}/sitemap_index.xml`,
      `${siteProfile.canonicalRoot}/wp-sitemap.xml`
    ];
    
    let sitemapContent = '';
    for (const sitemapUrl of sitemapUrls) {
      try {
        const sitemapResponse = await fetch(sitemapUrl, {
          signal: AbortSignal.timeout(5000)
        });
        if (sitemapResponse.ok) {
          siteProfile.hasSitemap = true;
          sitemapContent = await sitemapResponse.text();
          break;
        }
      } catch (error) {
        // Continue to next sitemap URL
      }
    }

    // Extract additional URLs for comprehensive crawling
    const additionalUrls = extractUrlsFromContent(homepageContent, siteProfile.canonicalRoot)
      .concat(extractUrlsFromSitemap(sitemapContent, siteProfile.canonicalRoot))
      .slice(0, 25); // Increased for better analysis

    // Enhanced crawling with rate limiting
    for (let i = 0; i < additionalUrls.length; i++) {
      try {
        if (i > 0) {
          await new Promise(resolve => setTimeout(resolve, 400)); // Optimized rate limiting
        }
        
        const pageResponse = await fetch(additionalUrls[i], {
          headers: {
            'User-Agent': 'UpRank SEO Bot/2.0 (Enhanced Analysis)'
          },
          signal: AbortSignal.timeout(10000)
        });
        
        if (pageResponse.ok) {
          const pageContent = await pageResponse.text();
          const pageData = extractEnhancedPageData(additionalUrls[i], pageContent);
          crawlData.push(pageData);
        }
      } catch (error) {
        console.log(`Failed to crawl ${additionalUrls[i]}:`, error.message);
      }
    }

    // ============= PHASE 3: ENHANCED COMPETITOR DISCOVERY =============
    console.log('Phase 3: Enhanced competitor discovery');
    
    const competitors = await discoverEnhancedCompetitors(
      siteProfile.businessContext.industry || 'business',
      siteProfile.businessContext.location || '',
      siteProfile.businessContext.businessNiche || '',
      openaiApiKey
    );

    // ============= PHASE 4: COMPREHENSIVE SOCIAL MEDIA ANALYSIS =============
    console.log('Phase 4: Comprehensive social media analysis');
    
    const socialMediaAnalysis = await generateComprehensiveSocialMediaAnalysis(
      crawlData,
      siteProfile.businessContext,
      competitors,
      openaiApiKey
    );

    // ============= PHASE 5: ENHANCED KEYWORD & GAP ANALYSIS =============
    console.log('Phase 5: Enhanced keyword and gap analysis');
    
    const keywordAnalysis = performEnhancedKeywordAnalysis(crawlData, competitors, siteProfile.businessContext);

    // ============= PHASE 6: LLM INTEGRATION FOR ENHANCED REPORT GENERATION =============
    console.log('Phase 6: Generating enhanced AI-powered SEO report');
    
    const evidencePack = {
      siteProfile,
      crawlData,
      competitors,
      keywordAnalysis,
      socialMediaAnalysis,
      technicalIssues: analyzeEnhancedTechnicalIssues(crawlData, siteProfile),
      timestamp: new Date().toISOString()
    };

    const enhancedSeoReport = await generateEnhancedSEOReport(evidencePack, scanType, openaiApiKey);

    // ============= PHASE 7: ENHANCED STORAGE AND DELIVERY =============
    console.log('Phase 7: Enhanced storage and delivery');
    
    // Get user ID if authenticated
    let userId = null;
    const authHeader = req.headers.get('authorization');
    if (authHeader) {
      try {
        const token = authHeader.replace('Bearer ', '');
        const userResponse = await fetch(`${supabaseUrl}/auth/v1/user`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'apikey': serviceRoleKey
          }
        });
        if (userResponse.ok) {
          const userData = await userResponse.json();
          userId = userData.id;
          console.log('User identified:', userId);
        }
      } catch (error) {
        console.log('Could not get user from token:', error.message);
      }
    }

    // Enhanced scan logging for progress tracking
    const scanData = {
      user_id: userId,
      website_url: siteProfile.normalizedUrl,
      scan_type: scanType,
      health_score: enhancedSeoReport.healthScore,
      social_media_score: socialMediaAnalysis.overallScore,
      business_info: siteProfile.businessContext,
      scan_results: {
        siteProfile,
        crawlData: crawlData.slice(0, 15), // Store more data for better tracking
        competitors,
        keywordAnalysis,
        socialMediaAnalysis,
        technicalIssues: evidencePack.technicalIssues
      },
      funny_summary: enhancedSeoReport.funnySummary,
      personalized_insight: enhancedSeoReport.personalizedInsight || '',
      top_issues: enhancedSeoReport.topIssues,
      competitor_data: enhancedSeoReport.competitorSnapshot,
      quick_wins: enhancedSeoReport.quickWins,
      industry_tips: enhancedSeoReport.industrySpecificTips || [],
      detailed_analysis: (scanType === 'paid' || scanType === 'demo') ? enhancedSeoReport.detailedAnalysis : null,
      step_by_step_guides: (scanType === 'paid' || scanType === 'demo') ? enhancedSeoReport.stepByStepGuides : null,
      social_media_report: socialMediaAnalysis,
      scan_status: 'completed',
      email_captured: userEmail,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    console.log('Saving enhanced scan results to database...');

    try {
      const insertResponse = await fetch(`${supabaseUrl}/rest/v1/website_scans`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${serviceRoleKey}`,
          'apikey': serviceRoleKey,
          'Content-Type': 'application/json',
          'Prefer': 'return=representation'
        },
        body: JSON.stringify(scanData)
      });

      if (!insertResponse.ok) {
        const errorText = await insertResponse.text();
        console.error('Failed to save scan results:', errorText);
        // Continue anyway - don't fail the analysis
      } else {
        console.log('Enhanced scan results saved successfully');
      }
    } catch (error) {
      console.error('Database save error:', error.message);
    }

    // Trigger enhanced email automation if email provided
    if (userEmail) {
      try {
        await fetch(`${supabaseUrl}/functions/v1/email-automation`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${serviceRoleKey}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            emailAddress: userEmail,
            sequenceType: 'free_scan_followup',
            userData: { 
              website: siteProfile.normalizedUrl,
              businessName: siteProfile.businessContext.name,
              industry: siteProfile.businessContext.industry
            },
            triggerData: {
              reportData: {
                overallScore: enhancedSeoReport.healthScore,
                socialScore: socialMediaAnalysis.overallScore,
                quickWins: enhancedSeoReport.quickWins,
                businessName: siteProfile.businessContext.name,
                website: siteProfile.normalizedUrl
              }
            }
          })
        });
        console.log('Enhanced email automation triggered for:', userEmail);
      } catch (error) {
        console.error('Email automation failed:', error.message);
      }
    }

    // Enhanced result structure
    const result = {
      data: {
        websiteUrl: siteProfile.normalizedUrl,
        businessName: siteProfile.businessContext.name,
        industry: siteProfile.businessContext.industry,
        location: siteProfile.businessContext.location,
        targetAudience: siteProfile.businessContext.targetAudience,
        businessNiche: siteProfile.businessContext.businessNiche,
        platform: siteProfile.platform,
        healthScore: enhancedSeoReport.healthScore,
        funnySummary: enhancedSeoReport.funnySummary,
        personalizedInsight: enhancedSeoReport.personalizedInsight || '',
        topIssues: enhancedSeoReport.topIssues,
        quickWins: enhancedSeoReport.quickWins,
        competitorSnapshot: enhancedSeoReport.competitorSnapshot,
        industrySpecificTips: enhancedSeoReport.industrySpecificTips || [],
        technicalMetrics: {
          responseTime: siteProfile.responseTime,
          hasSSL: siteProfile.hasSSL,
          hasRobotsTxt: siteProfile.hasRobotsTxt,
          hasSitemap: siteProfile.hasSitemap,
          pagesCrawled: crawlData.length,
          platform: siteProfile.platform
        },
        // Enhanced social media report structure
        socialMediaReport: {
          score: socialMediaAnalysis.overallScore,
          analysis: socialMediaAnalysis.detailedAnalysis,
          fixes: socialMediaAnalysis.actionableRecommendations,
          examples: socialMediaAnalysis.specificExamples
        },
        // Legacy social media properties for backward compatibility
        socialMediaScore: socialMediaAnalysis.overallScore,
        socialMediaIssues: socialMediaAnalysis.criticalIssues || [],
        socialMediaPlatforms: Object.keys(socialMediaAnalysis.platformsAnalysis || {}),
        socialMediaAnalysis: {
          platforms: socialMediaAnalysis.platformsAnalysis || {},
          hasOpenGraph: socialMediaAnalysis.openGraphStatus?.complete || false,
          hasTwitterCards: socialMediaAnalysis.twitterCardStatus?.complete || false,
          opportunities: socialMediaAnalysis.growthOpportunities || []
        },
        // Enhanced premium content (demo mode support)
        detailedAnalysis: (scanType === 'paid' || scanType === 'demo') ? enhancedSeoReport.detailedAnalysis : null,
        stepByStepGuides: (scanType === 'paid' || scanType === 'demo') ? enhancedSeoReport.stepByStepGuides : null,
        scanType,
        timestamp: new Date().toISOString()
      }
    };

    console.log('Enhanced SEO analysis completed successfully');

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Enhanced SEO analysis error:', error);

    const errorResponse = {
      error: {
        code: 'ENHANCED_ANALYSIS_FAILED',
        message: error.message,
        timestamp: new Date().toISOString()
      }
    };

    return new Response(JSON.stringify(errorResponse), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});

// ============= ENHANCED HELPER FUNCTIONS =============

// Extract enhanced page data with comprehensive social media analysis
function extractEnhancedPageData(url, html) {
  const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : '';
  
  const h1Match = html.match(/<h1[^>]*>([^<]+)<\/h1>/i);
  const h1 = h1Match ? h1Match[1].replace(/<[^>]*>/g, '').trim() : '';
  
  const descMatch = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']+)["']/i);
  const metaDescription = descMatch ? descMatch[1].trim() : '';
  
  const keywordsMatch = html.match(/<meta[^>]*name=["']keywords["'][^>]*content=["']([^"']+)["']/i);
  const metaKeywords = keywordsMatch ? keywordsMatch[1].trim() : '';
  
  // Extract all headings
  const headings = {};
  for (let i = 1; i <= 6; i++) {
    const headingMatches = html.match(new RegExp(`<h${i}[^>]*>([^<]+)<\/h${i}>`, 'gi'));
    headings[`h${i}`] = headingMatches ? headingMatches.map(h => h.replace(/<[^>]*>/g, '').trim()) : [];
  }
  
  // Count words and images
  const textContent = html.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
                         .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
                         .replace(/<[^>]*>/g, ' ')
                         .replace(/\s+/g, ' ')
                         .trim();
  const wordCount = textContent.split(' ').filter(word => word.length > 0).length;
  
  const imageMatches = html.match(/<img[^>]*>/gi) || [];
  const imageCount = imageMatches.length;
  
  // Check for alt tags
  const imagesWithAlt = imageMatches.filter(img => /alt=["'][^"']*["']/.test(img)).length;
  const altTagPercentage = imageCount > 0 ? Math.round((imagesWithAlt / imageCount) * 100) : 0;
  
  // Enhanced social media analysis
  const socialMediaData = analyzeEnhancedSocialMediaPresence(html, url);
  
  return {
    url,
    title,
    h1,
    metaDescription,
    metaKeywords,
    headings,
    wordCount,
    imageCount,
    altTagPercentage,
    hasSchema: html.includes('application/ld+json'),
    hasCanonical: html.includes('<link rel="canonical"'),
    loadTime: 0, // Would implement actual timing
    status: 200,
    socialMedia: socialMediaData
  };
}

// Enhanced social media presence analysis
function analyzeEnhancedSocialMediaPresence(html, url) {
  const domain = new URL(url).hostname.replace('www.', '');
  
  // Comprehensive social media platform detection
  const socialPlatforms = {
    facebook: ['facebook.com', 'fb.com', 'fb.me'],
    twitter: ['twitter.com', 'x.com', 't.co'],
    instagram: ['instagram.com', 'instagr.am'],
    linkedin: ['linkedin.com', 'lnkd.in'],
    youtube: ['youtube.com', 'youtu.be'],
    tiktok: ['tiktok.com', 'vm.tiktok.com'],
    pinterest: ['pinterest.com', 'pin.it'],
    snapchat: ['snapchat.com'],
    discord: ['discord.com', 'discord.gg'],
    telegram: ['telegram.me', 't.me'],
    whatsapp: ['whatsapp.com', 'wa.me'],
    reddit: ['reddit.com']
  };
  
  const foundSocialLinks = {};
  const platformDetails = {};
  let socialLinkCount = 0;
  
  for (const [platform, domains] of Object.entries(socialPlatforms)) {
    for (const platformDomain of domains) {
      const regex = new RegExp(`https?:\/\/[^\s]*${platformDomain.replace('.', '\\.')}[^\s]*`, 'gi');
      const matches = html.match(regex);
      if (matches && matches.length > 0) {
        foundSocialLinks[platform] = true;
        platformDetails[platform] = {
          urls: matches.slice(0, 3), // Store up to 3 URLs per platform
          count: matches.length
        };
        socialLinkCount++;
        break;
      }
    }
  }
  
  // Enhanced Open Graph tags analysis
  const ogTags = {
    'og:title': html.match(/property=["']og:title["'][^>]*content=["']([^"']*)["']/i),
    'og:description': html.match(/property=["']og:description["'][^>]*content=["']([^"']*)["']/i),
    'og:image': html.match(/property=["']og:image["'][^>]*content=["']([^"']*)["']/i),
    'og:url': html.match(/property=["']og:url["'][^>]*content=["']([^"']*)["']/i),
    'og:type': html.match(/property=["']og:type["'][^>]*content=["']([^"']*)["']/i),
    'og:site_name': html.match(/property=["']og:site_name["'][^>]*content=["']([^"']*)["']/i)
  };
  
  const ogTagsCount = Object.values(ogTags).filter(tag => tag !== null).length;
  const hasCompleteOG = ogTagsCount >= 4;
  
  // Enhanced Twitter Card tags analysis
  const twitterTags = {
    'twitter:card': html.match(/name=["']twitter:card["'][^>]*content=["']([^"']*)["']/i),
    'twitter:site': html.match(/name=["']twitter:site["'][^>]*content=["']([^"']*)["']/i),
    'twitter:creator': html.match(/name=["']twitter:creator["'][^>]*content=["']([^"']*)["']/i),
    'twitter:title': html.match(/name=["']twitter:title["'][^>]*content=["']([^"']*)["']/i),
    'twitter:description': html.match(/name=["']twitter:description["'][^>]*content=["']([^"']*)["']/i),
    'twitter:image': html.match(/name=["']twitter:image["'][^>]*content=["']([^"']*)["']/i)
  };
  
  const twitterTagsCount = Object.values(twitterTags).filter(tag => tag !== null).length;
  const hasCompleteTwitter = twitterTagsCount >= 3;
  
  // Enhanced contact and social signals
  const socialSignals = {
    hasContactInfo: /contact|about|team/i.test(html),
    hasNewsletterSignup: /newsletter|subscribe|email.*signup/i.test(html),
    hasSocialProof: /testimonial|review|customer/i.test(html),
    hasShareButtons: /share|social.*share/i.test(html),
    hasCommunityFeatures: /comment|forum|community|discussion/i.test(html)
  };
  
  // Calculate enhanced social media score (0-100)
  let socialScore = 0;
  
  // Social platform presence (0-35 points)
  const platformScore = Math.min(socialLinkCount * 5, 35);
  socialScore += platformScore;
  
  // Open Graph optimization (0-25 points)
  const ogScore = (ogTagsCount / 6) * 25;
  socialScore += ogScore;
  
  // Twitter Cards optimization (0-20 points)
  const twitterScore = (twitterTagsCount / 6) * 20;
  socialScore += twitterScore;
  
  // Social engagement features (0-20 points)
  const engagementScore = Object.values(socialSignals).filter(Boolean).length * 4;
  socialScore += Math.min(engagementScore, 20);
  
  // Round to nearest integer
  socialScore = Math.round(socialScore);
  
  return {
    score: socialScore,
    platforms: foundSocialLinks,
    platformDetails,
    socialLinkCount,
    openGraph: {
      tags: ogTags,
      count: ogTagsCount,
      complete: hasCompleteOG
    },
    twitterCards: {
      tags: twitterTags,
      count: twitterTagsCount,
      complete: hasCompleteTwitter
    },
    socialSignals,
    issues: generateEnhancedSocialMediaIssues(foundSocialLinks, ogTagsCount, twitterTagsCount, socialSignals),
    opportunities: generateEnhancedSocialMediaOpportunities(foundSocialLinks, socialLinkCount, ogTagsCount, socialSignals)
  };
}

// Generate enhanced social media specific issues
function generateEnhancedSocialMediaIssues(socialLinks, ogCount, twitterCount, signals) {
  const issues = [];
  
  if (Object.keys(socialLinks).length === 0) {
    issues.push({
      issue: 'Complete absence of social media presence',
      explanation: 'Your website has zero social media connections - missing opportunities to build community and drive engagement',
      impact: 'high',
      quickFix: 'Create business profiles on Facebook, Instagram, and LinkedIn, then add social media icons in your header/footer'
    });
  } else if (Object.keys(socialLinks).length < 3) {
    issues.push({
      issue: 'Limited social media presence',
      explanation: `Only ${Object.keys(socialLinks).length} social platform(s) detected - competitors likely have broader reach`,
      impact: 'medium',
      quickFix: 'Expand to 3-4 relevant platforms based on your target audience demographics'
    });
  }
  
  if (ogCount < 4) {
    issues.push({
      issue: 'Incomplete Open Graph optimization',
      explanation: `Only ${ogCount}/6 Open Graph tags implemented - your content will appear unprofessional when shared`,
      impact: 'high',
      quickFix: 'Add all essential Open Graph meta tags: og:title, og:description, og:image, og:url, og:type, og:site_name'
    });
  }
  
  if (twitterCount < 3) {
    issues.push({
      issue: 'Missing Twitter Card optimization',
      explanation: `Only ${twitterCount}/6 Twitter Card tags found - links will look basic on Twitter/X platform`,
      impact: 'medium',
      quickFix: 'Implement Twitter Card tags: twitter:card, twitter:site, twitter:creator, twitter:title, twitter:description, twitter:image'
    });
  }
  
  if (!signals.hasShareButtons) {
    issues.push({
      issue: 'No social sharing functionality',
      explanation: 'Visitors cannot easily share your content, limiting viral potential and organic reach',
      impact: 'medium',
      quickFix: 'Add social sharing buttons to blog posts and key pages using a plugin or custom implementation'
    });
  }
  
  return issues.slice(0, 3); // Return top 3 issues
}

// Generate enhanced social media opportunities
function generateEnhancedSocialMediaOpportunities(socialLinks, linkCount, ogCount, signals) {
  const opportunities = [];
  
  if (linkCount > 0 && linkCount < 5) {
    opportunities.push('Expand to additional social platforms relevant to your industry');
  }
  
  if (ogCount > 2 && ogCount < 6) {
    opportunities.push('Complete your Open Graph implementation for professional social sharing');
  }
  
  if (!signals.hasNewsletterSignup) {
    opportunities.push('Add newsletter signup to convert social media traffic into subscribers');
  }
  
  if (!signals.hasSocialProof) {
    opportunities.push('Display customer testimonials and reviews from social media');
  }
  
  if (!signals.hasCommunityFeatures) {
    opportunities.push('Add community features like comments or user-generated content sections');
  }
  
  return opportunities.slice(0, 4); // Return top 4 opportunities
}

// Enhanced business context extraction with AI
async function extractEnhancedBusinessContext(html, domain, openaiApiKey) {
  const textContent = html.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
                         .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
                         .replace(/<[^>]*>/g, ' ')
                         .replace(/\s+/g, ' ')
                         .trim()
                         .substring(0, 3000); // Limit for AI processing

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openaiApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [{
          role: 'user',
          content: `Analyze this website content and extract business information:\n\nDomain: ${domain}\nContent: ${textContent}\n\nReturn a JSON object with:\n- name: business name\n- industry: primary industry\n- location: location if mentioned\n- targetAudience: who they serve\n- businessNiche: specific niche or specialty\n- services: array of main services`
        }],
        max_tokens: 500,
        temperature: 0.3
      })
    });

    if (response.ok) {
      const aiResult = await response.json();
      try {
        const businessInfo = JSON.parse(aiResult.choices[0].message.content);
        return {
          name: businessInfo.name || domain,
          industry: businessInfo.industry || 'business',
          location: businessInfo.location || '',
          targetAudience: businessInfo.targetAudience || '',
          businessNiche: businessInfo.businessNiche || '',
          services: businessInfo.services || [],
          contactInfo: {}
        };
      } catch (parseError) {
        console.log('AI response parsing failed, using fallback');
      }
    }
  } catch (error) {
    console.log('AI business context extraction failed:', error.message);
  }

  // Fallback to basic extraction
  return {
    name: extractBusinessName(html, domain),
    industry: 'business',
    location: '',
    targetAudience: '',
    businessNiche: '',
    services: [],
    contactInfo: {}
  };
}

// Enhanced competitor discovery with AI
async function discoverEnhancedCompetitors(industry, location, niche, openaiApiKey) {
  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openaiApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [{
          role: 'user',
          content: `Identify 5 top competitors in the ${industry} industry${location ? ` in ${location}` : ''}${niche ? ` specializing in ${niche}` : ''}. Return a JSON array of objects with: name, website, strengths, weaknesses.`
        }],
        max_tokens: 800,
        temperature: 0.5
      })
    });

    if (response.ok) {
      const aiResult = await response.json();
      try {
        return JSON.parse(aiResult.choices[0].message.content);
      } catch (parseError) {
        console.log('AI competitor analysis parsing failed');
      }
    }
  } catch (error) {
    console.log('AI competitor discovery failed:', error.message);
  }

  // Fallback competitors
  return [
    {
      name: 'Industry Leader A',
      website: 'example-competitor-1.com',
      strengths: ['Strong brand recognition', 'Comprehensive service offering'],
      weaknesses: ['Higher pricing', 'Less personalized service']
    },
    {
      name: 'Industry Leader B',
      website: 'example-competitor-2.com',
      strengths: ['Innovative technology', 'Strong online presence'],
      weaknesses: ['Limited geographic coverage', 'Complex user interface']
    }
  ];
}

// Comprehensive social media analysis with AI insights
async function generateComprehensiveSocialMediaAnalysis(crawlData, businessContext, competitors, openaiApiKey) {
  // Aggregate social media data from all crawled pages
  const aggregatedData = {
    platforms: {},
    totalScore: 0,
    issues: [],
    opportunities: [],
    openGraphStatus: { complete: false, count: 0 },
    twitterCardStatus: { complete: false, count: 0 }
  };

  let pageCount = 0;
  crawlData.forEach(page => {
    if (page.socialMedia) {
      pageCount++;
      aggregatedData.totalScore += page.socialMedia.score;
      
      // Merge platform data
      Object.assign(aggregatedData.platforms, page.socialMedia.platforms);
      
      // Collect issues
      aggregatedData.issues.push(...(page.socialMedia.issues || []));
      
      // Collect opportunities
      aggregatedData.opportunities.push(...(page.socialMedia.opportunities || []));
      
      // Update Open Graph status
      if (page.socialMedia.openGraph?.complete) {
        aggregatedData.openGraphStatus.complete = true;
      }
      aggregatedData.openGraphStatus.count = Math.max(
        aggregatedData.openGraphStatus.count, 
        page.socialMedia.openGraph?.count || 0
      );
      
      // Update Twitter Card status
      if (page.socialMedia.twitterCards?.complete) {
        aggregatedData.twitterCardStatus.complete = true;
      }
      aggregatedData.twitterCardStatus.count = Math.max(
        aggregatedData.twitterCardStatus.count, 
        page.socialMedia.twitterCards?.count || 0
      );
    }
  });

  const averageScore = pageCount > 0 ? Math.round(aggregatedData.totalScore / pageCount) : 0;
  
  // Generate AI-powered analysis and recommendations
  let aiAnalysis = {
    detailedAnalysis: `Your social media integration scores ${averageScore}/100. This indicates ${averageScore >= 80 ? 'excellent' : averageScore >= 60 ? 'good' : averageScore >= 40 ? 'moderate' : 'poor'} social media optimization.`,
    actionableRecommendations: [],
    specificExamples: [],
    growthOpportunities: []
  };

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openaiApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [{
          role: 'user',
          content: `Analyze social media strategy for a ${businessContext.industry} business called "${businessContext.name}". Current status:\n- Social score: ${averageScore}/100\n- Platforms found: ${Object.keys(aggregatedData.platforms).join(', ') || 'none'}\n- Open Graph: ${aggregatedData.openGraphStatus.complete ? 'Complete' : 'Incomplete'}\n- Twitter Cards: ${aggregatedData.twitterCardStatus.complete ? 'Complete' : 'Incomplete'}\n\nProvide:\n1. Detailed analysis (2-3 sentences)\n2. 3 actionable recommendations\n3. 2 specific examples\n4. 3 growth opportunities\n\nReturn as JSON with keys: detailedAnalysis, actionableRecommendations, specificExamples, growthOpportunities`
        }],
        max_tokens: 800,
        temperature: 0.7
      })
    });

    if (response.ok) {
      const aiResult = await response.json();
      try {
        aiAnalysis = JSON.parse(aiResult.choices[0].message.content);
      } catch (parseError) {
        console.log('AI social media analysis parsing failed');
      }
    }
  } catch (error) {
    console.log('AI social media analysis failed:', error.message);
  }

  // Generate specific recommendations based on gaps
  const recommendations = [];
  
  if (Object.keys(aggregatedData.platforms).length === 0) {
    recommendations.push('Establish presence on at least 3 major social platforms relevant to your industry');
  }
  
  if (!aggregatedData.openGraphStatus.complete) {
    recommendations.push('Implement complete Open Graph meta tags for professional social sharing');
  }
  
  if (!aggregatedData.twitterCardStatus.complete) {
    recommendations.push('Add Twitter Card meta tags to optimize appearance on Twitter/X');
  }

  return {
    overallScore: averageScore,
    platformsAnalysis: aggregatedData.platforms,
    openGraphStatus: aggregatedData.openGraphStatus,
    twitterCardStatus: aggregatedData.twitterCardStatus,
    criticalIssues: [...new Set(aggregatedData.issues)].slice(0, 3),
    growthOpportunities: [...new Set(aggregatedData.opportunities.concat(aiAnalysis.growthOpportunities || []))].slice(0, 4),
    detailedAnalysis: aiAnalysis.detailedAnalysis,
    actionableRecommendations: aiAnalysis.actionableRecommendations || recommendations.slice(0, 3),
    specificExamples: aiAnalysis.specificExamples || [
      `Add social media icons in your website header linking to ${businessContext.name} profiles`,
      `Create shareable content with proper Open Graph tags for ${businessContext.industry} topics`
    ]
  };
}

// Enhanced keyword analysis
function performEnhancedKeywordAnalysis(crawlData, competitors, businessContext) {
  const allTitles = crawlData.map(page => page.title).filter(Boolean);
  const allDescriptions = crawlData.map(page => page.metaDescription).filter(Boolean);
  const allHeadings = crawlData.flatMap(page => Object.values(page.headings).flat()).filter(Boolean);
  
  const allText = [...allTitles, ...allDescriptions, ...allHeadings].join(' ');
  const words = allText.toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(word => word.length > 3);
  
  const wordFreq = {};
  words.forEach(word => {
    wordFreq[word] = (wordFreq[word] || 0) + 1;
  });
  
  const topKeywords = Object.entries(wordFreq)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 20)
    .map(([word, count]) => ({ word, count, relevance: count / words.length }));
  
  return {
    primaryKeywords: topKeywords.slice(0, 5),
    secondaryKeywords: topKeywords.slice(5, 15),
    totalWords: words.length,
    uniqueWords: Object.keys(wordFreq).length,
    keywordDensity: topKeywords[0] ? topKeywords[0].relevance : 0,
    competitorGaps: competitors.map(comp => ({
      competitor: comp.name,
      potentialKeywords: ['industry leadership', 'professional services', 'customer satisfaction']
    }))
  };
}

// Enhanced technical issues analysis
function analyzeEnhancedTechnicalIssues(crawlData, siteProfile) {
  const issues = [];
  const warnings = [];
  const recommendations = [];

  crawlData.forEach(page => {
    // Title issues
    if (!page.title) {
      issues.push({
        page: page.url,
        issue: 'Missing title tag',
        severity: 'high',
        impact: 'Critical for search engine rankings'
      });
    } else if (page.title.length < 30 || page.title.length > 60) {
      warnings.push({
        page: page.url,
        issue: `Title length ${page.title.length} characters (optimal: 30-60)`,
        severity: 'medium',
        impact: 'May be truncated in search results'
      });
    }

    // Meta description issues
    if (!page.metaDescription) {
      issues.push({
        page: page.url,
        issue: 'Missing meta description',
        severity: 'high',
        impact: 'Missed opportunity for search snippet optimization'
      });
    } else if (page.metaDescription.length < 120 || page.metaDescription.length > 160) {
      warnings.push({
        page: page.url,
        issue: `Meta description length ${page.metaDescription.length} characters (optimal: 120-160)`,
        severity: 'medium',
        impact: 'May be truncated or too short in search results'
      });
    }

    // Heading structure issues
    if (!page.h1) {
      issues.push({
        page: page.url,
        issue: 'Missing H1 tag',
        severity: 'high',
        impact: 'Important for page topic understanding'
      });
    }

    // Image optimization
    if (page.imageCount > 0 && page.altTagPercentage < 80) {
      warnings.push({
        page: page.url,
        issue: `Only ${page.altTagPercentage}% of images have alt tags`,
        severity: 'medium',
        impact: 'Poor accessibility and missed SEO opportunities'
      });
    }
  });

  // Site-wide technical issues
  if (!siteProfile.hasSSL) {
    issues.push({
      page: 'Site-wide',
      issue: 'No SSL certificate',
      severity: 'critical',
      impact: 'Security warning and ranking penalty'
    });
  }

  if (!siteProfile.hasRobotsTxt) {
    warnings.push({
      page: 'Site-wide',
      issue: 'Missing robots.txt file',
      severity: 'low',
      impact: 'Missed crawl guidance for search engines'
    });
  }

  if (!siteProfile.hasSitemap) {
    warnings.push({
      page: 'Site-wide',
      issue: 'Missing XML sitemap',
      severity: 'medium',
      impact: 'Harder for search engines to discover all pages'
    });
  }

  return {
    critical: issues.filter(i => i.severity === 'critical'),
    high: issues.filter(i => i.severity === 'high'),
    medium: warnings.filter(w => w.severity === 'medium'),
    low: warnings.filter(w => w.severity === 'low'),
    totalIssues: issues.length + warnings.length,
    recommendations: [
      'Implement proper title tags for all pages',
      'Add meta descriptions to improve click-through rates',
      'Optimize image alt tags for accessibility and SEO',
      'Ensure SSL certificate is properly configured'
    ]
  };
}

// Enhanced SEO report generation with comprehensive step-by-step guides
async function generateEnhancedSEOReport(evidencePack, scanType, openaiApiKey) {
  const { siteProfile, crawlData, competitors, socialMediaAnalysis, technicalIssues } = evidencePack;
  
  // Calculate enhanced health score with social media weighting
  let healthScore = 50; // Base score
  
  // Technical factors (30 points)
  if (siteProfile.hasSSL) healthScore += 8;
  if (siteProfile.hasSitemap) healthScore += 6;
  if (siteProfile.hasRobotsTxt) healthScore += 4;
  if (siteProfile.responseTime < 3000) healthScore += 12;
  
  // Content factors (25 points)
  const titledPages = crawlData.filter(page => page.title).length;
  const describedPages = crawlData.filter(page => page.metaDescription).length;
  if (titledPages / crawlData.length > 0.8) healthScore += 12;
  if (describedPages / crawlData.length > 0.8) healthScore += 13;
  
  // Social media factor (20 points)
  healthScore += Math.round((socialMediaAnalysis.overallScore / 100) * 20);
  
  // Technical issues penalty (25 points)
  const criticalIssues = technicalIssues.critical.length;
  const highIssues = technicalIssues.high.length;
  healthScore -= (criticalIssues * 8 + highIssues * 5);
  
  // Ensure score is between 0-100
  healthScore = Math.max(0, Math.min(100, Math.round(healthScore)));

  // Generate enhanced step-by-step implementation guides
  const stepByStepGuides = generateEnhancedStepByStepGuides(
    technicalIssues,
    socialMediaAnalysis,
    crawlData,
    siteProfile
  );

  // Generate AI-powered insights
  let aiInsights = {
    funnySummary: `Your website scored ${healthScore}/100 - ${healthScore >= 80 ? "it's flexing harder than a gym influencer!" : healthScore >= 60 ? "decent shape but could use some protein powder" : "needs serious digital personal training"}.`,
    personalizedInsight: `Based on your ${siteProfile.businessContext.industry} focus, prioritize ${healthScore < 60 ? 'technical foundations' : 'content optimization'} for maximum impact.`,
    topIssues: [],
    quickWins: [],
    industrySpecificTips: []
  };

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openaiApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [{
          role: 'user',
          content: `Generate SEO insights for ${siteProfile.businessContext.name} (${siteProfile.businessContext.industry}). Score: ${healthScore}/100, Social: ${socialMediaAnalysis.overallScore}/100. Issues: ${technicalIssues.totalIssues}. Return JSON with: funnySummary, personalizedInsight, topIssues (3), quickWins (3), industrySpecificTips (3).`
        }],
        max_tokens: 1000,
        temperature: 0.8
      })
    });

    if (response.ok) {
      const aiResult = await response.json();
      try {
        aiInsights = JSON.parse(aiResult.choices[0].message.content);
      } catch (parseError) {
        console.log('AI insights parsing failed, using defaults');
      }
    }
  } catch (error) {
    console.log('AI insights generation failed:', error.message);
  }

  return {
    healthScore,
    socialMediaScore: socialMediaAnalysis.overallScore,
    funnySummary: aiInsights.funnySummary,
    personalizedInsight: aiInsights.personalizedInsight,
    topIssues: aiInsights.topIssues || generateFallbackIssues(technicalIssues),
    socialMediaIssues: socialMediaAnalysis.criticalIssues,
    quickWins: aiInsights.quickWins || generateFallbackQuickWins(technicalIssues, socialMediaAnalysis),
    competitorSnapshot: {
      analysis: `Analyzed ${competitors.length} competitors in ${siteProfile.businessContext.industry}`,
      suggestion: `Focus on ${healthScore < 60 ? 'technical improvements' : 'content differentiation'} to outrank competitors`,
      specificCompetitors: competitors.map(c => c.name).slice(0, 3),
      gapOpportunities: competitors.flatMap(c => c.strengths).slice(0, 3)
    },
    industrySpecificTips: aiInsights.industrySpecificTips || [
      `Optimize for ${siteProfile.businessContext.industry}-specific keywords`,
      'Create industry-relevant content that addresses customer pain points',
      'Build authority through industry publications and partnerships'
    ],
    detailedAnalysis: (scanType === 'paid' || scanType === 'demo') ? {
      technicalDeepDive: technicalIssues,
      socialMediaAnalysis: socialMediaAnalysis,
      competitorIntelligence: competitors,
      performanceMetrics: {
        loadSpeed: siteProfile.responseTime,
        crawlability: siteProfile.hasSitemap,
        security: siteProfile.hasSSL,
        socialOptimization: socialMediaAnalysis.overallScore
      }
    } : null,
    stepByStepGuides: (scanType === 'paid' || scanType === 'demo') ? stepByStepGuides : null
  };
}

// Generate comprehensive step-by-step implementation guides
function generateEnhancedStepByStepGuides(technicalIssues, socialMediaAnalysis, crawlData, siteProfile) {
  const guides = {};

  // Technical SEO Implementation Guide
  if (technicalIssues.totalIssues > 0) {
    guides['Technical SEO Foundation'] = {
      title: 'Technical SEO Foundation',
      timeframe: '2-3 weeks',
      difficulty: 'medium',
      steps: [
        'Audit all pages for missing title tags using browser dev tools or SEO crawler',
        'Create unique, descriptive titles (30-60 characters) for each page following format: Primary Keyword | Brand Name',
        'Write compelling meta descriptions (120-160 characters) that include target keywords and call-to-action',
        'Ensure each page has exactly one H1 tag that includes the primary keyword',
        'Add descriptive alt text to all images, focusing on content and context rather than just keywords',
        'Set up Google Search Console and submit XML sitemap',
        'Install SSL certificate if missing (contact hosting provider for assistance)',
        'Create or update robots.txt file to guide search engine crawling'
      ]
    };
  }

  // Social Media Optimization Guide
  if (socialMediaAnalysis.overallScore < 70) {
    guides['Social Media Optimization'] = {
      title: 'Social Media Optimization',
      timeframe: '1-2 weeks',
      difficulty: 'easy',
      steps: [
        'Create business profiles on Facebook, Instagram, LinkedIn, and Twitter (choose platforms where your audience is most active)',
        'Add social media icons to website header and footer with links to your profiles',
        'Implement Open Graph meta tags: og:title, og:description, og:image, og:url, og:type, og:site_name',
        'Add Twitter Card meta tags: twitter:card, twitter:site, twitter:creator, twitter:title, twitter:description, twitter:image',
        'Create a branded social media image (1200x630px) to use as default og:image',
        'Test social sharing using Facebook Debugger and Twitter Card Validator',
        'Add social sharing buttons to blog posts and key content pages',
        'Set up consistent brand messaging across all social platforms'
      ]
    };
  }

  // Content Optimization Guide
  const missingTitles = crawlData.filter(page => !page.title).length;
  const missingDescriptions = crawlData.filter(page => !page.metaDescription).length;
  
  if (missingTitles > 0 || missingDescriptions > 0) {
    guides['Content Optimization'] = {
      title: 'Content Optimization',
      timeframe: '3-4 weeks',
      difficulty: 'medium',
      steps: [
        'Conduct keyword research using Google Keyword Planner or SEMrush to identify target keywords for each page',
        'Create a content audit spreadsheet listing all pages with current titles, descriptions, and target keywords',
        'Rewrite page titles to include primary keywords naturally while staying under 60 characters',
        'Craft compelling meta descriptions that summarize page content and include a call-to-action',
        'Optimize H1 tags to clearly indicate page topic and include primary keyword',
        'Review and improve H2-H6 structure to create logical content hierarchy',
        'Add internal links between related pages using descriptive anchor text',
        'Update existing content to include semantic keywords and improve readability',
        'Create new content targeting identified keyword gaps in your industry'
      ]
    };
  }

  // Local SEO Guide (if location detected)
  if (siteProfile.businessContext.location) {
    guides['Local SEO Setup'] = {
      title: 'Local SEO Setup',
      timeframe: '1-2 weeks',
      difficulty: 'easy',
      steps: [
        'Claim and optimize Google My Business listing with complete business information',
        'Add location-specific pages for each service area or office location',
        'Include business name, address, and phone number (NAP) consistently across all pages',
        'Add local schema markup (LocalBusiness structured data) to contact pages',
        'Create location-specific content that mentions local landmarks, events, or community involvement',
        'Encourage customer reviews on Google, Yelp, and industry-specific platforms',
        'Build local citations by submitting business information to local directories',
        'Partner with local businesses and organizations for backlink opportunities'
      ]
    };
  }

  // Performance Optimization Guide
  if (siteProfile.responseTime > 3000) {
    guides['Website Speed Optimization'] = {
      title: 'Website Speed Optimization',
      timeframe: '2-3 weeks',
      difficulty: 'hard',
      steps: [
        'Run Google PageSpeed Insights test to identify specific performance issues',
        'Optimize images by compressing and converting to WebP format where possible',
        'Enable browser caching through .htaccess file or hosting control panel',
        'Minify CSS, JavaScript, and HTML files to reduce file sizes',
        'Enable Gzip compression on your web server',
        'Remove unused plugins, scripts, and CSS that slow down page loading',
        'Consider using a Content Delivery Network (CDN) for faster global loading',
        'Upgrade hosting plan if current server resources are insufficient',
        'Implement lazy loading for images and videos below the fold'
      ]
    };
  }

  // Advanced Analytics Setup Guide
  guides['Analytics & Tracking Setup'] = {
    title: 'Analytics & Tracking Setup',
    timeframe: '1 week',
    difficulty: 'easy',
    steps: [
      'Install Google Analytics 4 (GA4) and Google Tag Manager on all pages',
      'Set up Google Search Console and verify website ownership',
      'Configure conversion goals in Google Analytics (form submissions, phone calls, purchases)',
      'Set up event tracking for important user interactions (video plays, downloads, outbound clicks)',
      'Create custom dashboards to monitor key performance indicators (traffic, conversions, rankings)',
      'Install heatmap tracking (Hotjar or similar) to understand user behavior',
      'Set up automated SEO monitoring using tools like SEMrush or Ahrefs',
      'Create monthly SEO reports to track progress and ROI'
    ]
  };

  return guides;
}

// Generate fallback issues when AI fails
function generateFallbackIssues(technicalIssues) {
  const issues = [];
  
  if (technicalIssues.high.length > 0) {
    issues.push({
      issue: technicalIssues.high[0].issue,
      explanation: technicalIssues.high[0].impact,
      impact: 'high',
      quickFix: 'Address this technical issue immediately for better search visibility'
    });
  }
  
  if (technicalIssues.medium.length > 0) {
    issues.push({
      issue: technicalIssues.medium[0].issue,
      explanation: technicalIssues.medium[0].impact,
      impact: 'medium',
      quickFix: 'Resolve this issue to improve user experience and SEO'
    });
  }
  
  return issues.slice(0, 3);
}

// Generate fallback quick wins when AI fails
function generateFallbackQuickWins(technicalIssues, socialMediaAnalysis) {
  const wins = [];
  
  if (socialMediaAnalysis.overallScore < 60) {
    wins.push({
      title: 'Add Social Media Links',
      description: 'Create social media profiles and link them from your website',
      effort: 'easy',
      impact: 'medium'
    });
  }
  
  if (technicalIssues.totalIssues > 0) {
    wins.push({
      title: 'Fix Technical Issues',
      description: 'Address missing title tags and meta descriptions',
      effort: 'medium',
      impact: 'high'
    });
  }
  
  wins.push({
    title: 'Optimize Images',
    description: 'Add alt text to images for better accessibility and SEO',
    effort: 'easy',
    impact: 'medium'
  });
  
  return wins.slice(0, 3);
}

// Helper functions
function extractBusinessName(html, domain) {
  const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  if (titleMatch) {
    const title = titleMatch[1].trim();
    // Remove common suffixes
    return title.replace(/\s*[-|]\s*(Home|Welcome|Official Site).*$/i, '').trim();
  }
  return domain.replace(/\.[^.]+$/, '').replace(/^www\./, '');
}

function detectPlatform(html) {
  if (html.includes('wp-content') || html.includes('wp-includes')) return 'WordPress';
  if (html.includes('shopify')) return 'Shopify';
  if (html.includes('wix.com')) return 'Wix';
  if (html.includes('squarespace')) return 'Squarespace';
  if (html.includes('webflow')) return 'Webflow';
  if (html.includes('drupal')) return 'Drupal';
  return 'Custom/Other';
}

function extractUrlsFromContent(html, baseUrl) {
  const urls = [];
  const linkRegex = /<a[^>]+href=["']([^"']+)["']/gi;
  let match;
  
  while ((match = linkRegex.exec(html)) !== null) {
    const url = match[1];
    if (url.startsWith('/') || url.includes(new URL(baseUrl).hostname)) {
      const fullUrl = url.startsWith('/') ? baseUrl + url : url;
      if (!urls.includes(fullUrl) && !fullUrl.includes('#') && !fullUrl.includes('mailto:')) {
        urls.push(fullUrl);
      }
    }
  }
  
  return urls.slice(0, 15);
}

function extractUrlsFromSitemap(sitemapContent, baseUrl) {
  if (!sitemapContent) return [];
  
  const urls = [];
  const urlRegex = /<loc>([^<]+)<\/loc>/gi;
  let match;
  
  while ((match = urlRegex.exec(sitemapContent)) !== null) {
    const url = match[1];
    if (url.includes(new URL(baseUrl).hostname)) {
      urls.push(url);
    }
  }
  
  return urls.slice(0, 10);
}