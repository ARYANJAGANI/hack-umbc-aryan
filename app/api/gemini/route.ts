import { NextRequest, NextResponse } from 'next/server'

// Read API key from environment for security
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'AIzaSyAU-tpzXuKTit0_Opsi7GLTS43lnBxXD1w'
// Use a currently supported Gemini model and v1 endpoint for text
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-1.5-pro-latest'
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1/models/${GEMINI_MODEL}:generate`
// Image generation endpoint & model (can be overridden via env)
const GEMINI_IMAGE_API_URL = `https://generativelanguage.googleapis.com/v1/images:generate`
const GEMINI_IMAGE_MODEL = process.env.GEMINI_IMAGE_MODEL || 'image-bison-001'

export async function POST(request: NextRequest) {
  try {
    // Provide sensible defaults so missing fields won't crash the route
    const {
      prompt,
      contentType = 'text',
      tone = 'neutral',
      length = 'short',
      style = 'conversational',
      platforms = []
    } = await request.json()

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 })
    }

    console.log('Gemini API Request:', { prompt, contentType, tone, length, style, platforms })

    // Create a comprehensive prompt based on the content type and user preferences
    const systemPrompt = createSystemPrompt(contentType, tone, length, style, platforms)
    const fullPrompt = `${systemPrompt}\n\nUser Request: ${prompt}`

    console.log('Full prompt:', fullPrompt)

    // If the request is for an image, try the images:generate endpoint
    if (contentType === 'image') {
      try {
        const imageRequestBody = {
          model: GEMINI_IMAGE_MODEL,
          prompt: fullPrompt,
          // optional: you can expose size/format to client later
          size: '1024x1024',
          // the API may accept other fields depending on provider
        }

        console.log('Image request body:', JSON.stringify(imageRequestBody, null, 2))

        const imgResp = await fetch(`${GEMINI_IMAGE_API_URL}?key=${GEMINI_API_KEY}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(imageRequestBody)
        })

        console.log('Image API status:', imgResp.status)

        if (!imgResp.ok) {
          const errText = await imgResp.text()
          console.error('Image API error response:', errText)
          // fallthrough to generate an image concept instead of aborting
          throw new Error(`Image API error: ${imgResp.status} - ${errText}`)
        }

        const imgData = await imgResp.json()
        console.log('Image API response:', JSON.stringify(imgData))

        // Try several common fields where providers put base64 image data
        let b64: string | undefined
        if (Array.isArray(imgData?.data) && imgData.data.length > 0) {
          // common property names
          const item = imgData.data[0]
          b64 = item.b64_json || item.b64 || item.image || item.imageBase64 || item.image_bytes
        }

        // Some providers place image bytes directly as top-level 'image' or 'b64'
        if (!b64 && (imgData?.image || imgData?.b64_json || imgData?.b64)) {
          b64 = imgData.image || imgData.b64_json || imgData.b64
        }

        if (b64) {
          // Normalize (if it's JSON with data URI prefix removed)
          const dataUrl = b64.startsWith('data:') ? b64 : `data:image/png;base64,${b64}`
          return NextResponse.json({
            success: true,
            content: {
              type: 'image',
              prompt: prompt,
              dataUrl
            },
            raw: imgData
          })
        }

        // If no base64 found, but there is a URL
        if (imgData?.data && imgData.data[0]?.url) {
          return NextResponse.json({
            success: true,
            content: {
              type: 'image',
              prompt: prompt,
              url: imgData.data[0].url
            },
            raw: imgData
          })
        }

        // If we get here, image endpoint returned something unexpected
        console.warn('Image API returned unknown format, falling back to concept JSON')
        // fallthrough to concept generation below
      } catch (imageErr) {
        console.error('Image generation failed, falling back to concept:', imageErr)
        // continue to text-based concept generation
      }
    }

    // Default: use text-generation flow (or image concept if image failed)
    const requestBody = {
      contents: [{
        parts: [{
          text: fullPrompt
        }]
      }],
      generationConfig: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 1024,
      }
    }

    console.log('Request body:', JSON.stringify(requestBody, null, 2))

    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody)
    })

    console.log('Response status:', response.status)
    console.log('Response headers:', Object.fromEntries(response.headers.entries()))

    if (!response.ok) {
      const errorText = await response.text()
      console.error('Gemini API error response:', errorText)
      throw new Error(`Gemini API error: ${response.status} - ${errorText}`)
    }

    const data = await response.json()
    console.log('Gemini API response:', JSON.stringify(data, null, 2))
    
    if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
      console.error('Invalid response structure:', data)
      throw new Error('Invalid response from Gemini API')
    }

    const generatedContent = data.candidates[0].content.parts[0].text
    console.log('Generated content:', generatedContent)

    // Parse the generated content and extract structured data
    const parsedContent = parseGeneratedContent(generatedContent, contentType)

    return NextResponse.json({
      success: true,
      content: parsedContent,
      rawContent: generatedContent
    })

  } catch (error) {
    console.error('Gemini API Error:', error)
    const details = error instanceof Error ? error.message : JSON.stringify(error)
    return NextResponse.json(
      { error: 'Failed to generate content', details },
      { status: 500 }
    )
  }
}

function createSystemPrompt(contentType: string, tone: string, length: string, style: string, platforms: string[] = []) {
  const platformInfo = (platforms && platforms.length > 0) ? `for ${platforms.join(', ')}` : 'for social media'
  
  let basePrompt = `You are an expert AI content creator specializing in ${contentType} content ${platformInfo}. 
  
  Requirements:
  - Tone: ${tone}
  - Length: ${length}
  - Style: ${style}
  
  Please create engaging, high-quality content that will perform well on social media.`

  switch (contentType) {
    case 'text':
      return `${basePrompt}
      
      Generate:
      1. A compelling headline/title
      2. The main content (post, caption, tweet, etc.)
      3. Relevant hashtags (5-8 hashtags)
      4. A call-to-action
      5. Platform-specific optimization tips
      
      Format your response as JSON with these fields: title, content, hashtags, callToAction, tips`
      
    case 'image':
      return `${basePrompt}
      
      Generate:
      1. A visual concept description
      2. Color scheme suggestions
      3. Typography recommendations
      4. Layout ideas
      5. Visual elements to include
      
      Format your response as JSON with these fields: concept, colors, typography, layout, elements`
      
    case 'music':
      return `${basePrompt}
      
      Generate:
      1. Music genre and style
      2. Mood and energy level
      3. Instrumentation suggestions
      4. Tempo and rhythm
      5. Usage recommendations
      
      Format your response as JSON with these fields: genre, mood, instruments, tempo, usage`
      
    case 'video':
      return `${basePrompt}
      
      Generate:
      1. Video concept and storyline
      2. Visual style and aesthetics
      3. Pacing and duration suggestions
      4. Key scenes or shots
      5. Editing recommendations
      
      Format your response as JSON with these fields: concept, style, pacing, scenes, editing`
      
    default:
      return basePrompt
  }
}

function parseGeneratedContent(content: string, contentType: string) {
  try {
    // Try to extract JSON from the response
    const jsonMatch = content.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      const jsonContent = JSON.parse(jsonMatch[0])
      return {
        type: contentType,
        ...jsonContent,
        rawContent: content
      }
    }
  } catch (error) {
    console.log('Could not parse JSON, using raw content')
  }

  // Fallback to raw content if JSON parsing fails
  return {
    type: contentType,
    title: `Generated ${contentType} content`,
    content: content,
    rawContent: content
  }
}
