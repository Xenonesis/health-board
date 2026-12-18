import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { matchesSpecialty } from '@/lib/speciality-match'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const speciality = searchParams.get('speciality')
    const q = searchParams.get('q')
    const limit = searchParams.get('limit')

    const where: Record<string, unknown> = {}
    if (q) {
      where.OR = [
        { name: { contains: q } },
        { hospital: { contains: q } },
        { qualifications: { contains: q } },
      ]
    }

    let doctors = await db.doctor.findMany({ where, orderBy: { rating: 'desc' } })

    // Keyword match so "Neurology" hits "Neurology & Neurosurgery" and
    // "Transplants" hits every transplant speciality, not just an exact row.
    if (speciality && speciality !== 'All') {
      doctors = doctors.filter((doctor) =>
        matchesSpecialty(speciality, String(doctor.speciality ?? ''))
      )
    }

    if (limit) {
      doctors = doctors.slice(0, parseInt(limit))
    }

    return NextResponse.json({ doctors })
  } catch (error) {
    console.error('Failed to fetch doctors:', error)
    return NextResponse.json({ error: 'Failed to fetch doctors' }, { status: 500 })
  }
}
