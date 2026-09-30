import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const featured = searchParams.get('featured')
    const country = searchParams.get('country')
    const q = searchParams.get('q')
    const limit = searchParams.get('limit')

    const where: Record<string, unknown> = {}
    if (featured === 'true') {
      where.featured = true
    }
    if (country && country !== 'All') {
      where.country = country
    }
    if (q) {
      where.OR = [
        { name: { contains: q } },
        { location: { contains: q } },
        { description: { contains: q } },
      ]
    }

    let hospitals = await db.hospital.findMany({ where, orderBy: { rating: 'desc' } })

    if (limit) {
      hospitals = hospitals.slice(0, parseInt(limit))
    }

    const result = hospitals.map(h => ({
      ...h,
      specialities: Array.isArray(h.specialities) ? h.specialities : JSON.parse(h.specialities || '[]'),
    }))

    return NextResponse.json(
      { hospitals: result },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
        },
      }
    )
  } catch (error) {
    console.error('Failed to fetch hospitals:', error)
    return NextResponse.json({ error: 'Failed to fetch hospitals' }, { status: 500 })
  }
}
