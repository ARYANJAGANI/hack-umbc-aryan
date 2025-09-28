'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Instagram, 
  Music, 
  Youtube, 
  Twitter, 
  Linkedin,
  Check,
  Users,
  Calendar,
  BarChart3
} from 'lucide-react'

interface PlatformSelectorProps {
  onPlatformsChange: (platforms: string[]) => void
}

const platforms = [
  {
    id: 'instagram',
    name: 'Instagram',
    icon: Instagram,
    color: 'bg-instagram-500',
    description: 'Photos, Stories, Reels',
    features: ['Visual content', 'Stories', 'Reels', 'IGTV']
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    icon: Music,
    color: 'bg-tiktok-500',
    description: 'Short-form videos',
    features: ['Viral content', 'Trending sounds', 'Effects', 'Challenges']
  },
  {
    id: 'youtube',
    name: 'YouTube',
    icon: Youtube,
    color: 'bg-youtube-500',
    description: 'Long-form videos',
    features: ['Tutorials', 'Reviews', 'Entertainment', 'Educational']
  },
  {
    id: 'twitter',
    name: 'Twitter',
    icon: Twitter,
    color: 'bg-twitter-500',
    description: 'Micro-blogging',
    features: ['Quick updates', 'Threads', 'News', 'Engagement']
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    icon: Linkedin,
    color: 'bg-blue-600',
    description: 'Professional content',
    features: ['Industry insights', 'Career tips', 'Networking', 'B2B']
  }
]

export default function PlatformSelector({ onPlatformsChange }: PlatformSelectorProps) {
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([])
  const [showDetails, setShowDetails] = useState<string | null>(null)

  const handlePlatformToggle = (platformId: string) => {
    const newSelection = selectedPlatforms.includes(platformId)
      ? selectedPlatforms.filter(id => id !== platformId)
      : [...selectedPlatforms, platformId]
    
    setSelectedPlatforms(newSelection)
    onPlatformsChange(newSelection)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Select Platforms</h2>
        <p className="text-gray-600">Choose the social media platforms where you want to post content</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {platforms.map((platform) => {
          const Icon = platform.icon
          const isSelected = selectedPlatforms.includes(platform.id)
          const isExpanded = showDetails === platform.id

          return (
            <motion.div
              key={platform.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`platform-card ${isSelected ? 'selected' : ''}`}
              onClick={() => handlePlatformToggle(platform.id)}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${platform.color} text-white`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{platform.name}</h3>
                    <p className="text-sm text-gray-600">{platform.description}</p>
                  </div>
                </div>
                {isSelected && (
                  <div className="p-1 bg-primary-100 rounded-full">
                    <Check className="w-4 h-4 text-primary-600" />
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Users className="w-4 h-4" />
                  <span>Audience: {platform.features.length} content types</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>Optimal posting times available</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <BarChart3 className="w-4 h-4" />
                  <span>Analytics integration</span>
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setShowDetails(isExpanded ? null : platform.id)
                }}
                className="w-full mt-3 text-sm text-primary-600 hover:text-primary-700 font-medium"
              >
                {isExpanded ? 'Hide details' : 'Show features'}
              </button>

              {isExpanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-3 pt-3 border-t border-gray-200"
                >
                  <h4 className="font-medium text-gray-900 mb-2">Content Types:</h4>
                  <div className="flex flex-wrap gap-2">
                    {platform.features.map((feature, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          )
        })}
      </div>

      {selectedPlatforms.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card bg-primary-50 border-primary-200"
        >
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary-100 rounded-lg">
              <Check className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <h3 className="font-semibold text-primary-900">
                {selectedPlatforms.length} platform{selectedPlatforms.length > 1 ? 's' : ''} selected
              </h3>
              <p className="text-sm text-primary-700">
                You can now generate content optimized for these platforms
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}
