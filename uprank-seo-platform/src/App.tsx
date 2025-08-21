import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { Toaster } from 'sonner'

// Pages
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Dashboard'
import AdminPanel from './pages/AdminPanel'
import BlogPage from './pages/BlogPage'
import BlogPost from './pages/BlogPost'
import AuthCallback from './pages/AuthCallback'
import ScanResults from './pages/ScanResults'

// Layout
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 cyber-grid">
          <Navbar />
          
          <main className="relative">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/admin" element={<AdminPanel />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/auth/callback" element={<AuthCallback />} />
              <Route path="/scan/:scanId" element={<ScanResults />} />
            </Routes>
          </main>
          
          <Footer />
          
          <Toaster 
            position="top-right"
            theme="dark"
            toastOptions={{
              style: {
                background: 'rgba(15, 23, 42, 0.8)',
                border: '1px solid rgba(34, 211, 238, 0.3)',
                color: '#f1f5f9',
              },
            }}
          />
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App