import React from 'react';
import { motion } from 'framer-motion';
import { SocialMediaReport as SocialMediaReportType } from '../../types/scanResult';

interface SocialMediaReportProps {
  socialMediaReport: SocialMediaReportType;
}

export const SocialMediaReport: React.FC<SocialMediaReportProps> = ({ socialMediaReport }) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-yellow-400';
    if (score >= 40) return 'text-orange-400';
    return 'text-red-400';
  };

  const getScoreGrade = (score: number) => {
    if (score >= 90) return 'LEGENDARY';
    if (score >= 80) return 'EPIC';
    if (score >= 70) return 'RARE';
    if (score >= 60) return 'UNCOMMON';
    if (score >= 40) return 'COMMON';
    return 'BASIC';
  };

  const renderProgressBar = (score: number) => {
    return (
      <div className="relative w-full h-6 bg-gray-900 rounded-lg border border-cyan-500 overflow-hidden">
        <motion.div 
          className={`h-full transition-all duration-1000 bg-gradient-to-r ${
            score >= 80 ? 'from-green-400 to-green-600' :
            score >= 60 ? 'from-yellow-400 to-yellow-600' :
            score >= 40 ? 'from-orange-400 to-orange-600' :
            'from-red-400 to-red-600'
          }`}
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
        {/* Animated scan line */}
        <motion.div 
          className="absolute top-0 bottom-0 w-1 bg-white shadow-lg shadow-white/50"
          animate={{ x: [0, '100%'] }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />
      </div>
    );
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="social-media-report bg-gradient-to-br from-gray-900 via-purple-900/20 to-black border border-purple-500 rounded-xl p-6 mb-6 shadow-2xl shadow-purple-500/20 relative overflow-hidden"
    >
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(120,119,198,0.1),_transparent_50%)]" />
        <motion.div 
          className="absolute inset-0 bg-[linear-gradient(90deg,_transparent_24%,_rgba(120,119,198,0.05)_25%,_rgba(120,119,198,0.05)_26%,_transparent_27%,_transparent_74%,_rgba(120,119,198,0.05)_75%,_rgba(120,119,198,0.05)_76%,_transparent_77%,_transparent),_linear-gradient(0deg,_transparent_24%,_rgba(120,119,198,0.05)_25%,_rgba(120,119,198,0.05)_26%,_transparent_27%,_transparent_74%,_rgba(120,119,198,0.05)_75%,_rgba(120,119,198,0.05)_76%,_transparent_77%,_transparent)] bg-[length:20px_20px]"
          animate={{ backgroundPosition: ['0px 0px', '20px 20px'] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Header */}
      <div className="flex items-center justify-between mb-8 relative z-10">
        <motion.h2 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 flex items-center"
        >
          <motion.span 
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="mr-3 text-cyan-400"
          >
            ⚡
          </motion.span>
          Social Media Power Matrix
        </motion.h2>
        <div className="text-right">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
            className={`text-4xl font-bold ${getScoreColor(socialMediaReport.score)}`}
          >
            {socialMediaReport.score}/100
          </motion.div>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className={`text-sm font-semibold ${getScoreColor(socialMediaReport.score)} uppercase tracking-wide`}
          >
            {getScoreGrade(socialMediaReport.score)}
          </motion.div>
        </div>
      </div>

      {/* Enhanced Score Bar */}
      <div className="mb-8 relative z-10">
        <div className="flex justify-between text-sm text-gray-400 mb-3">
          <span className="font-semibold">Power Level Analysis</span>
          <span>{socialMediaReport.score}% Digital Influence</span>
        </div>
        {renderProgressBar(socialMediaReport.score)}
        <div className="flex justify-between text-xs text-gray-500 mt-2">
          <span>Basic</span>
          <span>Advanced</span>
          <span>Elite</span>
        </div>
      </div>

      {/* Enhanced Analysis Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mb-8 relative z-10"
      >
        <h3 className="text-xl font-semibold text-cyan-400 mb-4 flex items-center">
          <motion.span 
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-3 h-3 bg-cyan-400 rounded-full mr-3"
          />
          Neural Network Analysis
        </h3>
        <div className="bg-gray-800/60 border border-cyan-500/30 rounded-lg p-6 backdrop-blur-sm relative overflow-hidden">
          {/* Animated particles */}
          <div className="absolute inset-0">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-cyan-400 rounded-full"
                animate={{
                  x: [0, 100, 200, 300, 400],
                  y: [i * 20, i * 20 + 50, i * 20 - 30, i * 20 + 20, i * 20],
                  opacity: [0, 1, 1, 1, 0]
                }}
                transition={{ duration: 4, repeat: Infinity, delay: i * 0.8 }}
              />
            ))}
          </div>
          <p className="text-gray-300 leading-relaxed relative z-10">{socialMediaReport.analysis}</p>
        </div>
      </motion.div>

      {/* Enhanced Actionable Fixes */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mb-8 relative z-10"
      >
        <h3 className="text-xl font-semibold text-pink-400 mb-4 flex items-center">
          <motion.span 
            animate={{ rotateY: [0, 180, 360] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="w-3 h-3 bg-pink-400 rounded-full mr-3"
          />
          Power-Up Protocols
        </h3>
        <div className="space-y-4">
          {socialMediaReport.fixes.map((fix, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + index * 0.1 }}
              className="bg-gradient-to-r from-purple-900/40 to-pink-900/40 border border-pink-500/30 rounded-lg p-5 relative overflow-hidden group hover:border-pink-400/50 transition-all duration-300"
            >
              {/* Hover glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-pink-400/10 to-purple-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="flex items-start relative z-10">
                <motion.div 
                  className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full flex items-center justify-center text-sm font-bold text-black mr-4 mt-1"
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.3 }}
                >
                  {index + 1}
                </motion.div>
                <p className="text-gray-300 leading-relaxed">{fix}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Enhanced Examples Section */}
      {socialMediaReport.examples && socialMediaReport.examples.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="relative z-10"
        >
          <h3 className="text-xl font-semibold text-green-400 mb-4 flex items-center">
            <motion.span 
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-3 h-3 bg-green-400 rounded-full mr-3"
            />
            Combat Training Examples
          </h3>
          <div className="space-y-3">
            {socialMediaReport.examples.map((example, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + index * 0.1 }}
                className="bg-gray-800/60 border border-green-500/30 rounded-lg p-4 relative overflow-hidden group hover:border-green-400/50 transition-all duration-300"
              >
                {/* Code-like styling effect */}
                <div className="absolute top-2 left-2 flex space-x-1">
                  <div className="w-2 h-2 bg-red-400 rounded-full" />
                  <div className="w-2 h-2 bg-yellow-400 rounded-full" />
                  <div className="w-2 h-2 bg-green-400 rounded-full" />
                </div>
                <p className="text-gray-300 text-sm font-mono pt-4 leading-relaxed">{example}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Futuristic corner decorations */}
      <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-cyan-400 opacity-50" />
      <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-purple-400 opacity-50" />
      
      {/* Scanning line animation */}
      <motion.div 
        className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
        animate={{ x: ['-100%', '100%'] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
      />
    </motion.div>
  );
};

export default SocialMediaReport;