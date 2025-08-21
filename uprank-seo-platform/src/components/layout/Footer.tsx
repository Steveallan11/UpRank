import React from 'react'
import { Link } from 'react-router-dom'
import { Gamepad2, Mail, Twitter, Linkedin, Heart, Zap, Award, FileText, Users, ShieldCheck } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-black/90 border-t border-electric-blue/20 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="relative">
                <Gamepad2 className="h-8 w-8 text-electric-blue group-hover:text-neon-lime transition-colors duration-300" />
                <div className="absolute inset-0 bg-electric-blue/20 rounded-full filter blur-xl group-hover:bg-neon-lime/30 transition-all duration-300" />
              </div>
              <span className="text-2xl font-display font-bold bg-gradient-to-r from-electric-blue to-cyber-purple bg-clip-text text-transparent">
                UpRank
              </span>
            </Link>
            <p className="text-gray-400 max-w-xs font-body">
              Climb Google without ads. We make SEO funny, simple, and actually effective.
            </p>
            <div className="flex space-x-4">
              <a 
                href="mailto:hello@uprank.com" 
                className="text-gray-400 hover:text-electric-blue transition-colors duration-300"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="text-gray-400 hover:text-electric-blue transition-colors duration-300"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="text-gray-400 hover:text-electric-blue transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-white font-display font-semibold mb-4 flex items-center">
              <Zap className="h-4 w-4 text-neon-lime mr-2" />
              Product
            </h3>
            <ul className="space-y-2 font-body">
              <li>
                <button 
                  onClick={() => document.getElementById('scan-widget')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-electric-blue transition-colors duration-300"
                >
                  Free Scan
                </button>
              </li>
              <li>
                <Link to="/pricing" className="text-gray-400 hover:text-electric-blue transition-colors duration-300">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-gray-400 hover:text-electric-blue transition-colors duration-300">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/features" className="text-gray-400 hover:text-electric-blue transition-colors duration-300">
                  Features
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-display font-semibold mb-4 flex items-center">
              <FileText className="h-4 w-4 text-neon-lime mr-2" />
              Resources
            </h3>
            <ul className="space-y-2 font-body">
              <li>
                <Link to="/blog" className="text-gray-400 hover:text-electric-blue transition-colors duration-300">
                  SEO Blog
                </Link>
              </li>
              <li>
                <Link to="/guides" className="text-gray-400 hover:text-electric-blue transition-colors duration-300">
                  Step-by-Step Guides
                </Link>
              </li>
              <li>
                <Link to="/case-studies" className="text-gray-400 hover:text-electric-blue transition-colors duration-300">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link to="/help" className="text-gray-400 hover:text-electric-blue transition-colors duration-300">
                  Help Center
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-display font-semibold mb-4 flex items-center">
              <Users className="h-4 w-4 text-neon-lime mr-2" />
              Company
            </h3>
            <ul className="space-y-2 font-body">
              <li>
                <Link to="/about" className="text-gray-400 hover:text-electric-blue transition-colors duration-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-electric-blue transition-colors duration-300">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-gray-400 hover:text-electric-blue transition-colors duration-300 flex items-center">
                  <ShieldCheck className="h-3 w-3 mr-1 text-electric-blue opacity-70" />
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-gray-400 hover:text-electric-blue transition-colors duration-300 flex items-center">
                  <ShieldCheck className="h-3 w-3 mr-1 text-electric-blue opacity-70" />
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-electric-blue/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm font-body">
              © {currentYear} UpRank. All rights reserved. Built with{' '}
              <Heart className="inline h-4 w-4 text-red-400" />{' '}
              by MiniMax Agent.
            </p>
            
            <div className="mt-4 md:mt-0 flex items-center">
              <Award className="h-4 w-4 text-electric-blue mr-2" />
              <p className="text-electric-blue text-sm italic font-display">
                "Making SEO less scary since 2024"
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}