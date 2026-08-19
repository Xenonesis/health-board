import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

interface RouteParams {
  params: Promise<{ reference: string }>
}

export async function GET(request: Request, { params }: RouteParams) {
  try {
    const { reference } = await params
    const cleanRef = decodeURIComponent(reference).trim()

    const inquiry = await db.medicalInquiry.findFirst({
      where: {
        OR: [
          { referenceNumber: cleanRef },
          { id: cleanRef },
          { email: cleanRef.toLowerCase() },
        ],
      },
      include: {
        reports: {
          select: {
            id: true,
            fileName: true,
            fileType: true,
            fileSize: true,
            createdAt: true,
          },
        },
      },
    })

    if (!inquiry) {
      return NextResponse.json(
        { error: `No active medical case found for reference "${cleanRef}".` },
        { status: 404 }
      )
    }

    // Return sanitized patient status details
    return NextResponse.json({
      success: true,
      case: {
        id: inquiry.id,
        referenceNumber: inquiry.referenceNumber,
        patientName: inquiry.patientName,
        country: inquiry.country,
        treatmentName: inquiry.treatmentName,
        preferredHospitalName: inquiry.preferredHospitalName,
        status: inquiry.status,
        createdAt: inquiry.createdAt,
        updatedAt: inquiry.updatedAt,
        reportsCount: inquiry.reports?.length || 0,
        reports: inquiry.reports || [],
        assignedCoordinator: inquiry.assignedTo || 'Medical Triage Panel Lead',
        slaHoursLeft: 24,
      },
    })
  } catch (error) {
    console.error('Case status lookup error:', error)
    return NextResponse.json({ error: 'Failed to look up case status.' }, { status: 500 })
  }
}
