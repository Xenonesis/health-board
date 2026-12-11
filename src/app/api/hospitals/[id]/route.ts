import { NextResponse } from 'next/server'
import { getHospitalFullDetail } from '@/lib/hospital-utils'

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    if (!id) {
      return NextResponse.json({ error: 'Hospital ID is required' }, { status: 400 })
    }

    const detail = await getHospitalFullDetail(id)

    if (!detail) {
      return NextResponse.json({ error: 'Hospital not found' }, { status: 404 })
    }

    return NextResponse.json(detail, {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
      },
    })
  } catch (error) {
    console.error('Failed to fetch hospital details:', error)
    return NextResponse.json({ error: 'Failed to fetch hospital details' }, { status: 500 })
  }
}
