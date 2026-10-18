import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { readFile } from 'fs/promises'
import { join } from 'path'
import { existsSync } from 'fs'
import { getAdminSession } from '@/lib/auth'
import { getPatientSession } from '@/lib/patient-auth'

interface RouteParams {
  params: Promise<{ id: string; reportId: string }>
}

// GET /api/inquiries/[id]/reports/[reportId] — Securely stream private medical report
export async function GET(_request: Request, { params }: RouteParams) {
  const [adminSession, patientSession] = await Promise.all([
    getAdminSession(),
    getPatientSession(),
  ])

  if (!adminSession && !patientSession) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  }

  try {
    const { id, reportId } = await params

    // 1. Verify report exists in database and belongs to the inquiry
    const report = await db.medicalReport.findFirst({
      where: {
        id: reportId,
        inquiry: {
          OR: [{ id }, { referenceNumber: id }],
        },
      },
    })

    if (!report) {
      return NextResponse.json(
        { error: 'Medical report not found or access denied.' },
        { status: 404 }
      )
    }

    // 2. If caller is patient, ensure report belongs to their session
    if (!adminSession && patientSession) {
      const inquiry = await db.medicalInquiry.findFirst({
        where: { OR: [{ id }, { referenceNumber: id }] },
      })
      const patientRef = patientSession.referenceNumber
      const patientEmail = patientSession.email?.toLowerCase()
      const matchesRef = patientRef && (inquiry?.referenceNumber === patientRef || inquiry?.id === patientRef)
      const matchesEmail = patientEmail && inquiry?.email?.toLowerCase() === patientEmail
      if (!matchesRef && !matchesEmail) {
        return NextResponse.json({ error: 'Access denied.' }, { status: 403 })
      }
    }

    const filePath = join(process.cwd(), 'storage', 'medical-reports', report.storagePath)

    if (!existsSync(filePath)) {
      return NextResponse.json(
        { error: 'File document no longer available on storage disk.' },
        { status: 404 }
      )
    }

    const fileBuffer = await readFile(filePath)

    // Set appropriate headers for inline viewing or download
    const headers = new Headers()
    headers.set('Content-Type', report.fileType || 'application/octet-stream')
    headers.set(
      'Content-Disposition',
      `inline; filename="${encodeURIComponent(report.fileName)}"`
    )
    headers.set('X-Content-Type-Options', 'nosniff')
    headers.set('Cache-Control', 'private, max-age=3600')

    return new NextResponse(fileBuffer, {
      status: 200,
      headers,
    })
  } catch (error) {
    console.error('Secure report fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to access medical report.' },
      { status: 500 }
    )
  }
}
