'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Calendar, 
  Clock, 
  Plus, 
  Edit, 
  Trash2, 
  Play,
  Pause,
  CheckCircle,
  AlertCircle,
  Instagram,
  Music,
  Youtube,
  Twitter,
  Linkedin
} from 'lucide-react'
import toast from 'react-hot-toast'

interface SchedulingPanelProps {
  platforms: string[]
}

interface ScheduledPost {
  id: string
  title: string
  content: string
  platforms: string[]
  scheduledTime: string
  status: 'draft' | 'scheduled' | 'published' | 'failed'
  contentType: 'text' | 'image' | 'video' | 'music'
}

const platformIcons = {
  instagram: Instagram,
  tiktok: Music,
  youtube: Youtube,
  twitter: Twitter,
  linkedin: Linkedin
}

const mockScheduledPosts: ScheduledPost[] = [
  {
    id: '1',
    title: 'Motivational Monday Post',
    content: 'Start your week with positive energy! 💪 #MondayMotivation #Success',
    platforms: ['instagram', 'twitter'],
    scheduledTime: '2024-01-22T09:00:00',
    status: 'scheduled',
    contentType: 'text'
  },
  {
    id: '2',
    title: 'Product Launch Video',
    content: 'Excited to announce our new AI-powered feature! 🚀',
    platforms: ['youtube', 'instagram'],
    scheduledTime: '2024-01-23T15:00:00',
    status: 'scheduled',
    contentType: 'video'
  },
  {
    id: '3',
    title: 'Behind the Scenes',
    content: 'Take a peek at our creative process! ✨',
    platforms: ['instagram'],
    scheduledTime: '2024-01-21T18:00:00',
    status: 'published',
    contentType: 'image'
  }
]

export default function SchedulingPanel({ platforms }: SchedulingPanelProps) {
  const [posts, setPosts] = useState<ScheduledPost[]>(mockScheduledPosts)
  const [showAddModal, setShowAddModal] = useState(false)
  const [selectedPost, setSelectedPost] = useState<ScheduledPost | null>(null)

  const handleAddPost = (postData: Omit<ScheduledPost, 'id'>) => {
    const newPost: ScheduledPost = {
      ...postData,
      id: Date.now().toString()
    }
    setPosts(prev => [...prev, newPost])
    setShowAddModal(false)
    toast.success('Post scheduled successfully!')
  }

  const handleEditPost = (post: ScheduledPost) => {
    setSelectedPost(post)
    setShowAddModal(true)
  }

  const handleDeletePost = (postId: string) => {
    setPosts(prev => prev.filter(post => post.id !== postId))
    toast.success('Post deleted successfully!')
  }

  const handleStatusChange = (postId: string, status: ScheduledPost['status']) => {
    setPosts(prev => prev.map(post => 
      post.id === postId ? { ...post, status } : post
    ))
    toast.success('Post status updated!')
  }

  const getStatusIcon = (status: ScheduledPost['status']) => {
    switch (status) {
      case 'scheduled':
        return <Clock className="w-4 h-4 text-blue-600" />
      case 'published':
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case 'failed':
        return <AlertCircle className="w-4 h-4 text-red-600" />
      default:
        return <Edit className="w-4 h-4 text-gray-600" />
    }
  }

  const getStatusColor = (status: ScheduledPost['status']) => {
    switch (status) {
      case 'scheduled':
        return 'bg-blue-100 text-blue-800'
      case 'published':
        return 'bg-green-100 text-green-800'
      case 'failed':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getContentTypeIcon = (type: ScheduledPost['contentType']) => {
    switch (type) {
      case 'text':
        return '📝'
      case 'image':
        return '🖼️'
      case 'video':
        return '🎥'
      case 'music':
        return '🎵'
      default:
        return '📄'
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Post Scheduling</h2>
          <p className="text-gray-600">Schedule and manage your social media posts across platforms</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn-primary"
        >
          <Plus className="w-5 h-5 mr-2" />
          Schedule Post
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card text-center">
          <div className="p-3 bg-blue-100 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
            <Calendar className="w-8 h-8 text-blue-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{posts.filter(p => p.status === 'scheduled').length}</p>
          <p className="text-sm text-gray-600">Scheduled</p>
        </div>
        <div className="card text-center">
          <div className="p-3 bg-green-100 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{posts.filter(p => p.status === 'published').length}</p>
          <p className="text-sm text-gray-600">Published</p>
        </div>
        <div className="card text-center">
          <div className="p-3 bg-yellow-100 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
            <Edit className="w-8 h-8 text-yellow-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{posts.filter(p => p.status === 'draft').length}</p>
          <p className="text-sm text-gray-600">Drafts</p>
        </div>
        <div className="card text-center">
          <div className="p-3 bg-red-100 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{posts.filter(p => p.status === 'failed').length}</p>
          <p className="text-sm text-gray-600">Failed</p>
        </div>
      </div>

      {/* Posts List */}
      <div className="space-y-4">
        {posts.map((post, index) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="card"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="text-2xl">{getContentTypeIcon(post.contentType)}</div>
                <div>
                  <h3 className="font-semibold text-gray-900">{post.title}</h3>
                  <p className="text-sm text-gray-600">{post.content}</p>
                  <div className="flex items-center space-x-4 mt-2">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">
                        {new Date(post.scheduledTime).toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1">
                      {post.platforms.map((platform) => {
                        const Icon = platformIcons[platform as keyof typeof platformIcons]
                        return (
                          <div key={platform} className="p-1 bg-gray-100 rounded">
                            <Icon className="w-4 h-4 text-gray-600" />
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(post.status)}`}>
                  {post.status}
                </span>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEditPost(post)}
                    className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeletePost(post.id)}
                    className="p-2 text-gray-600 hover:text-red-600 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add/Edit Modal */}
      {showAddModal && (
        <AddPostModal
          post={selectedPost}
          platforms={platforms}
          onClose={() => {
            setShowAddModal(false)
            setSelectedPost(null)
          }}
          onSave={handleAddPost}
        />
      )}
    </div>
  )
}

function AddPostModal({ 
  post, 
  platforms, 
  onClose, 
  onSave 
}: { 
  post: ScheduledPost | null
  platforms: string[]
  onClose: () => void
  onSave: (post: Omit<ScheduledPost, 'id'>) => void
}) {
  const [formData, setFormData] = useState({
    title: post?.title || '',
    content: post?.content || '',
    platforms: post?.platforms || [],
    scheduledTime: post?.scheduledTime || '',
    contentType: post?.contentType || 'text'
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({
      ...formData,
      status: 'scheduled'
    })
  }

  const handlePlatformToggle = (platform: string) => {
    setFormData(prev => ({
      ...prev,
      platforms: prev.platforms.includes(platform)
        ? prev.platforms.filter(p => p !== platform)
        : [...prev.platforms, platform]
    }))
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">
            {post ? 'Edit Post' : 'Schedule New Post'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Post Title
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              className="input-field"
              placeholder="Enter post title"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Content
            </label>
            <textarea
              value={formData.content}
              onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
              className="input-field h-32 resize-none"
              placeholder="Enter your post content..."
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Platforms
            </label>
            <div className="grid grid-cols-2 gap-3">
              {platforms.map((platform) => {
                const Icon = platformIcons[platform as keyof typeof platformIcons]
                return (
                  <button
                    key={platform}
                    type="button"
                    onClick={() => handlePlatformToggle(platform)}
                    className={`p-3 rounded-lg border-2 transition-colors ${
                      formData.platforms.includes(platform)
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <Icon className="w-5 h-5" />
                      <span className="font-medium capitalize">{platform}</span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Scheduled Time
            </label>
            <input
              type="datetime-local"
              value={formData.scheduledTime}
              onChange={(e) => setFormData(prev => ({ ...prev, scheduledTime: e.target.value }))}
              className="input-field"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Content Type
            </label>
            <select
              value={formData.contentType}
              onChange={(e) => setFormData(prev => ({ ...prev, contentType: e.target.value as any }))}
              className="input-field"
            >
              <option value="text">Text</option>
              <option value="image">Image</option>
              <option value="video">Video</option>
              <option value="music">Music</option>
            </select>
          </div>

          <div className="flex space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 btn-primary"
            >
              {post ? 'Update Post' : 'Schedule Post'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
