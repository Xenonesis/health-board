import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getPatientSession } from '@/lib/patient-auth'

export async function GET() {
  const session = await getPatientSession()
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const inquiries = await db.medicalInquiry.findMany({
      where: {
        OR: [
          { email: session.email },
          ...(session.referenceNumber ? [{ referenceNumber: session.referenceNumber }] : []),
        ],
      },
      orderBy: { createdAt: 'desc' },
      include: {
        reports: true,
      },
    })

    return NextResponse.json({
      patient: session,
      inquiries,
    })
  } catch (error) {
    console.error('Failed to fetch patient dashboard:', error)
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 })
  }
}
