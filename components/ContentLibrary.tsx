'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Search, 
  Filter, 
  Grid, 
  List, 
  Download, 
  Share, 
  Edit, 
  Trash2,
  FileText,
  Image,
  Video,
  Music,
  Calendar,
  Eye,
  Heart,
  MessageCircle
} from 'lucide-react'

interface ContentItem {
  id: string
  title: string
  type: 'text' | 'image' | 'video' | 'music'
  content: string
  platforms: string[]
  createdAt: string
  status: 'draft' | 'published' | 'scheduled'
  metrics?: {
    views: number
    likes: number
    comments: number
    shares: number
  }
}

const mockContent: ContentItem[] = [
  {
    id: '1',
    title: 'Motivational Monday Post',
    type: 'text',
    content: 'Start your week with positive energy! 💪 #MondayMotivation #Success',
    platforms: ['instagram', 'twitter'],
    createdAt: '2024-01-20T10:00:00',
    status: 'published',
    metrics: {
      views: 1250,
      likes: 89,
      comments: 12,
      shares: 5
    }
  },
  {
    id: '2',
    title: 'Product Launch Video',
    type: 'video',
    content: 'Excited to announce our new AI-powered feature! 🚀',
    platforms: ['youtube', 'instagram'],
    createdAt: '2024-01-19T15:00:00',
    status: 'scheduled',
    metrics: {
      views: 0,
      likes: 0,
      comments: 0,
      shares: 0
    }
  },
  {
    id: '3',
    title: 'Behind the Scenes Image',
    type: 'image',
    content: 'Take a peek at our creative process! ✨',
    platforms: ['instagram'],
    createdAt: '2024-01-18T18:00:00',
    status: 'published',
    metrics: {
      views: 890,
      likes: 67,
      comments: 8,
      shares: 3
    }
  },
  {
    id: '4',
    title: 'Background Music Track',
    type: 'music',
    content: 'Upbeat electronic track for social media content',
    platforms: ['tiktok', 'instagram'],
    createdAt: '2024-01-17T12:00:00',
    status: 'draft',
    metrics: {
      views: 0,
      likes: 0,
      comments: 0,
      shares: 0
    }
  }
]

export default function ContentLibrary() {
  const [content, setContent] = useState<ContentItem[]>(mockContent)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState<string>('all')
  const [filterStatus, setFilterStatus] = useState<string>('all')

  const filteredContent = content.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.content.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === 'all' || item.type === filterType
    const matchesStatus = filterStatus === 'all' || item.status === filterStatus
    
    return matchesSearch && matchesType && matchesStatus
  })

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'text':
        return FileText
      case 'image':
        return Image
      case 'video':
        return Video
      case 'music':
        return Music
      default:
        return FileText
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published':
        return 'bg-green-100 text-green-800'
      case 'scheduled':
        return 'bg-blue-100 text-blue-800'
      case 'draft':
        return 'bg-gray-100 text-gray-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const handleDelete = (id: string) => {
    setContent(prev => prev.filter(item => item.id !== id))
  }

  const handleDownload = (item: ContentItem) => {
    // Simulate download
    console.log('Downloading:', item.title)
  }

  const handleShare = (item: ContentItem) => {
    // Simulate share
    console.log('Sharing:', item.title)
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Content Library</h2>
        <p className="text-gray-600">Manage and organize your generated content</p>
      </div>

      {/* Filters and Search */}
      <div className="card">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search content..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10 w-64"
              />
            </div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="input-field w-32"
            >
              <option value="all">All Types</option>
              <option value="text">Text</option>
              <option value="image">Image</option>
              <option value="video">Video</option>
              <option value="music">Music</option>
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="input-field w-32"
            >
              <option value="all">All Status</option>
              <option value="draft">Draft</option>
              <option value="scheduled">Scheduled</option>
              <option value="published">Published</option>
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-primary-100 text-primary-700' : 'text-gray-600'}`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-primary-100 text-primary-700' : 'text-gray-600'}`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Content Grid/List */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredContent.map((item, index) => {
            const TypeIcon = getTypeIcon(item.type)
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="content-card"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-gray-100 rounded-lg">
                      <TypeIcon className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{item.title}</h3>
                      <p className="text-sm text-gray-600">{item.type}</p>
                    </div>
                  </div>
                  <div className="flex space-x-1">
                    <button
                      onClick={() => handleDownload(item)}
                      className="p-1 text-gray-600 hover:text-gray-900 transition-colors"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleShare(item)}
                      className="p-1 text-gray-600 hover:text-gray-900 transition-colors"
                    >
                      <Share className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-1 text-gray-600 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <p className="text-sm text-gray-700 mb-4 line-clamp-2">{item.content}</p>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">Status</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                      {item.status}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-gray-500">Platforms:</span>
                    <div className="flex space-x-1">
                      {item.platforms.map((platform) => (
                        <span key={platform} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                          {platform}
                        </span>
                      ))}
                    </div>
                  </div>

                  {item.metrics && item.status === 'published' && (
                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gray-200">
                      <div className="flex items-center space-x-1">
                        <Eye className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-600">{item.metrics.views}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Heart className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-600">{item.metrics.likes}</span>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredContent.map((item, index) => {
            const TypeIcon = getTypeIcon(item.type)
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="card"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-gray-100 rounded-lg">
                      <TypeIcon className="w-6 h-6 text-gray-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{item.title}</h3>
                      <p className="text-sm text-gray-600">{item.content}</p>
                      <div className="flex items-center space-x-4 mt-2">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-600">
                            {new Date(item.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          {item.platforms.map((platform) => (
                            <span key={platform} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                              {platform}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(item.status)}`}>
                      {item.status}
                    </span>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleDownload(item)}
                        className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleShare(item)}
                        className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
                      >
                        <Share className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="p-2 text-gray-600 hover:text-red-600 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      )}

      {filteredContent.length === 0 && (
        <div className="text-center py-12">
          <div className="p-4 bg-gray-100 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <FileText className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No content found</h3>
          <p className="text-gray-600">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  )
}
