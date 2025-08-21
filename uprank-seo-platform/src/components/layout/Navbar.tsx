import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, Gamepad2, User, LogOut, Settings, Trophy, ChevronUp } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import AuthModal from '../auth/AuthModal'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const { user, profile, signOut } = useAuth()

  const handleSignOut = async () => {
    try {
      await signOut()
      setShowUserMenu(false)
    } catch (error) {
      console.error('Error signing out:', error)
    }
  }

  return (
    <>
      <nav className="relative z-50 bg-black/80 backdrop-blur-md border-b border-electric-blue/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Link to="/" className="flex items-center space-x-2 group">
                <div className="relative">
                  <Gamepad2 className="h-8 w-8 text-electric-blue group-hover:text-neon-lime transition-colors duration-300" />
                  <div className="absolute inset-0 bg-electric-blue/20 rounded-full filter blur-xl group-hover:bg-neon-lime/30 transition-all duration-300" />
                </div>
                <span className="text-2xl font-display font-bold bg-gradient-to-r from-electric-blue to-cyber-purple bg-clip-text text-transparent">
                  UpRank
                </span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <Link 
                to="/blog" 
                className="text-gray-300 hover:text-electric-blue transition-colors duration-300 font-medium"
              >
                SEO Tips
              </Link>
              
              {user ? (
                <div className="flex items-center space-x-4">
                  <Link 
                    to="/dashboard"
                    className="text-gray-300 hover:text-electric-blue transition-colors duration-300 font-medium flex items-center"
                  >
                    <Trophy className="h-4 w-4 mr-1.5 text-neon-lime" />
                    Dashboard
                  </Link>
                  
                  {/* User Menu */}
                  <div className="relative">
                    <button
                      onClick={() => setShowUserMenu(!showUserMenu)}
                      className="flex items-center space-x-2 text-gray-300 hover:text-electric-blue transition-colors duration-300"
                    >
                      <div className="w-8 h-8 bg-gradient-to-r from-electric-blue to-cyber-purple rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(0,240,255,0.5)]">
                        <User className="h-4 w-4 text-white" />
                      </div>
                      <span className="text-sm font-medium">
                        {profile?.level_name || 'Rookie'}
                      </span>
                      <ChevronUp className={`h-4 w-4 transition-transform duration-300 ${showUserMenu ? 'rotate-180' : ''}`} />
                    </button>
                    
                    <AnimatePresence>
                      {showUserMenu && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="absolute right-0 mt-2 w-48 glass-card rounded-lg shadow-[0_0_20px_rgba(0,240,255,0.3)] py-1"
                        >
                          <div className="px-4 py-2 border-b border-electric-blue/20">
                            <p className="text-sm font-medium text-white">
                              {profile?.full_name || 'User'}
                            </p>
                            <div className="flex items-center">
                              <p className="text-xs text-electric-blue font-semibold">
                                {profile?.gamification_points || 0} XP
                              </p>
                              {profile?.gamification_points >= 100 && (
                                <span className="ml-2 px-1.5 py-0.5 text-[10px] bg-neon-lime/20 text-neon-lime rounded">
                                  LEVEL {Math.floor((profile?.gamification_points || 0) / 100) + 1}
                                </span>
                              )}
                            </div>
                          </div>
                          
                          <Link
                            to="/dashboard"
                            className="flex items-center px-4 py-2 text-sm text-gray-300 hover:text-electric-blue hover:bg-black/30 transition-colors duration-200"
                            onClick={() => setShowUserMenu(false)}
                          >
                            <Settings className="h-4 w-4 mr-2" />
                            Settings
                          </Link>
                          
                          <button
                            onClick={handleSignOut}
                            className="flex items-center w-full px-4 py-2 text-sm text-gray-300 hover:text-red-400 hover:bg-black/30 transition-colors duration-200"
                          >
                            <LogOut className="h-4 w-4 mr-2" />
                            Sign Out
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="arcade-btn"
                >
                  Get Started
                </button>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-300 hover:text-electric-blue transition-colors duration-300"
              >
                {isOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-black/95 backdrop-blur-md border-t border-electric-blue/20"
            >
              <div className="px-2 pt-2 pb-3 space-y-1">
                <Link
                  to="/blog"
                  className="block px-3 py-2 text-gray-300 hover:text-electric-blue transition-colors duration-300"
                  onClick={() => setIsOpen(false)}
                >
                  SEO Tips
                </Link>
                
                {user ? (
                  <>
                    <Link
                      to="/dashboard"
                      className="block px-3 py-2 text-gray-300 hover:text-electric-blue transition-colors duration-300 flex items-center"
                      onClick={() => setIsOpen(false)}
                    >
                      <Trophy className="h-4 w-4 mr-1.5 text-neon-lime" />
                      Dashboard
                    </Link>
                    <button
                      onClick={handleSignOut}
                      className="block w-full text-left px-3 py-2 text-gray-300 hover:text-red-400 transition-colors duration-300"
                    >
                      Sign Out
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => {
                      setShowAuthModal(true)
                      setIsOpen(false)
                    }}
                    className="block w-full text-left px-3 py-2 arcade-btn"
                  >
                    Get Started
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Auth Modal */}
      <AuthModal 
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />
    </>
  )
}