import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const featured = searchParams.get('featured')
    const q = searchParams.get('q')
    const limit = searchParams.get('limit')

    const where: Record<string, unknown> = {}
    if (category && category !== 'All') {
      where.category = category
    }
    if (q) {
      where.OR = [
        { name: { contains: q } },
        { description: { contains: q } },
      ]
    }

    let procedures = await db.procedure.findMany({ where, orderBy: { name: 'asc' } })

    if (limit) {
      procedures = procedures.slice(0, parseInt(limit))
    }

    // parse JSON fields
    const result = procedures.map(p => ({
      ...p,
      destinations: Array.isArray(p.destinations) ? p.destinations : JSON.parse(p.destinations || '[]'),
    }))

    return NextResponse.json({ procedures: result })
  } catch (error) {
    console.error('Failed to fetch procedures:', error)
    return NextResponse.json({ error: 'Failed to fetch procedures' }, { status: 500 })
  }
}
