import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { createPatientSessionToken, PATIENT_COOKIE_NAME } from '@/lib/patient-auth'

export async function POST(request: Request) {
  try {
    const { identifier } = await request.json()

    if (!identifier || typeof identifier !== 'string') {
      return NextResponse.json(
        { error: 'Please enter your Case Reference Number (e.g. MSI-2026-...) or registered Email.' },
        { status: 400 }
      )
    }

    const cleanInput = identifier.trim()

    // Find inquiry by Reference Number or Email
    const inquiry = await db.medicalInquiry.findFirst({
      where: {
        OR: [
          { referenceNumber: cleanInput },
          { email: cleanInput.toLowerCase() },
        ],
      },
      include: {
        reports: true,
      },
    })

    if (!inquiry) {
      return NextResponse.json(
        {
          error: 'No active medical case found with this Reference Number or Email. Please check your reference ID or submit a new inquiry.',
        },
        { status: 404 }
      )
    }

    // Create session token
    const token = await createPatientSessionToken({
      email: inquiry.email,
      referenceNumber: inquiry.referenceNumber,
      patientName: inquiry.patientName,
    })

    const response = NextResponse.json({
      success: true,
      patient: {
        patientName: inquiry.patientName,
        email: inquiry.email,
        referenceNumber: inquiry.referenceNumber,
      },
    })

    response.cookies.set({
      name: PATIENT_COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 30 * 24 * 60 * 60, // 30 days
    })

    return response
  } catch (error) {
    console.error('Patient login error:', error)
    return NextResponse.json({ error: 'Authentication failed. Please try again.' }, { status: 500 })
  }
}
