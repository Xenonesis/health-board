import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getAdminSession } from '@/lib/auth'

export async function GET(req: NextRequest) {
  const session = await getAdminSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const category = searchParams.get('category') || undefined

  try {
    const treatments = await db.procedure.findMany({
      where: category && category !== 'All' ? { category } : undefined,
    })
    return NextResponse.json({ treatments })
  } catch (error) {
    console.error('Failed to fetch treatments:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await req.json()
    if (!body.name || !body.category || !body.startingPrice) {
      return NextResponse.json({ error: 'Name, category, and startingPrice are required' }, { status: 400 })
    }

    const treatment = await db.procedure.create({ data: body })
    return NextResponse.json({ success: true, treatment }, { status: 201 })
  } catch (error) {
    console.error('Failed to create treatment:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
