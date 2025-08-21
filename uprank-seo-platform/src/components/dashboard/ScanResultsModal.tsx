import React from 'react'
import { motion } from 'framer-motion'
import { X, ExternalLink, TrendingUp, AlertTriangle, CheckCircle, Target, Clock, Zap, BarChart3 } from 'lucide-react'
import { WebsiteScan } from '../../lib/supabase'
import { formatHealthScore, getScoreColor, formatDate } from '../../lib/utils'

interface ScanResultsModalProps {
  isOpen: boolean
  onClose: () => void
  scan: WebsiteScan | null
}

export function ScanResultsModal({ isOpen, onClose, scan }: ScanResultsModalProps) {
  if (!isOpen || !scan) return null

  const mockDetailedResults = {
    technicalSeo: {
      score: Math.floor(scan.health_score * 0.8),
      issues: [
        { type: 'warning', message: 'Page speed could be improved (3.2s load time)', impact: 'Medium' },
        { type: 'error', message: 'Missing XML sitemap', impact: 'High' },
        { type: 'success', message: 'SSL certificate properly configured', impact: 'Good' }
      ]
    },
    contentSeo: {
      score: Math.floor(scan.health_score * 0.9),
      issues: [
        { type: 'warning', message: '3 pages missing meta descriptions', impact: 'Medium' },
        { type: 'success', message: 'Good heading structure (H1-H6)', impact: 'Good' },
        { type: 'warning', message: '12 images missing alt tags', impact: 'Low' }
      ]
    },
    userExperience: {
      score: Math.floor(scan.health_score * 1.1),
      issues: [
        { type: 'success', message: 'Mobile-friendly design', impact: 'Good' },
        { type: 'warning', message: 'Core Web Vitals need improvement', impact: 'High' },
        { type: 'success', message: 'Good navigation structure', impact: 'Good' }
      ]
    }
  }

  const quickWins = [
    { task: 'Add meta descriptions to 3 pages', impact: '+5 points', difficulty: 'Easy', time: '30 min' },
    { task: 'Optimize 5 largest images', impact: '+8 points', difficulty: 'Easy', time: '45 min' },
    { task: 'Add XML sitemap', impact: '+12 points', difficulty: 'Medium', time: '1 hour' },
    { task: 'Fix 3 broken internal links', impact: '+4 points', difficulty: 'Easy', time: '20 min' }
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="glass-card p-8 rounded-xl w-full max-w-6xl max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">Detailed Scan Results</h2>
            <div className="flex items-center space-x-4 text-sm">
              <span className="text-gray-400">{scan.website_url}</span>
              <a 
                href={scan.website_url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center text-cyan-400 hover:text-cyan-300"
              >
                <ExternalLink className="h-4 w-4 mr-1" />
                Visit Site
              </a>
              <span className="text-gray-400">{formatDate(scan.created_at)}</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-700/50 rounded-lg transition-colors"
          >
            <X className="h-6 w-6 text-gray-400" />
          </button>
        </div>

        {/* Overall Score */}
        <div className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 p-6 rounded-lg mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold text-white mb-2">Overall Health Score</h3>
              <p className="text-gray-400">{formatHealthScore(scan.health_score)}</p>
            </div>
            <div className="text-center">
              <div className={`text-6xl font-bold ${getScoreColor(scan.health_score)} mb-2`}>
                {scan.health_score}
              </div>
              <div className="text-gray-400 text-sm">out of 100</div>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="mt-4">
            <div className="progress-bar">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${scan.health_score}%` }}
                transition={{ duration: 1, delay: 0.3 }}
                className="progress-fill"
              />
            </div>
          </div>
        </div>

        {/* Detailed Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-gray-800/30 p-6 rounded-lg">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center mr-3">
                <BarChart3 className="h-5 w-5 text-blue-400" />
              </div>
              <div>
                <h4 className="font-semibold text-white">Technical SEO</h4>
                <div className={`text-2xl font-bold ${getScoreColor(mockDetailedResults.technicalSeo.score)}`}>
                  {mockDetailedResults.technicalSeo.score}
                </div>
              </div>
            </div>
            <div className="space-y-2">
              {mockDetailedResults.technicalSeo.issues.map((issue, index) => (
                <div key={index} className="flex items-start space-x-2 text-sm">
                  {issue.type === 'error' && <AlertTriangle className="h-4 w-4 text-red-400 mt-0.5 flex-shrink-0" />}
                  {issue.type === 'warning' && <Clock className="h-4 w-4 text-yellow-400 mt-0.5 flex-shrink-0" />}
                  {issue.type === 'success' && <CheckCircle className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />}
                  <div>
                    <div className="text-gray-300">{issue.message}</div>
                    <div className="text-xs text-gray-500">{issue.impact} Impact</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-800/30 p-6 rounded-lg">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center mr-3">
                <Target className="h-5 w-5 text-green-400" />
              </div>
              <div>
                <h4 className="font-semibold text-white">Content SEO</h4>
                <div className={`text-2xl font-bold ${getScoreColor(mockDetailedResults.contentSeo.score)}`}>
                  {mockDetailedResults.contentSeo.score}
                </div>
              </div>
            </div>
            <div className="space-y-2">
              {mockDetailedResults.contentSeo.issues.map((issue, index) => (
                <div key={index} className="flex items-start space-x-2 text-sm">
                  {issue.type === 'error' && <AlertTriangle className="h-4 w-4 text-red-400 mt-0.5 flex-shrink-0" />}
                  {issue.type === 'warning' && <Clock className="h-4 w-4 text-yellow-400 mt-0.5 flex-shrink-0" />}
                  {issue.type === 'success' && <CheckCircle className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />}
                  <div>
                    <div className="text-gray-300">{issue.message}</div>
                    <div className="text-xs text-gray-500">{issue.impact} Impact</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-800/30 p-6 rounded-lg">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center mr-3">
                <Zap className="h-5 w-5 text-purple-400" />
              </div>
              <div>
                <h4 className="font-semibold text-white">User Experience</h4>
                <div className={`text-2xl font-bold ${getScoreColor(mockDetailedResults.userExperience.score)}`}>
                  {mockDetailedResults.userExperience.score}
                </div>
              </div>
            </div>
            <div className="space-y-2">
              {mockDetailedResults.userExperience.issues.map((issue, index) => (
                <div key={index} className="flex items-start space-x-2 text-sm">
                  {issue.type === 'error' && <AlertTriangle className="h-4 w-4 text-red-400 mt-0.5 flex-shrink-0" />}
                  {issue.type === 'warning' && <Clock className="h-4 w-4 text-yellow-400 mt-0.5 flex-shrink-0" />}
                  {issue.type === 'success' && <CheckCircle className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />}
                  <div>
                    <div className="text-gray-300">{issue.message}</div>
                    <div className="text-xs text-gray-500">{issue.impact} Impact</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Wins Section */}
        <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 p-6 rounded-lg mb-6">
          <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
            <Zap className="h-6 w-6 text-cyan-400 mr-2" />
            Quick Wins - Easy Improvements
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {quickWins.map((win, index) => (
              <div key={index} className="bg-gray-800/30 p-4 rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium text-white text-sm flex-1">{win.task}</h4>
                  <span className="text-green-400 font-semibold text-sm ml-2">{win.impact}</span>
                </div>
                <div className="flex items-center space-x-4 text-xs text-gray-400">
                  <span className={`px-2 py-1 rounded ${
                    win.difficulty === 'Easy' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {win.difficulty}
                  </span>
                  <span className="flex items-center">
                    <Clock className="h-3 w-3 mr-1" />
                    {win.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Items */}
        <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-purple-400 mb-3">Recommended Next Steps</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <h4 className="font-semibold text-white mb-2">Immediate Actions (This Week)</h4>
              <ul className="space-y-1 text-gray-300">
                <li>• Fix meta descriptions on key pages</li>
                <li>• Optimize largest images for better loading</li>
                <li>• Add XML sitemap to help search engines</li>
                <li>• Review and fix broken links</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-2">Long-term Goals (Next Month)</h4>
              <ul className="space-y-1 text-gray-300">
                <li>• Improve overall page speed performance</li>
                <li>• Enhance content depth and quality</li>
                <li>• Build comprehensive internal linking</li>
                <li>• Monitor and improve Core Web Vitals</li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}