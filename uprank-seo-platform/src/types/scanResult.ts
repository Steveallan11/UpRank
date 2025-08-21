export interface SocialMediaReport {
  score: number;
  analysis: string;
  fixes: string[];
  examples?: string[];
}

export interface ScanResult {
  websiteUrl: string;
  businessName: string;
  industry: string;
  location: string;
  platform: string;
  healthScore: number;
  funnySummary: string;
  personalizedInsight: string;
  topIssues: Array<{
    issue: string;
    explanation: string;
    impact: string;
    quickFix: string;
    technicalDetails?: string;
  }>;
  quickWins: Array<{
    title: string;
    description: string;
    effort: string;
    impact: string;
    implementation?: string;
  }>;
  competitorSnapshot: {
    analysis: string;
    suggestion: string;
    specificCompetitors: string[];
    gapOpportunities?: string[];
  };
  industrySpecificTips: string[];
  technicalMetrics: {
    responseTime: number;
    hasSSL: boolean;
    hasRobotsTxt: boolean;
    hasSitemap: boolean;
    pagesCrawled: number;
    platform: string;
  };
  detailedAnalysis?: any;
  stepByStepGuides?: any;
  scanType: string;
  responseTime: number;
  socialMediaReport?: SocialMediaReport;
  // Legacy social media properties for backward compatibility
  socialMediaScore?: number;
  socialMediaIssues?: Array<{
    issue: string;
    explanation: string;
    impact: string;
    quickFix: string;
  }>;
  socialMediaPlatforms?: string[];
  socialMediaAnalysis?: {
    platforms: Record<string, boolean>;
    hasOpenGraph: boolean;
    hasTwitterCards: boolean;
    opportunities: string[];
  };
}