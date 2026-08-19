import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: Request) {
  try {
    const { email } = await request.json()

    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 })
    }

    // Save as a subscriber quote/inquiry record in database
    await db.quoteRequest.create({
      data: {
        name: 'Newsletter Subscriber',
        email: email.trim().toLowerCase(),
        phone: '+91 0000000000',
        country: 'International',
        procedure: 'Healthcare Editorial Advisory',
        message: 'Subscribed to Mediserve weekly healthcare editorial newsletter',
      },
    })

    return NextResponse.json({
      success: true,
      message: 'Subscribed successfully. Check your inbox for the latest edition.',
    })
  } catch (error) {
    console.error('Newsletter subscribe error:', error)
    return NextResponse.json({ error: 'Failed to subscribe. Please try again.' }, { status: 500 })
  }
}
