import { NextResponse } from 'next/server'

export function GET() {
  return NextResponse.json({
    error: 'OAuth disabled',
    message: 'Google sign-in has been disabled. Please use demo login.'
  }, { status: 410 })
}

export function POST() {
  return NextResponse.json({
    error: 'OAuth disabled',
    message: 'Google sign-in has been disabled. Please use demo login.'
  }, { status: 410 })
}
