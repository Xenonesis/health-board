import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getAdminSession } from '@/lib/auth'

export async function GET() {
  const session = await getAdminSession()
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const [
      totalLeads,
      totalHospitals,
      totalDoctors,
      totalTreatments,
      totalArticles,
      recentLeads,
    ] = await Promise.all([
      db.medicalInquiry.count(),
      db.hospital.count(),
      db.doctor.count(),
      db.procedure.count(),
      db.article.count(),
      db.medicalInquiry.findMany({ take: 6 }),
    ])

    // Compute status counts
    const newLeads = await db.medicalInquiry.count({ where: { status: 'New' } })
    const inReview = await db.medicalInquiry.count({ where: { status: 'In Review' } })
    const quoted = await db.medicalInquiry.count({ where: { status: 'Quoted' } })
    const scheduled = await db.medicalInquiry.count({ where: { status: 'Scheduled' } })

    return NextResponse.json({
      stats: {
        totalLeads,
        newLeads,
        inReview,
        quoted,
        scheduled,
        totalHospitals,
        totalDoctors,
        totalTreatments,
        totalArticles,
      },
      recentLeads,
    })
  } catch (error) {
    console.error('Failed to fetch admin stats:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
