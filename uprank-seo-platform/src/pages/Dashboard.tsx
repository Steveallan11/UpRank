import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  TrendingUp, 
  TrendingDown, 
  Calendar, 
  Globe, 
  Users, 
  Target, 
  CheckCircle2, 
  AlertCircle, 
  Clock,
  Zap,
  BarChart3,
  Filter,
  Download,
  RefreshCw
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { toast } from 'sonner';

interface ScanHistoryItem {
  id: string;
  website_url: string;
  scan_type: string;
  health_score: number;
  social_media_score: number;
  business_info: any;
  created_at: string;
  scan_status: string;
  top_issues: any[];
  quick_wins: any[];
}

interface ProgressTask {
  id: string;
  task_title: string;
  task_description: string;
  completion_status: 'pending' | 'in_progress' | 'completed';
  progress_percentage: number;
  task_category: string;
  last_updated: string;
}

export default function Dashboard() {
  const [scanHistory, setScanHistory] = useState<ScanHistoryItem[]>([]);
  const [progressTasks, setProgressTasks] = useState<ProgressTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedScan, setSelectedScan] = useState<ScanHistoryItem | null>(null);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Get current user and load dashboard data
    const loadDashboardData = async () => {
      try {
        // Get authenticated user
        const { data: { user }, error: userError } = await supabase.auth.getUser();
        if (userError) throw userError;
        
        setUser(user);

        if (user) {
          // Load scan history
          const { data: scans, error: scansError } = await supabase
            .from('website_scans')
            .select('*')
            .eq('user_id', user.id)
            .order('created_at', { ascending: false })
            .limit(20);

          if (scansError) throw scansError;
          setScanHistory(scans || []);

          // Load progress tracking
          const { data: tasks, error: tasksError } = await supabase
            .from('scan_progress_tracking')
            .select('*')
            .eq('user_id', user.id)
            .order('last_updated', { ascending: false });

          if (tasksError) throw tasksError;
          setProgressTasks(tasks || []);
        }
      } catch (error: any) {
        console.error('Dashboard loading error:', error);
        toast.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-yellow-400';
    if (score >= 40) return 'text-orange-400';
    return 'text-red-400';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return 'bg-green-500/20 border-green-400/30';
    if (score >= 60) return 'bg-yellow-500/20 border-yellow-400/30';
    if (score >= 40) return 'bg-orange-500/20 border-orange-400/30';
    return 'bg-red-500/20 border-red-400/30';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-400';
      case 'in_progress': return 'text-yellow-400';
      case 'pending': return 'text-gray-400';
      default: return 'text-gray-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle2 className="h-4 w-4" />;
      case 'in_progress': return <Clock className="h-4 w-4" />;
      case 'pending': return <AlertCircle className="h-4 w-4" />;
      default: return <AlertCircle className="h-4 w-4" />;
    }
  };

  const filteredHistory = scanHistory.filter(scan => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'free') return scan.scan_type === 'free';
    if (selectedFilter === 'paid') return scan.scan_type === 'paid' || scan.scan_type === 'demo';
    return true;
  });

  const calculateTrend = () => {
    if (scanHistory.length < 2) return { trend: 'neutral', change: 0 };
    const latest = scanHistory[0]?.health_score || 0;
    const previous = scanHistory[1]?.health_score || 0;
    const change = latest - previous;
    return {
      trend: change > 0 ? 'up' : change < 0 ? 'down' : 'neutral',
      change: Math.abs(change)
    };
  };

  const overallStats = {
    totalScans: scanHistory.length,
    averageScore: scanHistory.length > 0 
      ? Math.round(scanHistory.reduce((acc, scan) => acc + (scan.health_score || 0), 0) / scanHistory.length)
      : 0,
    completedTasks: progressTasks.filter(task => task.completion_status === 'completed').length,
    pendingTasks: progressTasks.filter(task => task.completion_status === 'pending').length
  };

  const trendData = calculateTrend();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-black flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-black flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Please Sign In</h2>
          <p className="text-gray-400">You need to be logged in to view your dashboard.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-black">
      {/* Animated background elements */}
      <div className="fixed inset-0 opacity-5">
        <motion.div 
          className="absolute inset-0 bg-[linear-gradient(90deg,_transparent_24%,_rgba(120,119,198,0.03)_25%,_rgba(120,119,198,0.03)_26%,_transparent_27%,_transparent_74%,_rgba(120,119,198,0.03)_75%,_rgba(120,119,198,0.03)_76%,_transparent_77%,_transparent),_linear-gradient(0deg,_transparent_24%,_rgba(120,119,198,0.03)_25%,_rgba(120,119,198,0.03)_26%,_transparent_27%,_transparent_74%,_rgba(120,119,198,0.03)_75%,_rgba(120,119,198,0.03)_76%,_transparent_77%,_transparent)] bg-[length:40px_40px]"
          animate={{ backgroundPosition: ['0px 0px', '40px 40px'] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="relative z-10 p-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 mb-2">
            Mission Control Dashboard
          </h1>
          <p className="text-gray-400">Track your SEO progress and website optimization journey</p>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-cyan-500/30 rounded-xl p-6 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-2">
              <BarChart3 className="h-8 w-8 text-cyan-400" />
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: "spring" }}
                className="text-2xl font-bold text-cyan-400"
              >
                {overallStats.totalScans}
              </motion.span>
            </div>
            <h3 className="text-sm font-semibold text-gray-300">Total Scans</h3>
            <p className="text-xs text-gray-500">Websites analyzed</p>
          </div>

          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-purple-500/30 rounded-xl p-6 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-2">
              <Target className="h-8 w-8 text-purple-400" />
              <div className="flex items-center">
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.4, type: "spring" }}
                  className={`text-2xl font-bold ${getScoreColor(overallStats.averageScore)}`}
                >
                  {overallStats.averageScore}
                </motion.span>
                {trendData.trend !== 'neutral' && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 }}
                    className="ml-2"
                  >
                    {trendData.trend === 'up' ? (
                      <TrendingUp className="h-4 w-4 text-green-400" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-400" />
                    )}
                  </motion.div>
                )}
              </div>
            </div>
            <h3 className="text-sm font-semibold text-gray-300">Average Score</h3>
            <p className="text-xs text-gray-500">Overall performance</p>
          </div>

          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-green-500/30 rounded-xl p-6 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-2">
              <CheckCircle2 className="h-8 w-8 text-green-400" />
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: "spring" }}
                className="text-2xl font-bold text-green-400"
              >
                {overallStats.completedTasks}
              </motion.span>
            </div>
            <h3 className="text-sm font-semibold text-gray-300">Tasks Completed</h3>
            <p className="text-xs text-gray-500">Improvements implemented</p>
          </div>

          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-yellow-500/30 rounded-xl p-6 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-2">
              <Clock className="h-8 w-8 text-yellow-400" />
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.6, type: "spring" }}
                className="text-2xl font-bold text-yellow-400"
              >
                {overallStats.pendingTasks}
              </motion.span>
            </div>
            <h3 className="text-sm font-semibold text-gray-300">Pending Tasks</h3>
            <p className="text-xs text-gray-500">Awaiting implementation</p>
          </div>
        </motion.div>

        {/* Filters and Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-between mb-6"
        >
          <div className="flex items-center space-x-4">
            <Filter className="h-5 w-5 text-gray-400" />
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              className="bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-white focus:border-cyan-400 focus:outline-none"
            >
              <option value="all">All Scans</option>
              <option value="free">Free Scans</option>
              <option value="paid">Premium Scans</option>
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <button className="flex items-center space-x-2 bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white transition-colors">
              <Download className="h-4 w-4" />
              <span>Export</span>
            </button>
            <button className="flex items-center space-x-2 bg-cyan-600 hover:bg-cyan-700 rounded-lg px-4 py-2 text-white transition-colors">
              <RefreshCw className="h-4 w-4" />
              <span>Refresh</span>
            </button>
          </div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Scan History */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2"
          >
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <Calendar className="h-6 w-6 text-cyan-400 mr-2" />
              Scan History
            </h2>
            <div className="space-y-4">
              <AnimatePresence>
                {filteredHistory.map((scan, index) => (
                  <motion.div
                    key={scan.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 border border-gray-600/50 rounded-xl p-6 backdrop-blur-sm hover:border-cyan-400/50 transition-all duration-300 cursor-pointer"
                    onClick={() => setSelectedScan(scan)}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <Globe className="h-5 w-5 text-cyan-400" />
                        <div>
                          <h3 className="font-semibold text-white">
                            {scan.business_info?.name || new URL(scan.website_url).hostname}
                          </h3>
                          <p className="text-sm text-gray-400">{scan.website_url}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`text-xl font-bold ${getScoreColor(scan.health_score)}`}>
                          {scan.health_score}/100
                        </div>
                        <div className="text-xs text-gray-400">
                          {new Date(scan.created_at).toLocaleDateString()}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className={`p-3 rounded-lg border ${getScoreBgColor(scan.health_score)}`}>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-300">SEO Health</span>
                          <Zap className="h-4 w-4 text-cyan-400" />
                        </div>
                        <div className={`text-lg font-bold ${getScoreColor(scan.health_score)}`}>
                          {scan.health_score}%
                        </div>
                      </div>
                      <div className={`p-3 rounded-lg border ${getScoreBgColor(scan.social_media_score || 0)}`}>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-300">Social Media</span>
                          <Users className="h-4 w-4 text-purple-400" />
                        </div>
                        <div className={`text-lg font-bold ${getScoreColor(scan.social_media_score || 0)}`}>
                          {scan.social_media_score || 0}%
                        </div>
                      </div>
                    </div>

                    {scan.business_info && (
                      <div className="mt-4 flex items-center space-x-4 text-sm text-gray-400">
                        {scan.business_info.industry && (
                          <span className="bg-gray-700 px-2 py-1 rounded">
                            {scan.business_info.industry}
                          </span>
                        )}
                        {scan.business_info.location && (
                          <span className="bg-gray-700 px-2 py-1 rounded">
                            {scan.business_info.location}
                          </span>
                        )}
                        <span className={`px-2 py-1 rounded ${
                          scan.scan_type === 'paid' || scan.scan_type === 'demo' 
                            ? 'bg-purple-600 text-white' 
                            : 'bg-gray-600 text-gray-300'
                        }`}>
                          {scan.scan_type.toUpperCase()}
                        </span>
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>

              {filteredHistory.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-12"
                >
                  <div className="text-gray-400 mb-4">
                    <BarChart3 className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No scan history found</p>
                    <p className="text-sm">Start by scanning your first website!</p>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Progress Tracking Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <Target className="h-6 w-6 text-purple-400 mr-2" />
              Progress Tracking
            </h2>
            <div className="space-y-4">
              {progressTasks.slice(0, 8).map((task, index) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.05 }}
                  className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 border border-gray-600/50 rounded-lg p-4 backdrop-blur-sm"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-white text-sm">{task.task_title}</h3>
                    <div className={`flex items-center ${getStatusColor(task.completion_status)}`}>
                      {getStatusIcon(task.completion_status)}
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 mb-3">{task.task_description}</p>
                  
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-500">{task.task_category}</span>
                    <span className="text-xs font-semibold text-cyan-400">
                      {task.progress_percentage}%
                    </span>
                  </div>
                  
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <motion.div
                      className="bg-gradient-to-r from-cyan-400 to-purple-400 h-2 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${task.progress_percentage}%` }}
                      transition={{ delay: 0.7 + index * 0.05, duration: 0.8 }}
                    />
                  </div>
                  
                  <div className="text-xs text-gray-500 mt-2">
                    Updated {new Date(task.last_updated).toLocaleDateString()}
                  </div>
                </motion.div>
              ))}

              {progressTasks.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-8"
                >
                  <Target className="h-8 w-8 text-gray-400 mx-auto mb-2 opacity-50" />
                  <p className="text-gray-400 text-sm">No active tasks</p>
                  <p className="text-gray-500 text-xs">Complete a scan to get recommendations</p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}