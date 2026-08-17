import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { readFile } from 'fs/promises'
import { join } from 'path'
import { existsSync } from 'fs'

interface RouteParams {
  params: Promise<{ id: string; reportId: string }>
}

// GET /api/inquiries/[id]/reports/[reportId] — Securely stream private medical report
export async function GET(request: Request, { params }: RouteParams) {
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
