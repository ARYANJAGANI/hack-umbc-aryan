import { NextRequest, NextResponse } from 'next/server'

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || ''
const GEMINI_MODEL = 'gemini-1.5-pro-latest'
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1/models/${GEMINI_MODEL}:generate`

export async function GET() {
  try {
    console.log('Testing Gemini API with key:', GEMINI_API_KEY.substring(0, 10) + '...')
    
    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: "Hello, this is a test. Please respond with 'API is working'"
          }]
        }],
        generationConfig: {
          temperature: 0.1,
          maxOutputTokens: 50,
        }
      })
    })

    console.log('Response status:', response.status)
    
    if (!response.ok) {
      const errorText = await response.text()
      console.error('API Error:', errorText)
      return NextResponse.json({
        success: false,
        error: `API Error: ${response.status} - ${errorText}`,
        status: response.status
      })
    }

    const data = await response.json()
    console.log('API Response:', data)
    
    return NextResponse.json({
      success: true,
      message: 'Gemini API is working!',
      response: data
    })

  } catch (error) {
    console.error('Test Error:', error)
    const err = error instanceof Error ? error.message : JSON.stringify(error)
    return NextResponse.json({
      success: false,
      error: err,
      details: 'Check console for more details'
    })
  }
}
