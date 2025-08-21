import React from 'react'
import { motion } from 'framer-motion'
import { X, Trophy, Star, Target, TrendingUp, Award, Medal, Crown } from 'lucide-react'
import { UserAchievement } from '../../lib/supabase'
import { formatDate } from '../../lib/utils'

interface AchievementModalProps {
  isOpen: boolean
  onClose: () => void
  achievements: UserAchievement[]
  userLevel: string
  userPoints: number
}

const upcomingAchievements = [
  {
    id: 'speed-demon',
    name: 'Speed Demon',
    description: 'Improve a website\'s page speed by 50%',
    points: 150,
    icon: TrendingUp,
    color: 'from-blue-500 to-cyan-500',
    requirements: 'Scan a site and implement speed optimizations',
    progress: 65,
    maxProgress: 100
  },
  {
    id: 'content-master',
    name: 'Content Master',
    description: 'Complete 10 content optimization tasks',
    points: 200,
    icon: Target,
    color: 'from-green-500 to-emerald-500',
    requirements: 'Optimize meta tags, headings, and content structure',
    progress: 6,
    maxProgress: 10
  },
  {
    id: 'technical-wizard',
    name: 'Technical Wizard',
    description: 'Fix 25 technical SEO issues',
    points: 300,
    icon: Award,
    color: 'from-purple-500 to-pink-500',
    requirements: 'Resolve crawling, indexing, and technical problems',
    progress: 18,
    maxProgress: 25
  },
  {
    id: 'perfect-score',
    name: 'Perfect Score',
    description: 'Achieve a health score of 95 or higher',
    points: 500,
    icon: Crown,
    color: 'from-yellow-500 to-orange-500',
    requirements: 'Optimize every aspect of a website to near perfection',
    progress: 92,
    maxProgress: 95
  },
  {
    id: 'consistency-champion',
    name: 'Consistency Champion',
    description: 'Maintain a 30-day scanning streak',
    points: 400,
    icon: Medal,
    color: 'from-orange-500 to-red-500',
    requirements: 'Scan or optimize websites for 30 consecutive days',
    progress: 23,
    maxProgress: 30
  }
]

const achievementIcons = {
  'first-scan': Star,
  'week-warrior': Trophy,
  'seo-novice': Target,
  'optimization-expert': Award,
  'default': Medal
}

export function AchievementModal({ isOpen, onClose, achievements, userLevel, userPoints }: AchievementModalProps) {
  if (!isOpen) return null

  const recentAchievements = achievements.slice(0, 5)
  const totalPointsFromAchievements = achievements.reduce((sum, achievement) => sum + (achievement.points_awarded || 0), 0)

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
        className="glass-card p-8 rounded-xl w-full max-w-5xl max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center mr-4">
              <Trophy className="h-6 w-6 text-yellow-400" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">Achievements & Progress</h2>
              <p className="text-gray-400">Your SEO optimization milestones</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-700/50 rounded-lg transition-colors"
          >
            <X className="h-6 w-6 text-gray-400" />
          </button>
        </div>

        {/* User Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 p-6 rounded-lg text-center">
            <Trophy className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
            <h3 className="text-lg font-semibold text-white mb-1">Current Level</h3>
            <div className="text-2xl font-bold text-purple-400">{userLevel}</div>
          </div>
          
          <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 p-6 rounded-lg text-center">
            <Star className="h-8 w-8 text-green-400 mx-auto mb-2" />
            <h3 className="text-lg font-semibold text-white mb-1">Total Points</h3>
            <div className="text-2xl font-bold text-green-400">{userPoints.toLocaleString()}</div>
          </div>
          
          <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 p-6 rounded-lg text-center">
            <Award className="h-8 w-8 text-cyan-400 mx-auto mb-2" />
            <h3 className="text-lg font-semibold text-white mb-1">Achievements</h3>
            <div className="text-2xl font-bold text-cyan-400">{achievements.length}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Unlocked Achievements */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
              <Trophy className="h-6 w-6 text-yellow-400 mr-2" />
              Unlocked Achievements
            </h3>
            
            {recentAchievements.length > 0 ? (
              <div className="space-y-4">
                {recentAchievements.map((achievement) => {
                  const IconComponent = achievementIcons[achievement.achievement_type as keyof typeof achievementIcons] || achievementIcons.default
                  
                  return (
                    <motion.div
                      key={achievement.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center space-x-4 p-4 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-lg"
                    >
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                        <IconComponent className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-white">{achievement.achievement_name}</h4>
                        <p className="text-sm text-gray-400 mb-1">{achievement.achievement_description}</p>
                        <div className="flex items-center space-x-3 text-xs">
                          <span className="text-purple-400 font-medium">+{achievement.points_awarded} points</span>
                          <span className="text-gray-400">{formatDate(achievement.unlocked_at)}</span>
                        </div>
                      </div>
                      <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-lg">{achievement.points_awarded}</span>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <Trophy className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-400 mb-4">No achievements unlocked yet</p>
                <p className="text-sm text-gray-500">Complete SEO tasks to earn your first achievement!</p>
              </div>
            )}

            {achievements.length > 5 && (
              <div className="mt-4 text-center">
                <button className="text-cyan-400 hover:text-cyan-300 text-sm font-medium">
                  View All {achievements.length} Achievements
                </button>
              </div>
            )}
          </div>

          {/* Upcoming Achievements */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
              <Target className="h-6 w-6 text-cyan-400 mr-2" />
              Coming Soon
            </h3>
            
            <div className="space-y-4">
              {upcomingAchievements.map((achievement) => {
                const IconComponent = achievement.icon
                const progressPercentage = Math.min((achievement.progress / achievement.maxProgress) * 100, 100)
                
                return (
                  <motion.div
                    key={achievement.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="p-4 bg-gray-800/30 border border-gray-700 rounded-lg hover:border-gray-600 transition-colors"
                  >
                    <div className="flex items-start space-x-4">
                      <div className={`w-12 h-12 bg-gradient-to-r ${achievement.color} opacity-60 rounded-full flex items-center justify-center`}>
                        <IconComponent className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-white">{achievement.name}</h4>
                          <span className="text-yellow-400 font-medium text-sm">+{achievement.points} points</span>
                        </div>
                        <p className="text-sm text-gray-400 mb-3">{achievement.description}</p>
                        
                        <div className="mb-2">
                          <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                            <span>Progress</span>
                            <span>{achievement.progress} / {achievement.maxProgress}</span>
                          </div>
                          <div className="w-full bg-gray-700 rounded-full h-2">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${progressPercentage}%` }}
                              transition={{ duration: 0.8, delay: 0.2 }}
                              className={`h-2 bg-gradient-to-r ${achievement.color} rounded-full`}
                            />
                          </div>
                        </div>
                        
                        <p className="text-xs text-gray-500">{achievement.requirements}</p>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Motivation Section */}
        <div className="mt-8 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-cyan-400 mb-3">Keep Going!</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-white mb-2">Achievement Benefits</h4>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>• Unlock exclusive SEO insights and tips</li>
                <li>• Gain priority access to new features</li>
                <li>• Build your SEO expertise systematically</li>
                <li>• Track your optimization journey</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-2">Quick Tips to Earn More</h4>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>• Complete daily website scans</li>
                <li>• Follow SEO checklist recommendations</li>
                <li>• Implement suggested improvements</li>
                <li>• Share your success stories</li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}