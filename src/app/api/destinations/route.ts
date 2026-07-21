import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const destinations = await db.destination.findMany({
      orderBy: { name: 'asc' },
    })
    return NextResponse.json({ destinations })
  } catch (error) {
    console.error('Failed to fetch destinations:', error)
    return NextResponse.json({ error: 'Failed to fetch destinations' }, { status: 500 })
  }
}
