import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getAdminSession } from '@/lib/auth'

export async function GET(req: NextRequest) {
  const session = await getAdminSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const speciality = searchParams.get('speciality') || undefined
  const hospital = searchParams.get('hospital') || undefined

  try {
    const doctors = await db.doctor.findMany({
      where: {
        speciality: speciality && speciality !== 'All' ? speciality : undefined,
        hospital: hospital && hospital !== 'All' ? hospital : undefined,
      },
    })
    return NextResponse.json({ doctors })
  } catch (error) {
    console.error('Failed to fetch doctors:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await req.json()
    if (!body.name || !body.speciality || !body.hospital) {
      return NextResponse.json({ error: 'Name, speciality, and hospital are required' }, { status: 400 })
    }

    const doctor = await db.doctor.create({ data: body })
    return NextResponse.json({ success: true, doctor }, { status: 201 })
  } catch (error) {
    console.error('Failed to create doctor:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
