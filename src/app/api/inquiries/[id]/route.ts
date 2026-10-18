import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getAdminSession } from '@/lib/auth'
import { getPatientSession } from '@/lib/patient-auth'
interface RouteParams {
  params: Promise<{ id: string }>
}

// GET /api/inquiries/[id] — Retrieve single inquiry with all medical reports
export async function GET(request: Request, { params }: RouteParams) {
  const [adminSession, patientSession] = await Promise.all([
    getAdminSession(),
    getPatientSession(),
  ])

  if (!adminSession && !patientSession) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  }

  try {
    const { id } = await params

    const inquiry = await db.medicalInquiry.findFirst({
      where: {
        OR: [{ id }, { referenceNumber: id }],
      },
      include: {
        reports: true,
      },
    })

    if (!inquiry) {
      return NextResponse.json(
        { error: 'Medical inquiry not found.' },
        { status: 404 }
      )
    }
    if (!adminSession && patientSession) {
      const patientRef = patientSession.referenceNumber
      const patientEmail = patientSession.email?.toLowerCase()
      const matchesRef = patientRef && (inquiry.referenceNumber === patientRef || inquiry.id === patientRef)
      const matchesEmail = patientEmail && inquiry.email?.toLowerCase() === patientEmail
      if (!matchesRef && !matchesEmail) {
        return NextResponse.json({ error: 'Access denied.' }, { status: 403 })
      }
    }

    return NextResponse.json({ inquiry })
  } catch (error) {
    console.error('Fetch inquiry detail error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch medical inquiry.' },
      { status: 500 }
    )
  }
}

// PATCH /api/inquiries/[id] — Update lead status, notes, assignment, follow-up (Admin Only)
export async function PATCH(request: Request, { params }: RouteParams) {
  const adminSession = await getAdminSession()
  if (!adminSession) {
    return NextResponse.json({ error: 'Unauthorized. Admin session required.' }, { status: 401 })
  }

  try {
    const { id } = await params
    const body = await request.json()

    const { status, assignedTo, staffNotes, nextFollowUpAt } = body

    const updated = await db.medicalInquiry.update({
      where: { id },
      data: {
        ...(status !== undefined && { status }),
        ...(assignedTo !== undefined && { assignedTo }),
        ...(staffNotes !== undefined && { staffNotes }),
        ...(nextFollowUpAt !== undefined && {
          nextFollowUpAt: nextFollowUpAt ? new Date(nextFollowUpAt) : null,
        }),
      },
    })

    return NextResponse.json({
      success: true,
      inquiry: updated,
      message: 'Inquiry details updated successfully.',
    })
  } catch (error) {
    console.error('Update inquiry error:', error)
    return NextResponse.json(
      { error: 'Failed to update inquiry.' },
      { status: 500 }
    )
  }
}
