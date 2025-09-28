'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Users, 
  TrendingUp, 
  Target, 
  BarChart3, 
  Brain,
  Calendar,
  Heart,
  MessageCircle,
  Share,
  Eye,
  Clock
} from 'lucide-react'
import toast from 'react-hot-toast'
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'

const mockAudienceData = {
  demographics: {
    ageGroups: [
      { name: '18-24', value: 35, color: '#3b82f6' },
      { name: '25-34', value: 40, color: '#10b981' },
      { name: '35-44', value: 20, color: '#f59e0b' },
      { name: '45+', value: 5, color: '#ef4444' }
    ],
    gender: [
      { name: 'Female', value: 60, color: '#ec4899' },
      { name: 'Male', value: 35, color: '#3b82f6' },
      { name: 'Other', value: 5, color: '#8b5cf6' }
    ],
    interests: [
      { name: 'Technology', value: 45 },
      { name: 'Lifestyle', value: 30 },
      { name: 'Fashion', value: 25 },
      { name: 'Travel', value: 20 },
      { name: 'Food', value: 15 }
    ]
  },
  engagement: {
    bestTimes: [
      { hour: '9 AM', engagement: 85 },
      { hour: '12 PM', engagement: 95 },
      { hour: '3 PM', engagement: 70 },
      { hour: '6 PM', engagement: 90 },
      { hour: '9 PM', engagement: 80 }
    ],
    contentTypes: [
      { type: 'Images', engagement: 95 },
      { type: 'Videos', engagement: 88 },
      { type: 'Text', engagement: 65 },
      { type: 'Stories', engagement: 75 }
    ]
  },
  insights: [
    {
      type: 'demographic',
      title: 'Young Adult Focus',
      description: '75% of your audience is between 18-34 years old',
      impact: 'high',
      recommendation: 'Create content that resonates with millennials and Gen Z'
    },
    {
      type: 'engagement',
      title: 'Peak Activity Times',
      description: 'Your audience is most active at 12 PM and 6 PM',
      impact: 'medium',
      recommendation: 'Schedule posts during these peak hours for maximum reach'
    },
    {
      type: 'content',
      title: 'Visual Content Preference',
      description: 'Images and videos perform 40% better than text posts',
      impact: 'high',
      recommendation: 'Focus on creating more visual content and short videos'
    },
    {
      type: 'trending',
      title: 'Tech-Savvy Audience',
      description: '45% of your audience is interested in technology',
      impact: 'medium',
      recommendation: 'Include tech-related content and trending topics'
    }
  ]
}

export default function AudienceAnalysis() {
  const [selectedMetric, setSelectedMetric] = useState('demographics')
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleAnalyze = async () => {
    setIsAnalyzing(true)
    try {
      const response = await fetch('/api/gemini/audience', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          platforms: ['instagram', 'tiktok', 'youtube', 'twitter'],
          contentData: {
            totalPosts: 24,
            avgEngagement: 85,
            topContent: ['Visual posts', 'Short videos', 'Trending topics']
          },
          userProfile: {
            industry: 'Technology',
            targetAudience: 'Young professionals',
            contentGoals: 'Brand awareness and engagement'
          }
        })
      })

      if (response.ok) {
        const data = await response.json()
        if (data.success) {
          // Update the mock data with AI insights
          console.log('AI Analysis Complete:', data.data)
          toast.success('AI audience analysis completed!')
        }
      }
    } catch (error) {
      console.error('Analysis error:', error)
      toast.error('Failed to analyze audience. Using demo data.')
    } finally {
      setIsAnalyzing(false)
    }
  }

  const metrics = [
    { id: 'demographics', label: 'Demographics', icon: Users },
    { id: 'engagement', label: 'Engagement', icon: TrendingUp },
    { id: 'content', label: 'Content Performance', icon: BarChart3 },
    { id: 'insights', label: 'AI Insights', icon: Brain }
  ]

  const renderContent = () => {
    switch (selectedMetric) {
      case 'demographics':
        return <DemographicsView data={mockAudienceData.demographics} />
      case 'engagement':
        return <EngagementView data={mockAudienceData.engagement} />
      case 'content':
        return <ContentPerformanceView data={mockAudienceData.engagement.contentTypes} />
      case 'insights':
        return <InsightsView insights={mockAudienceData.insights} />
      default:
        return <DemographicsView data={mockAudienceData.demographics} />
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Audience Analysis</h2>
          <p className="text-gray-600">AI-powered insights about your audience and content performance</p>
        </div>
        <button
          onClick={handleAnalyze}
          disabled={isAnalyzing}
          className="btn-primary disabled:opacity-50"
        >
          {isAnalyzing ? (
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Analyzing...
            </div>
          ) : (
            <div className="flex items-center">
              <Brain className="w-4 h-4 mr-2" />
              Analyze Audience
            </div>
          )}
        </button>
      </div>

      {/* Metric Tabs */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
        {metrics.map((metric) => {
          const Icon = metric.icon
          return (
            <button
              key={metric.id}
              onClick={() => setSelectedMetric(metric.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
                selectedMetric === metric.id
                  ? 'bg-white text-primary-700 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="font-medium">{metric.label}</span>
            </button>
          )
        })}
      </div>

      {/* Content */}
      <motion.div
        key={selectedMetric}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {renderContent()}
      </motion.div>
    </div>
  )
}

function DemographicsView({ data }: { data: any }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Age Distribution</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data.ageGroups}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {data.ageGroups.map((entry: any, index: number) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Gender Distribution</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data.gender}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {data.gender.map((entry: any, index: number) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="lg:col-span-2 card">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Top Interests</h3>
        <div className="space-y-3">
          {data.interests.map((interest: any, index: number) => (
            <div key={index} className="flex items-center justify-between">
              <span className="font-medium text-gray-900">{interest.name}</span>
              <div className="flex items-center space-x-3">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-600 h-2 rounded-full"
                    style={{ width: `${interest.value}%` }}
                  ></div>
                </div>
                <span className="text-sm text-gray-600">{interest.value}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function EngagementView({ data }: { data: any }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Best Posting Times</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.bestTimes}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="engagement" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Content Type Performance</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.contentTypes}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="type" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="engagement" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

function ContentPerformanceView({ data }: { data: any }) {
  return (
    <div className="space-y-6">
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Content Performance Metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="p-3 bg-blue-100 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
              <Eye className="w-8 h-8 text-blue-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">12.5K</p>
            <p className="text-sm text-gray-600">Total Views</p>
          </div>
          <div className="text-center">
            <div className="p-3 bg-green-100 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
              <Heart className="w-8 h-8 text-green-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">2.3K</p>
            <p className="text-sm text-gray-600">Likes</p>
          </div>
          <div className="text-center">
            <div className="p-3 bg-purple-100 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
              <MessageCircle className="w-8 h-8 text-purple-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">456</p>
            <p className="text-sm text-gray-600">Comments</p>
          </div>
          <div className="text-center">
            <div className="p-3 bg-orange-100 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
              <Share className="w-8 h-8 text-orange-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">189</p>
            <p className="text-sm text-gray-600">Shares</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function InsightsView({ insights }: { insights: any[] }) {
  return (
    <div className="space-y-6">
      {insights.map((insight, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
          className="card"
        >
          <div className="flex items-start space-x-4">
            <div className={`p-3 rounded-lg ${
              insight.impact === 'high' ? 'bg-red-100' :
              insight.impact === 'medium' ? 'bg-yellow-100' : 'bg-blue-100'
            }`}>
              <Brain className={`w-6 h-6 ${
                insight.impact === 'high' ? 'text-red-600' :
                insight.impact === 'medium' ? 'text-yellow-600' : 'text-blue-600'
              }`} />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{insight.title}</h3>
              <p className="text-gray-600 mb-3">{insight.description}</p>
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-sm font-medium text-gray-900 mb-1">AI Recommendation:</p>
                <p className="text-sm text-gray-700">{insight.recommendation}</p>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
