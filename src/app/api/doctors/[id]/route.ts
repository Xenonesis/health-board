import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    if (!id) {
      return NextResponse.json({ error: 'Doctor ID is required' }, { status: 400 })
    }

    let doctor = await db.doctor.findUnique({ where: { id } })

    // Fallback: search in doctor list if findUnique by ID didn't match (e.g., custom ID or name match)
    if (!doctor) {
      const allDoctors = await db.doctor.findMany()
      doctor = allDoctors.find(
        (d: any) =>
          d.id === id ||
          d.name?.toLowerCase() === decodeURIComponent(id).toLowerCase() ||
          d.name?.toLowerCase().replace(/[^a-z0-9]/g, '-') === id.toLowerCase()
      )
    }

    if (!doctor) {
      return NextResponse.json({ error: 'Doctor not found' }, { status: 404 })
    }

    return NextResponse.json({ doctor })
  } catch (error) {
    console.error('Failed to fetch doctor details:', error)
    return NextResponse.json({ error: 'Failed to fetch doctor details' }, { status: 500 })
  }
}
