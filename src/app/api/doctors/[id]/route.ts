import { NextResponse } from 'next/server'
import { getDoctorFullDetail } from '@/lib/doctor-utils'

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    if (!id) {
      return NextResponse.json({ error: 'Doctor ID is required' }, { status: 400 })
    }

    const detail = await getDoctorFullDetail(id)

    if (!detail) {
      return NextResponse.json({ error: 'Doctor not found' }, { status: 404 })
    }

    return NextResponse.json(detail, {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
      },
    })
  } catch (error) {
    console.error('Failed to fetch doctor details:', error)
    return NextResponse.json({ error: 'Failed to fetch doctor details' }, { status: 500 })
  }
}
