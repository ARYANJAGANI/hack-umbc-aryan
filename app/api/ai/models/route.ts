import { NextResponse } from 'next/server'

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || ''
const MODELS_URL = `https://generativelanguage.googleapis.com/v1/models?key=${GEMINI_API_KEY}`

export async function GET() {
  if (!GEMINI_API_KEY) {
    return NextResponse.json({ error: 'GEMINI_API_KEY not set in environment' }, { status: 400 })
  }

  try {
    const res = await fetch(MODELS_URL)
    if (!res.ok) {
      const txt = await res.text()
      return NextResponse.json({ error: 'Failed to list models', details: txt }, { status: res.status })
    }

    const data = await res.json()
    return NextResponse.json({ success: true, models: data.models || [] })
  } catch (err) {
    const details = err instanceof Error ? err.message : JSON.stringify(err)
    return NextResponse.json({ error: 'Unexpected error', details }, { status: 500 })
  }
}
