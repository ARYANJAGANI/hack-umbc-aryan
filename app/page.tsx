'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Brain, Users, Calendar, Music, Image, Video, Zap } from 'lucide-react'
import LoginForm from '@/components/LoginForm'
import Dashboard from '@/components/Dashboard'

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [user, setUser] = useState(null)

  const handleLogin = (userData: any) => {
    setUser(userData)
    setIsLoggedIn(true)
  }

  const handleLogout = () => {
    setUser(null)
    setIsLoggedIn(false)
  }

  if (isLoggedIn) {
    return <Dashboard user={user} onLogout={handleLogout} />
  }

  return (
    <div className="min-h-screen gradient-bg">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                AI-Powered
                <span className="text-gradient block">Content Generator</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                Create engaging social media content with AI. Generate posts, analyze your audience, 
                and schedule across platforms with intelligent automation.
              </p>
            </motion.div>

            {/* Feature Cards */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
            >
              <div className="card text-center">
                <div className="p-3 bg-primary-100 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Brain className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">AI Content Creation</h3>
                <p className="text-gray-600">Generate engaging posts, captions, and content ideas using advanced AI</p>
              </div>

              <div className="card text-center">
                <div className="p-3 bg-success-100 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Users className="w-8 h-8 text-success-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Audience Analysis</h3>
                <p className="text-gray-600">Understand your audience and get personalized content recommendations</p>
              </div>

              <div className="card text-center">
                <div className="p-3 bg-warning-100 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Calendar className="w-8 h-8 text-warning-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Smart Scheduling</h3>
                <p className="text-gray-600">Automate posting across Instagram, TikTok, YouTube, and more</p>
              </div>

              <div className="card text-center">
                <div className="p-3 bg-purple-100 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Music className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">AI Music Generation</h3>
                <p className="text-gray-600">Create custom background music and audio content for your posts</p>
              </div>

              <div className="card text-center">
                <div className="p-3 bg-pink-100 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Image className="w-8 h-8 text-pink-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Visual Content</h3>
                <p className="text-gray-600">Generate images, graphics, and visual content for your social media</p>
              </div>

              <div className="card text-center">
                <div className="p-3 bg-red-100 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Video className="w-8 h-8 text-red-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Video Creation</h3>
                <p className="text-gray-600">Create engaging video content with AI-powered editing and effects</p>
              </div>
            </motion.div>

            {/* Platform Support */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mb-12"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Supported Platforms</h2>
              <div className="flex flex-wrap justify-center gap-4">
                <div className="flex items-center space-x-2 bg-instagram-500 text-white px-4 py-2 rounded-lg">
                  <span className="font-semibold">Instagram</span>
                </div>
                <div className="flex items-center space-x-2 bg-tiktok-500 text-white px-4 py-2 rounded-lg">
                  <span className="font-semibold">TikTok</span>
                </div>
                <div className="flex items-center space-x-2 bg-youtube-500 text-white px-4 py-2 rounded-lg">
                  <span className="font-semibold">YouTube</span>
                </div>
                <div className="flex items-center space-x-2 bg-twitter-500 text-white px-4 py-2 rounded-lg">
                  <span className="font-semibold">Twitter</span>
                </div>
                <div className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg">
                  <span className="font-semibold">LinkedIn</span>
                </div>
              </div>
            </motion.div>

            {/* Login Form */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="max-w-md mx-auto"
            >
              <LoginForm onLogin={handleLogin} />
            </motion.div>
          </div>
        </div>

        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-20 h-20 bg-primary-200 rounded-full opacity-20 animate-pulse-slow"></div>
          <div className="absolute top-40 right-20 w-32 h-32 bg-purple-200 rounded-full opacity-20 animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-pink-200 rounded-full opacity-20 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        </div>
      </div>
    </div>
  )
}
