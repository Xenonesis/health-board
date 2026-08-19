import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getAdminSession } from '@/lib/auth'

export async function GET(req: NextRequest) {
  const session = await getAdminSession()
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { searchParams } = new URL(req.url)
  const location = searchParams.get('location') || undefined

  try {
    const hospitals = await db.hospital.findMany({
      where: location && location !== 'All' ? { location } : undefined,
    })
    return NextResponse.json({ hospitals })
  } catch (error) {
    console.error('Failed to fetch hospitals:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession()
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = await req.json()
    if (!body.name || !body.location) {
      return NextResponse.json({ error: 'Name and location are required' }, { status: 400 })
    }

    const hospital = await db.hospital.create({ data: body })
    return NextResponse.json({ success: true, hospital }, { status: 201 })
  } catch (error) {
    console.error('Failed to create hospital:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
