import React from 'react'
import { useParams, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Download, Share, Trophy, AlertTriangle, CheckCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatHealthScore, getScoreColor } from '../lib/utils'

export default function ScanResults() {
  const { scanId } = useParams()

  // This would normally fetch the scan results from the database
  // For now, showing a placeholder with sample data
  const sampleScan = {
    id: scanId,
    website_url: 'https://example.com',
    health_score: 67,
    funny_summary: "Your website is like that friend who shows up to dinner parties empty-handed but tells great jokes - charming but needs to step up their game.",
    top_issues: [
      {
        issue: "Page load speed",
        explanation: "Your site loads slower than a Windows 95 computer trying to run TikTok",
        impact: "high",
        quickFix: "Optimize your images and remove unnecessary plugins"
      },
      {
        issue: "Missing meta descriptions",
        explanation: "You're not telling Google what your pages are about - it's like putting up a shop with no sign",
        impact: "medium",
        quickFix: "Write compelling descriptions for each page"
      },
      {
        issue: "Mobile responsiveness",
        explanation: "Your mobile site looks like it survived an earthquake",
        impact: "high",
        quickFix: "Use responsive design principles"
      }
    ],
    quick_wins: [
      {
        title: "Add alt text to images",
        description: "Help screen readers and search engines understand your images",
        effort: "easy",
        impact: "medium"
      },
      {
        title: "Fix broken links",
        description: "Nobody likes clicking on links that go nowhere",
        effort: "easy",
        impact: "low"
      },
      {
        title: "Compress images",
        description: "Make your site faster by shrinking those massive photos",
        effort: "medium",
        impact: "high"
      }
    ],
    scan_type: 'free',
    created_at: new Date().toISOString()
  }

  if (!scanId) {
    return <Navigate to="/" replace />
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
            to="/"
            className="inline-flex items-center text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            <span>Back to Home</span>
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-white mb-4">
            Scan Results for {sampleScan.website_url}
          </h1>
          <p className="text-gray-300">
            Here's the honest truth about your website's health
          </p>
        </motion.div>

        {/* Health Score */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-8 rounded-xl text-center mb-8"
        >
          <div className={`text-6xl font-bold ${getScoreColor(sampleScan.health_score)} mb-4`}>
            {sampleScan.health_score}/100
          </div>
          <div className="text-xl text-gray-300 mb-4">
            {formatHealthScore(sampleScan.health_score)}
          </div>
          <div className="text-gray-400 italic max-w-2xl mx-auto">
            {sampleScan.funny_summary}
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
        >
          <button className="flex items-center justify-center space-x-2 px-6 py-3 bg-green-600 hover:bg-green-500 text-white rounded-lg transition-colors">
            <Download className="h-4 w-4" />
            <span>Download PDF Report</span>
          </button>
          <button className="flex items-center justify-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors">
            <Share className="h-4 w-4" />
            <span>Share Results</span>
          </button>
        </motion.div>

        {/* Top Issues */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
            <AlertTriangle className="h-6 w-6 text-orange-400 mr-2" />
            Top Issues (The Big Problems)
          </h2>
          <div className="space-y-4">
            {sampleScan.top_issues.map((issue, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="glass-card p-6 rounded-xl border-l-4 border-red-500"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-red-400">
                    {issue.issue}
                  </h3>
                  <span className={`text-xs px-2 py-1 rounded ${
                    issue.impact === 'high' ? 'bg-red-500/20 text-red-400' :
                    issue.impact === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-gray-500/20 text-gray-400'
                  }`}>
                    {issue.impact} impact
                  </span>
                </div>
                <p className="text-gray-300 mb-3">
                  {issue.explanation}
                </p>
                <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-lg p-3">
                  <div className="text-sm font-medium text-cyan-400 mb-1">
                    Quick Fix:
                  </div>
                  <div className="text-sm text-gray-300">
                    {issue.quickFix}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick Wins */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
            <CheckCircle className="h-6 w-6 text-green-400 mr-2" />
            Quick Wins (Easy Fixes)
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {sampleScan.quick_wins.map((win, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="glass-card p-4 rounded-xl border-l-4 border-green-500"
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-green-400">
                    {win.title}
                  </h3>
                  <div className="flex space-x-2">
                    <span className={`text-xs px-2 py-1 rounded ${
                      win.effort === 'easy' ? 'bg-green-500/20 text-green-400' :
                      win.effort === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>
                      {win.effort}
                    </span>
                    <span className={`text-xs px-2 py-1 rounded ${
                      win.impact === 'high' ? 'bg-red-500/20 text-red-400' :
                      win.impact === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-gray-500/20 text-gray-400'
                    }`}>
                      {win.impact} impact
                    </span>
                  </div>
                </div>
                <p className="text-gray-300 text-sm">
                  {win.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Upgrade CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="glass-card p-8 rounded-xl text-center"
        >
          <Trophy className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-white mb-4">
            Want the Full Treatment?
          </h3>
          <p className="text-gray-300 mb-6">
            This free scan just scratched the surface. Get the complete analysis with 
            detailed step-by-step guides, competitor insights, and keyword opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => alert('Full report coming soon! Payment integration will be added.')}
              className="glow-button"
            >
              Upgrade to Full Report (£4.99)
            </button>
            <button 
              onClick={() => alert('Pro dashboard coming soon!')}
              className="px-6 py-3 border-2 border-cyan-400/50 text-cyan-400 hover:bg-cyan-400/10 rounded-lg transition-colors"
            >
              Try Pro Dashboard (£14.99/mo)
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}