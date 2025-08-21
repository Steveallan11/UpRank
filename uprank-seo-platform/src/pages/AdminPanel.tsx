import React from 'react'
import { useAuth } from '../contexts/AuthContext'
import { Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Users, FileText, BarChart3, Settings, Shield } from 'lucide-react'

export default function AdminPanel() {
  const { user, profile } = useAuth()

  // Basic admin check - in a real app, you'd have proper role-based access
  if (!user || profile?.subscription_tier !== 'pro') {
    return <Navigate to="/dashboard" replace />
  }

  const stats = {
    totalUsers: 1247,
    totalScans: 5689,
    totalPosts: 12,
    conversionRate: 8.3
  }

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-2">
            Admin Dashboard
          </h1>
          <p className="text-gray-300 text-lg">
            Mission control for UpRank operations
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          <div className="glass-card p-6 rounded-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <Users className="h-6 w-6 text-blue-400" />
              </div>
              <span className="text-2xl font-bold text-white">{stats.totalUsers}</span>
            </div>
            <h3 className="text-gray-300 font-medium">Total Users</h3>
          </div>

          <div className="glass-card p-6 rounded-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                <BarChart3 className="h-6 w-6 text-green-400" />
              </div>
              <span className="text-2xl font-bold text-white">{stats.totalScans}</span>
            </div>
            <h3 className="text-gray-300 font-medium">Website Scans</h3>
          </div>

          <div className="glass-card p-6 rounded-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <FileText className="h-6 w-6 text-purple-400" />
              </div>
              <span className="text-2xl font-bold text-white">{stats.totalPosts}</span>
            </div>
            <h3 className="text-gray-300 font-medium">Blog Posts</h3>
          </div>

          <div className="glass-card p-6 rounded-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center">
                <Shield className="h-6 w-6 text-orange-400" />
              </div>
              <span className="text-2xl font-bold text-white">{stats.conversionRate}%</span>
            </div>
            <h3 className="text-gray-300 font-medium">Conversion Rate</h3>
          </div>
        </motion.div>

        {/* Admin Sections */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* User Management */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-6 rounded-xl"
          >
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <Users className="h-6 w-6 text-blue-400 mr-2" />
              User Management
            </h3>
            <p className="text-gray-300 mb-4">
              Manage user accounts, subscriptions, and access levels.
            </p>
            <button className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors">
              Manage Users
            </button>
          </motion.div>

          {/* Content Management */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-6 rounded-xl"
          >
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <FileText className="h-6 w-6 text-purple-400 mr-2" />
              Content Management
            </h3>
            <p className="text-gray-300 mb-4">
              Create, edit, and manage blog posts and website content.
            </p>
            <button className="w-full py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg transition-colors">
              Manage Content
            </button>
          </motion.div>

          {/* Analytics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-6 rounded-xl"
          >
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <BarChart3 className="h-6 w-6 text-green-400 mr-2" />
              Analytics Dashboard
            </h3>
            <p className="text-gray-300 mb-4">
              View detailed analytics, conversion rates, and performance metrics.
            </p>
            <button className="w-full py-2 bg-green-600 hover:bg-green-500 text-white rounded-lg transition-colors">
              View Analytics
            </button>
          </motion.div>

          {/* System Settings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="glass-card p-6 rounded-xl"
          >
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <Settings className="h-6 w-6 text-orange-400 mr-2" />
              System Settings
            </h3>
            <p className="text-gray-300 mb-4">
              Configure system settings, API keys, and platform preferences.
            </p>
            <button className="w-full py-2 bg-orange-600 hover:bg-orange-500 text-white rounded-lg transition-colors">
              System Settings
            </button>
          </motion.div>
        </div>

        {/* Coming Soon Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-card p-8 rounded-xl text-center mt-8"
        >
          <h3 className="text-2xl font-bold text-white mb-4">
            Admin Features Coming Soon
          </h3>
          <p className="text-gray-300">
            Full admin functionality will be available in the next update. 
            This includes user management, content editing, analytics dashboards, and system configuration.
          </p>
        </motion.div>
      </div>
    </div>
  )
}