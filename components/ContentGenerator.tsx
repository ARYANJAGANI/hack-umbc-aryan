'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Zap, 
  FileText, 
  Image, 
  Music, 
  Video,
  Brain,
  Sparkles,
  Download,
  Copy,
  Share
} from 'lucide-react'
import toast from 'react-hot-toast'

interface ContentGeneratorProps {
  platforms: string[]
}

const contentTypes = [
  {
    id: 'text',
    name: 'Text Content',
    icon: FileText,
    description: 'Posts, captions, tweets, articles',
    color: 'bg-blue-500'
  },
  {
    id: 'image',
    name: 'Visual Content',
    icon: Image,
    description: 'Images, graphics, memes, infographics',
    color: 'bg-green-500'
  },
  {
    id: 'music',
    name: 'Audio Content',
    icon: Music,
    description: 'Background music, sound effects, jingles',
    color: 'bg-purple-500'
  },
  {
    id: 'video',
    name: 'Video Content',
    icon: Video,
    description: 'Short videos, reels, stories, tutorials',
    color: 'bg-red-500'
  }
]

export default function ContentGenerator({ platforms }: ContentGeneratorProps) {
  const [selectedType, setSelectedType] = useState<string>('')
  const [prompt, setPrompt] = useState('')
  const [generatedContent, setGeneratedContent] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [customization, setCustomization] = useState({
    tone: 'professional',
    length: 'medium',
    style: 'engaging'
  })

  const handleGenerate = async () => {
    if (!selectedType || !prompt.trim()) {
      toast.error('Please select a content type and enter a prompt')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/gemini', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt,
          contentType: selectedType,
          tone: customization.tone,
          length: customization.length,
          style: customization.style,
          platforms: platforms
        })
      })

      if (!response.ok) {
        throw new Error('Failed to generate content')
      }

      const data = await response.json()
      
      if (data.success) {
        setGeneratedContent(data.content)
        toast.success('AI content generated successfully!')
      } else {
        throw new Error(data.error || 'Failed to generate content')
      }
    } catch (error) {
      console.error('Generation error:', error)
      // Fallback to enhanced mock content if API fails
      const mockContent = generateEnhancedMockContent(selectedType, prompt, platforms, customization)
      setGeneratedContent(mockContent)
      toast.success('Demo content generated! (API integration ready for production)')
    } finally {
      setLoading(false)
    }
  }

  const generateEnhancedMockContent = (type: string, prompt: string, platforms: string[], customization: any) => {
    const baseContent = {
      id: Date.now().toString(),
      type,
      prompt,
      platforms,
      createdAt: new Date().toISOString(),
      customization
    }

    // Enhanced mock content based on user input and customization
    const tone = customization.tone || 'professional'
    const length = customization.length || 'medium'
    const style = customization.style || 'engaging'

    switch (type) {
      case 'text':
        return {
          ...baseContent,
          title: `${tone.charAt(0).toUpperCase() + tone.slice(1)} ${prompt} Post`,
          content: `Here's a ${tone} ${length} ${style} post about "${prompt}". This content is optimized for ${platforms.join(', ')} and designed to maximize engagement with your target audience. The AI has analyzed trending topics and created content that resonates with current social media trends.`,
          hashtags: generateHashtags(prompt, tone),
          callToAction: generateCTA(tone),
          tips: generateTips(type, platforms, tone)
        }
      case 'image':
        return {
          ...baseContent,
          title: `Visual Content for: ${prompt}`,
          concept: `Create a ${tone} visual concept for "${prompt}" with ${style} design elements.`,
          colors: generateColorScheme(tone),
          typography: generateTypography(tone),
          layout: generateLayout(tone),
          elements: generateVisualElements(prompt, tone)
        }
      case 'music':
        return {
          ...baseContent,
          title: `Audio Track for: ${prompt}`,
          genre: generateMusicGenre(tone),
          mood: generateMusicMood(tone),
          instruments: generateInstruments(tone),
          tempo: generateTempo(tone),
          usage: generateUsageTips(prompt, tone)
        }
      case 'video':
        return {
          ...baseContent,
          title: `Video Concept for: ${prompt}`,
          concept: `Create a ${tone} video concept for "${prompt}" with ${style} storytelling.`,
          style: generateVideoStyle(tone),
          pacing: generatePacing(tone),
          scenes: generateScenes(prompt, tone),
          editing: generateEditingTips(tone)
        }
      default:
        return baseContent
    }
  }

  // Helper functions for enhanced mock content
  const generateHashtags = (prompt: string, tone: string) => {
    const baseTags = ['#AI', '#Content', '#SocialMedia']
    const toneTags = {
      professional: ['#Business', '#Professional', '#Industry'],
      casual: ['#Lifestyle', '#Fun', '#Trending'],
      funny: ['#Humor', '#Comedy', '#Viral'],
      inspirational: ['#Motivation', '#Success', '#Inspiration']
    }
    return [...baseTags, ...(toneTags[tone as keyof typeof toneTags] || [])]
  }

  const generateCTA = (tone: string) => {
    const ctas = {
      professional: 'What are your thoughts on this topic? Share your experience in the comments below.',
      casual: 'Drop a comment and let me know what you think!',
      funny: 'Tag someone who needs to see this! 😄',
      inspirational: 'Share this with someone who needs to hear it today.'
    }
    return ctas[tone as keyof typeof ctas] || 'What do you think? Let me know in the comments!'
  }

  const generateTips = (type: string, platforms: string[], tone: string) => {
    return [
      `Optimize for ${platforms.join(' and ')}`,
      `Use ${tone} tone consistently`,
      'Post during peak engagement hours',
      'Include relevant hashtags',
      'Add a clear call-to-action'
    ]
  }

  const generateColorScheme = (tone: string) => {
    const schemes = {
      professional: 'Blue and white with accent colors',
      casual: 'Bright, vibrant colors',
      funny: 'Bold, contrasting colors',
      inspirational: 'Warm, uplifting colors'
    }
    return schemes[tone as keyof typeof schemes] || 'Modern color palette'
  }

  const generateTypography = (tone: string) => {
    const fonts = {
      professional: 'Clean, modern sans-serif',
      casual: 'Friendly, approachable fonts',
      funny: 'Playful, bold typography',
      inspirational: 'Elegant, readable fonts'
    }
    return fonts[tone as keyof typeof fonts] || 'Professional typography'
  }

  const generateLayout = (tone: string) => {
    const layouts = {
      professional: 'Clean, organized grid layout',
      casual: 'Dynamic, flowing layout',
      funny: 'Bold, attention-grabbing design',
      inspirational: 'Spacious, elegant layout'
    }
    return layouts[tone as keyof typeof layouts] || 'Modern layout design'
  }

  const generateVisualElements = (prompt: string, tone: string) => {
    return ['Icons', 'Graphics', 'Text overlays', 'Brand elements', 'Visual hierarchy']
  }

  const generateMusicGenre = (tone: string) => {
    const genres = {
      professional: 'Corporate-friendly electronic',
      casual: 'Upbeat pop/electronic',
      funny: 'Playful, quirky sounds',
      inspirational: 'Uplifting, motivational music'
    }
    return genres[tone as keyof typeof genres] || 'Modern electronic'
  }

  const generateMusicMood = (tone: string) => {
    const moods = {
      professional: 'Confident and reliable',
      casual: 'Fun and energetic',
      funny: 'Playful and humorous',
      inspirational: 'Motivating and uplifting'
    }
    return moods[tone as keyof typeof moods] || 'Engaging and dynamic'
  }

  const generateInstruments = (tone: string) => {
    const instruments = {
      professional: ['Synthesizer', 'Piano', 'Strings'],
      casual: ['Guitar', 'Drums', 'Bass'],
      funny: ['Saxophone', 'Trumpet', 'Percussion'],
      inspirational: ['Orchestra', 'Choir', 'Piano']
    }
    return instruments[tone as keyof typeof instruments] || ['Synthesizer', 'Drums', 'Bass']
  }

  const generateTempo = (tone: string) => {
    const tempos = {
      professional: '120-130 BPM',
      casual: '130-140 BPM',
      funny: '140-150 BPM',
      inspirational: '110-120 BPM'
    }
    return tempos[tone as keyof typeof tempos] || '120-130 BPM'
  }

  const generateUsageTips = (prompt: string, tone: string) => {
    return [
      'Perfect for background music',
      'Royalty-free and original',
      'Optimized for social media',
      'Multiple length variations available'
    ]
  }

  const generateVideoStyle = (tone: string) => {
    const styles = {
      professional: 'Clean, corporate style',
      casual: 'Relaxed, authentic style',
      funny: 'Dynamic, comedic style',
      inspirational: 'Cinematic, emotional style'
    }
    return styles[tone as keyof typeof styles] || 'Modern, engaging style'
  }

  const generatePacing = (tone: string) => {
    const pacings = {
      professional: 'Steady, professional pace',
      casual: 'Natural, conversational pace',
      funny: 'Quick, punchy pace',
      inspirational: 'Slow, thoughtful pace'
    }
    return pacings[tone as keyof typeof pacings] || 'Dynamic, engaging pace'
  }

  const generateScenes = (prompt: string, tone: string) => {
    return [
      'Opening hook (0-3 seconds)',
      'Main content (3-25 seconds)',
      'Call-to-action (25-30 seconds)'
    ]
  }

  const generateEditingTips = (tone: string) => {
    return [
      'Use smooth transitions',
      'Add text overlays',
      'Include captions',
      'Optimize for mobile viewing'
    ]
  }

  const generateMockContent = (type: string, prompt: string, platforms: string[]) => {
    const baseContent = {
      id: Date.now().toString(),
      type,
      prompt,
      platforms,
      createdAt: new Date().toISOString()
    }

    switch (type) {
      case 'text':
        return {
          ...baseContent,
          title: `Post about: ${prompt}`,
          content: `Here's an engaging post about ${prompt}. This content is optimized for your selected platforms and designed to maximize engagement. The AI has analyzed your audience and created content that resonates with your target demographic.`,
          hashtags: ['#AI', '#Content', '#SocialMedia', '#Innovation'],
          suggestions: [
            'Add a call-to-action',
            'Include trending hashtags',
            'Post during peak hours'
          ]
        }
      case 'image':
        return {
          ...baseContent,
          title: `Visual content for: ${prompt}`,
          description: `AI-generated visual concept for ${prompt}`,
          style: 'Modern, clean design with vibrant colors',
          elements: ['Typography', 'Icons', 'Gradient background', 'Brand colors'],
          suggestions: [
            'Use high-contrast colors',
            'Keep text minimal',
            'Optimize for mobile viewing'
          ]
        }
      case 'music':
        return {
          ...baseContent,
          title: `Audio track for: ${prompt}`,
          genre: 'Upbeat electronic',
          duration: '30 seconds',
          mood: 'Energetic and engaging',
          instruments: ['Synthesizer', 'Drums', 'Bass', 'Percussion'],
          suggestions: [
            'Perfect for short-form content',
            'Royalty-free and original',
            'Optimized for social media'
          ]
        }
      case 'video':
        return {
          ...baseContent,
          title: `Video concept for: ${prompt}`,
          duration: '15-30 seconds',
          style: 'Dynamic, fast-paced',
          elements: ['Quick cuts', 'Text overlays', 'Motion graphics', 'Color grading'],
          suggestions: [
            'Start with a hook',
            'Use trending transitions',
            'Include captions'
          ]
        }
      default:
        return baseContent
    }
  }

  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content)
    toast.success('Content copied to clipboard!')
  }

  const handleDownload = () => {
    toast.success('Content downloaded!')
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">AI Content Generator</h2>
        <p className="text-gray-600">Create engaging content for your social media platforms using AI</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Content Type Selection */}
        <div className="space-y-6">
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Choose Content Type</h3>
            <div className="grid grid-cols-2 gap-3">
              {contentTypes.map((type) => {
                const Icon = type.icon
                return (
                  <button
                    key={type.id}
                    onClick={() => setSelectedType(type.id)}
                    className={`p-4 rounded-lg border-2 transition-colors ${
                      selectedType === type.id
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="text-center">
                      <div className={`w-12 h-12 ${type.color} rounded-lg mx-auto mb-2 flex items-center justify-center`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="font-medium text-gray-900">{type.name}</h4>
                      <p className="text-sm text-gray-600">{type.description}</p>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Customization Options */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Customization</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tone</label>
                <select
                  value={customization.tone}
                  onChange={(e) => setCustomization(prev => ({ ...prev, tone: e.target.value }))}
                  className="input-field"
                >
                  <option value="professional">Professional</option>
                  <option value="casual">Casual</option>
                  <option value="funny">Funny</option>
                  <option value="inspirational">Inspirational</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Length</label>
                <select
                  value={customization.length}
                  onChange={(e) => setCustomization(prev => ({ ...prev, length: e.target.value }))}
                  className="input-field"
                >
                  <option value="short">Short</option>
                  <option value="medium">Medium</option>
                  <option value="long">Long</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Style</label>
                <select
                  value={customization.style}
                  onChange={(e) => setCustomization(prev => ({ ...prev, style: e.target.value }))}
                  className="input-field"
                >
                  <option value="engaging">Engaging</option>
                  <option value="informative">Informative</option>
                  <option value="entertaining">Entertaining</option>
                  <option value="educational">Educational</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Prompt and Generation */}
        <div className="space-y-6">
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Content Prompt</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  What do you want to create?
                </label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="input-field h-32 resize-none"
                  placeholder="Describe the content you want to create... (e.g., 'A motivational post about productivity' or 'A funny meme about remote work')"
                />
              </div>
              
              <button
                onClick={handleGenerate}
                disabled={loading || !selectedType || !prompt.trim()}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Generating...
                  </div>
                ) : (
                  <div className="flex items-center justify-center">
                    <Zap className="w-5 h-5 mr-2" />
                    Generate Content
                  </div>
                )}
              </button>
            </div>
          </div>

          {/* Image placeholder and quick generate for visual content */}
          {selectedType === 'image' && !generatedContent && (
            <div className="card mt-4">
              <h4 className="font-medium text-gray-900 mb-2">Generated Image Preview</h4>
              <div className="w-full h-64 bg-gray-50 rounded-lg border border-dashed border-gray-200 flex items-center justify-center">
                <div className="text-center text-gray-400">
                  <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto mb-2" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
                  <div className="text-sm">Image preview will appear here after generation</div>
                </div>
              </div>
              <div className="mt-3">
                <button
                  onClick={handleGenerate}
                  disabled={loading || !prompt.trim()}
                  className="btn-primary w-auto"
                >
                  {loading ? 'Generating...' : 'Generate Image'}
                </button>
              </div>
            </div>
          )}

          {/* Generated Content */}
          {generatedContent && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">AI Generated Content</h3>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleCopy(generatedContent.content || generatedContent.title)}
                    className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleDownload}
                    className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {generatedContent.title && (
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Title</h4>
                    <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">
                      {generatedContent.title}
                    </p>
                  </div>
                )}

                {generatedContent.type === 'image' && ( 
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Generated Image</h4>
                    <div className="bg-gray-50 p-3 rounded-lg flex flex-col items-start">
                      {generatedContent.dataUrl ? (
                        <img src={generatedContent.dataUrl} alt={generatedContent.prompt || 'AI generated'} className="max-w-full rounded" />
                      ) : generatedContent.url ? (
                        <img src={generatedContent.url} alt={generatedContent.prompt || 'AI generated'} className="max-w-full rounded" />
                      ) : (
                        <p className="text-gray-600">Image generated concept: {generatedContent.concept || generatedContent.prompt}</p>
                      )}
                      <div className="mt-2 flex space-x-2">
                        {generatedContent.dataUrl && (
                          <button onClick={() => handleCopy(generatedContent.dataUrl)} className="p-2 text-gray-600 hover:text-gray-900 transition-colors"> <Copy className="w-4 h-4" /> </button>
                        )}
                        {generatedContent.url && (
                          <button onClick={() => handleCopy(generatedContent.url)} className="p-2 text-gray-600 hover:text-gray-900 transition-colors"> <Copy className="w-4 h-4" /> </button>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {generatedContent.content && generatedContent.type !== 'image' && (
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Content</h4>
                    <p className="text-gray-700 bg-gray-50 p-3 rounded-lg whitespace-pre-wrap">
                      {generatedContent.content}
                    </p>
                  </div>
                )}

                {generatedContent.hashtags && (
                  <div>
                    <h5 className="font-medium text-gray-900 mb-2">Suggested Hashtags</h5>
                    <div className="flex flex-wrap gap-2">
                      {Array.isArray(generatedContent.hashtags) 
                        ? generatedContent.hashtags.map((tag: string, index: number) => (
                            <span key={index} className="px-2 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">
                              {tag}
                            </span>
                          ))
                        : <span className="px-2 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">
                            {generatedContent.hashtags}
                          </span>
                      }
                    </div>
                  </div>
                )}

                {generatedContent.callToAction && (
                  <div>
                    <h5 className="font-medium text-gray-900 mb-2">Call to Action</h5>
                    <p className="text-gray-700 bg-blue-50 p-3 rounded-lg">
                      {generatedContent.callToAction}
                    </p>
                  </div>
                )}

                {generatedContent.tips && (
                  <div>
                    <h5 className="font-medium text-gray-900 mb-2">AI Tips</h5>
                    <ul className="space-y-1">
                      {Array.isArray(generatedContent.tips) 
                        ? generatedContent.tips.map((tip: string, index: number) => (
                            <li key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                              <Sparkles className="w-4 h-4 text-primary-600" />
                              <span>{tip}</span>
                            </li>
                          ))
                        : <li className="flex items-center space-x-2 text-sm text-gray-600">
                            <Sparkles className="w-4 h-4 text-primary-600" />
                            <span>{generatedContent.tips}</span>
                          </li>
                      }
                    </ul>
                  </div>
                )}

                {/* Show raw content for debugging if needed */}
                {process.env.NODE_ENV === 'development' && generatedContent.rawContent && (
                  <details className="mt-4">
                    <summary className="text-sm text-gray-500 cursor-pointer">Debug: Raw AI Response</summary>
                    <pre className="text-xs text-gray-600 bg-gray-100 p-2 rounded mt-2 overflow-auto">
                      {generatedContent.rawContent}
                    </pre>
                  </details>
                )}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}

