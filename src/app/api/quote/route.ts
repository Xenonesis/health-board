import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getAdminSession } from '@/lib/auth'
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, phone, country, procedure, message } = body

    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: 'Name, email and phone are required' },
        { status: 400 }
      )
    }

    const quote = await db.quoteRequest.create({
      data: {
        name,
        email,
        phone,
        country: country || '',
        procedure: procedure || '',
        message: message || '',
      },
    })

    return NextResponse.json({
      success: true,
      id: quote.id,
      message: 'Your quote request has been received. Our team will contact you within 24 hours.',
    })
  } catch (error) {
    console.error('Failed to create quote request:', error)
    return NextResponse.json(
      { error: 'Failed to submit quote request' },
      { status: 500 }
    )
  }
}

export async function GET() {
  const session = await getAdminSession()
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  try {
    const quotes = await db.quoteRequest.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
    })
    return NextResponse.json({ quotes })
  } catch (error) {
    console.error('Failed to fetch quote requests:', error)
    return NextResponse.json({ error: 'Failed to fetch quote requests' }, { status: 500 })
  }
}
