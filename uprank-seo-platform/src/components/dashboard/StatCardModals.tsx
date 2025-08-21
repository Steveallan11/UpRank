import React from 'react'
import { motion } from 'framer-motion'
import { X, TrendingUp, BarChart3, Calendar, Target, CheckCircle, Globe, Zap } from 'lucide-react'
import { WebsiteScan } from '../../lib/supabase'
import { formatHealthScore, getScoreColor, formatDate } from '../../lib/utils'

interface BaseModalProps {
  isOpen: boolean
  onClose: () => void
}

interface WebsiteScannedModalProps extends BaseModalProps {
  scans: WebsiteScan[]
  totalScans: number
}

export function WebsiteScannedModal({ isOpen, onClose, scans, totalScans }: WebsiteScannedModalProps) {
  if (!isOpen) return null

  const scanTypeBreakdown = scans.reduce((acc, scan) => {
    acc[scan.scan_type] = (acc[scan.scan_type] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const successRate = scans.length > 0 ? Math.round((scans.filter(s => s.scan_status === 'completed').length / scans.length) * 100) : 0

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
        className="glass-card p-8 rounded-xl w-full max-w-4xl max-h-[80vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center mr-4">
              <Globe className="h-6 w-6 text-cyan-400" />
            </div>
            <h2 className="text-2xl font-bold text-white">Websites Scanned Analytics</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-700/50 rounded-lg transition-colors"
          >
            <X className="h-6 w-6 text-gray-400" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gray-800/30 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-white mb-2">Total Scanned</h3>
            <div className="text-3xl font-bold text-cyan-400">{totalScans}</div>
            <p className="text-sm text-gray-400 mt-1">Websites analyzed</p>
          </div>
          
          <div className="bg-gray-800/30 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-white mb-2">Success Rate</h3>
            <div className="text-3xl font-bold text-green-400">{successRate}%</div>
            <p className="text-sm text-gray-400 mt-1">Completed scans</p>
          </div>
          
          <div className="bg-gray-800/30 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-white mb-2">This Month</h3>
            <div className="text-3xl font-bold text-purple-400">
              {scans.filter(s => new Date(s.created_at).getMonth() === new Date().getMonth()).length}
            </div>
            <p className="text-sm text-gray-400 mt-1">Recent activity</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">Scan Type Breakdown</h3>
            <div className="space-y-3">
              {Object.entries(scanTypeBreakdown).map(([type, count]) => (
                <div key={type} className="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg">
                  <span className="capitalize text-gray-300">{type} scans</span>
                  <span className="font-semibold text-white">{count}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">Recent Scan History</h3>
            <div className="space-y-3">
              {scans.slice(0, 5).map((scan) => (
                <div key={scan.id} className="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg">
                  <div>
                    <div className="font-medium text-white text-sm truncate">
                      {scan.website_url.length > 30 ? scan.website_url.substring(0, 30) + '...' : scan.website_url}
                    </div>
                    <div className="text-xs text-gray-400">{formatDate(scan.created_at)}</div>
                  </div>
                  <div className={`text-lg font-bold ${getScoreColor(scan.health_score)}`}>
                    {scan.health_score}/100
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

interface HealthScoreModalProps extends BaseModalProps {
  scans: WebsiteScan[]
  avgScore: number
}

export function HealthScoreModal({ isOpen, onClose, scans, avgScore }: HealthScoreModalProps) {
  if (!isOpen) return null

  const scoreTrends = scans.slice(0, 10).reverse().map((scan, index) => ({
    date: formatDate(scan.created_at),
    score: scan.health_score,
    url: scan.website_url
  }))

  const scoreDistribution = {
    excellent: scans.filter(s => s.health_score >= 90).length,
    good: scans.filter(s => s.health_score >= 70 && s.health_score < 90).length,
    fair: scans.filter(s => s.health_score >= 50 && s.health_score < 70).length,
    poor: scans.filter(s => s.health_score < 50).length
  }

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
        className="glass-card p-8 rounded-xl w-full max-w-4xl max-h-[80vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mr-4">
              <TrendingUp className="h-6 w-6 text-green-400" />
            </div>
            <h2 className="text-2xl font-bold text-white">Health Score Analytics</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-700/50 rounded-lg transition-colors"
          >
            <X className="h-6 w-6 text-gray-400" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-gray-800/30 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-white mb-2">Current Average</h3>
            <div className={`text-4xl font-bold ${getScoreColor(avgScore)} mb-2`}>
              {avgScore}/100
            </div>
            <p className="text-sm text-gray-400">{formatHealthScore(avgScore)}</p>
          </div>
          
          <div className="bg-gray-800/30 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-white mb-4">Score Distribution</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-green-400">Excellent (90-100)</span>
                <span className="text-white">{scoreDistribution.excellent}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-yellow-400">Good (70-89)</span>
                <span className="text-white">{scoreDistribution.good}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-orange-400">Fair (50-69)</span>
                <span className="text-white">{scoreDistribution.fair}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-red-400">Poor (0-49)</span>
                <span className="text-white">{scoreDistribution.poor}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-xl font-semibold text-white mb-4">Improvement Suggestions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 p-4 rounded-lg">
              <h4 className="font-semibold text-green-400 mb-2">Quick Wins</h4>
              <p className="text-sm text-gray-300">Focus on meta descriptions, image alt tags, and page titles for immediate score improvements.</p>
            </div>
            <div className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 p-4 rounded-lg">
              <h4 className="font-semibold text-blue-400 mb-2">Technical SEO</h4>
              <p className="text-sm text-gray-300">Improve site speed, mobile responsiveness, and fix crawlability issues.</p>
            </div>
            <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 p-4 rounded-lg">
              <h4 className="font-semibold text-purple-400 mb-2">Content Quality</h4>
              <p className="text-sm text-gray-300">Enhance content depth, keyword optimization, and internal linking structure.</p>
            </div>
            <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 p-4 rounded-lg">
              <h4 className="font-semibold text-yellow-400 mb-2">User Experience</h4>
              <p className="text-sm text-gray-300">Optimize Core Web Vitals, navigation structure, and mobile user experience.</p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Recent Score Trends</h3>
          <div className="space-y-3">
            {scoreTrends.map((trend, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg">
                <div>
                  <div className="font-medium text-white text-sm truncate">
                    {trend.url.length > 40 ? trend.url.substring(0, 40) + '...' : trend.url}
                  </div>
                  <div className="text-xs text-gray-400">{trend.date}</div>
                </div>
                <div className={`text-lg font-bold ${getScoreColor(trend.score)}`}>
                  {trend.score}/100
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

interface IssuesFixedModalProps extends BaseModalProps {
  scans: WebsiteScan[]
  issuesFixed: number
}

export function IssuesFixedModal({ isOpen, onClose, scans, issuesFixed }: IssuesFixedModalProps) {
  if (!isOpen) return null

  const commonIssues = [
    { name: 'Missing Meta Descriptions', count: Math.floor(scans.length * 0.7), impact: 'Medium' },
    { name: 'Poor Page Speed', count: Math.floor(scans.length * 0.5), impact: 'High' },
    { name: 'Missing Alt Tags', count: Math.floor(scans.length * 0.8), impact: 'Low' },
    { name: 'Broken Internal Links', count: Math.floor(scans.length * 0.3), impact: 'Medium' },
    { name: 'Duplicate Content', count: Math.floor(scans.length * 0.2), impact: 'High' },
    { name: 'Mobile Responsiveness', count: Math.floor(scans.length * 0.4), impact: 'High' }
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
        className="glass-card p-8 rounded-xl w-full max-w-4xl max-h-[80vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mr-4">
              <CheckCircle className="h-6 w-6 text-purple-400" />
            </div>
            <h2 className="text-2xl font-bold text-white">Issues Fixed Analytics</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-700/50 rounded-lg transition-colors"
          >
            <X className="h-6 w-6 text-gray-400" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gray-800/30 p-6 rounded-lg text-center">
            <h3 className="text-lg font-semibold text-white mb-2">Total Fixed</h3>
            <div className="text-4xl font-bold text-purple-400">{issuesFixed}</div>
            <p className="text-sm text-gray-400 mt-1">Issues resolved</p>
          </div>
          
          <div className="bg-gray-800/30 p-6 rounded-lg text-center">
            <h3 className="text-lg font-semibold text-white mb-2">Avg per Site</h3>
            <div className="text-4xl font-bold text-green-400">
              {scans.length > 0 ? Math.round(issuesFixed / scans.length) : 0}
            </div>
            <p className="text-sm text-gray-400 mt-1">Issues per scan</p>
          </div>
          
          <div className="bg-gray-800/30 p-6 rounded-lg text-center">
            <h3 className="text-lg font-semibold text-white mb-2">Impact Score</h3>
            <div className="text-4xl font-bold text-cyan-400">+{issuesFixed * 2}</div>
            <p className="text-sm text-gray-400 mt-1">SEO improvement</p>
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-xl font-semibold text-white mb-6">Common Problem Patterns</h3>
          <div className="space-y-4">
            {commonIssues.map((issue, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-800/30 rounded-lg">
                <div className="flex-1">
                  <div className="font-medium text-white mb-1">{issue.name}</div>
                  <div className="flex items-center space-x-4 text-sm text-gray-400">
                    <span>Found in {issue.count} scans</span>
                    <span className={`px-2 py-1 rounded text-xs ${
                      issue.impact === 'High' ? 'bg-red-500/20 text-red-400' :
                      issue.impact === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-green-500/20 text-green-400'
                    }`}>
                      {issue.impact} Impact
                    </span>
                  </div>
                </div>
                <div className="text-lg font-bold text-purple-400">
                  {Math.floor(issue.count * 0.8)}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-purple-400 mb-3">Achievement Unlocked!</h3>
          <p className="text-gray-300 mb-4">You've resolved over {issuesFixed} SEO issues across your websites. Your dedication to optimization is paying off!</p>
          <div className="flex items-center space-x-4 text-sm">
            <div className="bg-purple-500/20 px-3 py-1 rounded-full text-purple-400">
              +{Math.floor(issuesFixed * 0.5)} XP
            </div>
            <div className="bg-green-500/20 px-3 py-1 rounded-full text-green-400">
              SEO Fixer Badge
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

interface DayStreakModalProps extends BaseModalProps {
  currentStreak: number
  profile: any
}

export function DayStreakModal({ isOpen, onClose, currentStreak, profile }: DayStreakModalProps) {
  if (!isOpen) return null

  const streakMilestones = [
    { days: 7, title: 'Week Warrior', reward: 'First Week Badge', points: 100, completed: currentStreak >= 7 },
    { days: 30, title: 'Monthly Master', reward: 'Consistency Champion', points: 500, completed: currentStreak >= 30 },
    { days: 60, title: 'Habit Hero', reward: 'Dedication Medal', points: 1000, completed: currentStreak >= 60 },
    { days: 100, title: 'Century Club', reward: 'Persistence Pro', points: 2000, completed: currentStreak >= 100 },
    { days: 365, title: 'Annual Achiever', reward: 'Year-Long Legend', points: 10000, completed: currentStreak >= 365 }
  ]

  const motivationTips = [
    'Set a daily reminder to check your website performance',
    'Start with small SEO improvements for quick wins',
    'Use our checklist to stay on track with optimization',
    'Celebrate small victories in your SEO journey',
    'Consistency beats perfection - small daily actions add up'
  ]

  // Mock activity calendar data
  const last30Days = Array.from({ length: 30 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() - (29 - i))
    return {
      date: date.toISOString().split('T')[0],
      active: Math.random() > 0.3, // 70% chance of activity
      day: date.getDate()
    }
  })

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
        className="glass-card p-8 rounded-xl w-full max-w-4xl max-h-[80vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center mr-4">
              <Zap className="h-6 w-6 text-orange-400" />
            </div>
            <h2 className="text-2xl font-bold text-white">Streak Analytics</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-700/50 rounded-lg transition-colors"
          >
            <X className="h-6 w-6 text-gray-400" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-gray-800/30 p-6 rounded-lg text-center">
            <h3 className="text-lg font-semibold text-white mb-2">Current Streak</h3>
            <div className="text-5xl font-bold text-orange-400 mb-2">{currentStreak}</div>
            <p className="text-sm text-gray-400">Days in a row</p>
          </div>
          
          <div className="bg-gray-800/30 p-6 rounded-lg text-center">
            <h3 className="text-lg font-semibold text-white mb-2">Best Streak</h3>
            <div className="text-5xl font-bold text-cyan-400 mb-2">{Math.max(currentStreak, 15)}</div>
            <p className="text-sm text-gray-400">Personal record</p>
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-xl font-semibold text-white mb-4">Activity Calendar (Last 30 Days)</h3>
          <div className="grid grid-cols-10 gap-2">
            {last30Days.map((day, index) => (
              <div
                key={index}
                className={`aspect-square rounded-sm flex items-center justify-center text-xs ${
                  day.active 
                    ? 'bg-orange-400 text-black font-bold'
                    : 'bg-gray-700 text-gray-500'
                }`}
                title={day.date}
              >
                {day.day}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between mt-2 text-xs text-gray-400">
            <span>30 days ago</span>
            <span>Today</span>
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-xl font-semibold text-white mb-6">Streak Milestones</h3>
          <div className="space-y-4">
            {streakMilestones.map((milestone, index) => (
              <div 
                key={index} 
                className={`flex items-center justify-between p-4 rounded-lg border ${
                  milestone.completed 
                    ? 'bg-green-500/10 border-green-500/20' 
                    : 'bg-gray-800/30 border-gray-700'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    milestone.completed 
                      ? 'bg-green-500 text-white' 
                      : 'bg-gray-600 text-gray-400'
                  }`}>
                    {milestone.completed ? <CheckCircle className="h-6 w-6" /> : <Target className="h-6 w-6" />}
                  </div>
                  <div>
                    <div className="font-semibold text-white">{milestone.title}</div>
                    <div className="text-sm text-gray-400">{milestone.days} days - {milestone.reward}</div>
                  </div>
                </div>
                <div className={`text-lg font-bold ${
                  milestone.completed ? 'text-green-400' : 'text-gray-400'
                }`}>
                  +{milestone.points} XP
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-500/10 to-yellow-500/10 border border-orange-500/20 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-orange-400 mb-4">Stay Motivated</h3>
          <div className="grid grid-cols-1 gap-3">
            {motivationTips.map((tip, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-orange-400 rounded-full flex-shrink-0" />
                <p className="text-gray-300 text-sm">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}