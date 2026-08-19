import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getAdminSession } from '@/lib/auth'

export async function GET(req: NextRequest) {
  const session = await getAdminSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const status = searchParams.get('status') || undefined

  try {
    const inquiries = await db.medicalInquiry.findMany({
      where: status && status !== 'All' ? { status } : undefined,
    })

    // Transform inquiries into rich patient records
    const patients = inquiries.map((inq: any) => ({
      id: inq.id,
      patientName: inq.patientName,
      referenceNumber: inq.referenceNumber,
      email: inq.email,
      phone: inq.phone,
      whatsapp: inq.whatsapp,
      country: inq.country,
      city: inq.city || 'N/A',
      age: inq.age,
      gender: inq.gender,
      treatmentName: inq.treatmentName,
      preferredHospitalName: inq.preferredHospitalName || 'Unassigned',
      diagnosis: inq.diagnosis,
      status: inq.status,
      reportsCount: inq.reports?.length || 0,
      createdAt: inq.createdAt,
      lastUpdated: inq.updatedAt,
    }))

    return NextResponse.json({ patients })
  } catch (error) {
    console.error('Failed to fetch patients:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
