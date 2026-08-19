import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const q = searchParams.get('q') || ''
    const type = searchParams.get('type') || 'all' // all | procedure | hospital | doctor

    if (!q.trim()) {
      return NextResponse.json({ procedures: [], hospitals: [], doctors: [] })
    }

    const [procedures, hospitals, doctors] = await Promise.all([
      type === 'all' || type === 'procedure'
        ? db.procedure.findMany({
            where: {
              OR: [
                { name: { contains: q } },
                { description: { contains: q } },
              ],
            },
            take: 8,
          })
        : Promise.resolve([]),
      type === 'all' || type === 'hospital'
        ? db.hospital.findMany({
            where: {
              OR: [
                { name: { contains: q } },
                { location: { contains: q } },
                { country: { contains: q } },
              ],
            },
            take: 6,
          })
        : Promise.resolve([]),
      type === 'all' || type === 'doctor'
        ? db.doctor.findMany({
            where: {
              OR: [
                { name: { contains: q } },
                { speciality: { contains: q } },
                { hospital: { contains: q } },
              ],
            },
            take: 6,
          })
        : Promise.resolve([]),
    ])

    return NextResponse.json({
      procedures: procedures.map(p => ({ ...p, destinations: Array.isArray(p.destinations) ? p.destinations : JSON.parse(p.destinations || '[]') })),
      hospitals: hospitals.map(h => ({ ...h, specialities: Array.isArray(h.specialities) ? h.specialities : JSON.parse(h.specialities || '[]') })),
      doctors,
    })
  } catch (error) {
    console.error('Search failed:', error)
    return NextResponse.json({ error: 'Search failed' }, { status: 500 })
  }
}
