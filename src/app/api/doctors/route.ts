import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { enrichAndRankDoctors } from '@/lib/doctor-ranking-server'
import { resolveDoctorSortKey } from '@/lib/doctor-ranking'
import { matchesSpecialty } from '@/lib/speciality-match'
import type { Doctor } from '@/lib/types'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const speciality = searchParams.get('speciality')
    const q = searchParams.get('q')
    const limit = searchParams.get('limit')
    const region = searchParams.get('region')
    const sort = resolveDoctorSortKey(searchParams.get('sort'))

    const where: Record<string, unknown> = {}
    if (q) {
      where.OR = [
        { name: { contains: q } },
        { hospital: { contains: q } },
        { qualifications: { contains: q } },
      ]
    }

    let doctors = (await db.doctor.findMany({ where, orderBy: { rating: 'desc' } })) as unknown as Doctor[]

    // Keyword match so "Neurology" hits "Neurology & Neurosurgery" and
    // "Transplants" hits every transplant speciality, not just an exact row.
    if (speciality && speciality !== 'All') {
      doctors = doctors.filter((doctor) =>
        matchesSpecialty(speciality, String(doctor.speciality ?? ''))
      )
    }

    const ranked = enrichAndRankDoctors(doctors, { region, sort })
    const total = ranked.length
    const delhiNcrCount = ranked.filter((d) => d.isDelhiNcr).length

    const parsedLimit = limit ? parseInt(limit, 10) : NaN
    const finalDoctors =
      Number.isFinite(parsedLimit) && parsedLimit > 0
        ? ranked.slice(0, parsedLimit)
        : ranked

    return NextResponse.json({
      doctors: finalDoctors,
      meta: {
        region: region || 'all',
        sort,
        total,
        delhiNcrCount,
      },
    })
  } catch (error) {
    console.error('Failed to fetch doctors:', error)
    return NextResponse.json({ error: 'Failed to fetch doctors' }, { status: 500 })
  }
}
