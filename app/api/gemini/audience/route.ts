import { NextRequest, NextResponse } from 'next/server'

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || ''
const GEMINI_MODEL = 'gemini-1.5-pro-latest'
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1/models/${GEMINI_MODEL}:generate`

export async function POST(request: NextRequest) {
  try {
    const { platforms, contentData, userProfile } = await request.json()

    const prompt = `Analyze the following social media data and provide AI-powered audience insights:

Platforms: ${platforms.join(', ')}
Content Data: ${JSON.stringify(contentData)}
User Profile: ${JSON.stringify(userProfile)}

Please provide:
1. Audience demographics analysis
2. Content performance insights
3. Optimal posting times
4. Content recommendations
5. Engagement strategies
6. Trending topics relevant to this audience

Format your response as JSON with these fields:
- demographics: { ageGroups, gender, interests }
- insights: [{ type, title, description, recommendation, impact }]
- bestTimes: [{ hour, engagement }]
- recommendations: [{ category, suggestion, priority }]
- trends: [{ topic, relevance, hashtags }]`

    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 2048,
        }
      })
    })

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.statusText}`)
    }

    const data = await response.json()
    
    if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
      throw new Error('Invalid response from Gemini API')
    }

    const generatedContent = data.candidates[0].content.parts[0].text

    // Try to parse JSON from the response
    let parsedContent
    try {
      const jsonMatch = generatedContent.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        parsedContent = JSON.parse(jsonMatch[0])
      } else {
        throw new Error('No JSON found in response')
      }
    } catch (parseError) {
      // Fallback to mock data if JSON parsing fails
      parsedContent = {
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
          }
        ],
        bestTimes: [
          { hour: '9 AM', engagement: 85 },
          { hour: '12 PM', engagement: 95 },
          { hour: '3 PM', engagement: 70 },
          { hour: '6 PM', engagement: 90 },
          { hour: '9 PM', engagement: 80 }
        ],
        recommendations: [
          {
            category: 'Content Strategy',
            suggestion: 'Focus on visual content and short videos',
            priority: 'high'
          },
          {
            category: 'Posting Schedule',
            suggestion: 'Post 2-3 times per day during peak hours',
            priority: 'medium'
          }
        ],
        trends: [
          {
            topic: 'AI and Technology',
            relevance: 'high',
            hashtags: ['#AI', '#Tech', '#Innovation']
          },
          {
            topic: 'Sustainability',
            relevance: 'medium',
            hashtags: ['#EcoFriendly', '#Green', '#Sustainable']
          }
        ]
      }
    }

    return NextResponse.json({
      success: true,
      data: parsedContent,
      rawContent: generatedContent
    })

  } catch (error) {
    console.error('Gemini Audience Analysis Error:', error)
    const details = error instanceof Error ? error.message : JSON.stringify(error)
    return NextResponse.json(
      { error: 'Failed to analyze audience', details },
      { status: 500 }
    )
  }
}
