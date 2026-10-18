import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { medicalInquirySubmissionSchema, generateInquiryReference } from '@/lib/inquiry-schema'
import { getAdminSession } from '@/lib/auth'

// POST /api/inquiries — Create new patient medical inquiry
export async function POST(request: Request) {
  try {
    const json = await request.json()

    // 1. Server-side Zod validation
    const parseResult = medicalInquirySubmissionSchema.safeParse(json)
    if (!parseResult.success) {
      const firstError = parseResult.error.issues?.[0]?.message || 'Invalid form input.'
      return NextResponse.json(
        {
          error: firstError,
          validationErrors: parseResult.error.flatten(),
        },
        { status: 400 }
      )
    }

    const data = parseResult.data

    // 2. Generate unique reference number MSI-YYYY-XXXXXX
    let referenceNumber = generateInquiryReference()
    let attempts = 0
    while (attempts < 5) {
      const existing = await db.medicalInquiry.findUnique({
        where: { referenceNumber },
      })
      if (!existing) break
      referenceNumber = generateInquiryReference()
      attempts++
    }

    // Format phone and whatsapp with dial codes
    const fullPhone = data.phone.startsWith('+') ? data.phone : `${data.countryDialCode} ${data.phone}`
    const fullWhatsApp = data.whatsapp.startsWith('+') ? data.whatsapp : `${data.whatsappDialCode} ${data.whatsapp}`

    // 3. Create database record with default status "New"
    const inquiry = await db.medicalInquiry.create({
      data: {
        referenceNumber,
        patientName: data.patientName,
        email: data.email,
        phone: fullPhone,
        whatsapp: fullWhatsApp,
        country: data.country,
        city: data.city || null,
        age: typeof data.age === 'string' ? parseInt(data.age, 10) : data.age,
        gender: data.gender,
        treatmentId: data.treatmentId || null,
        treatmentName: data.treatmentName,
        treatmentOther: data.treatmentOther || null,
        diagnosis: data.diagnosis,
        medicalHistory: data.medicalHistory || null,
        currentCondition: data.currentCondition || null,
        preferredHospitalId: data.preferredHospitalId || null,
        preferredHospitalName: data.preferredHospitalName || 'No preference',
        preferredCity: data.preferredCity || 'No Preference',
        travelTimeline: data.travelTimeline || 'Just exploring options',
        additionalNotes: data.additionalNotes || null,
        status: 'New', // Default initial status per PRD requirement
        reports: {
          create: (data.reports || []).map((r) => ({
            fileName: r.fileName,
            storagePath: r.storagePath,
            fileType: r.fileType,
            fileSize: r.fileSize,
          })),
        },
      },
      include: {
        reports: true,
      },
    })

    return NextResponse.json({
      success: true,
      id: inquiry.id,
      referenceNumber: inquiry.referenceNumber,
      message: 'Thank you for contacting MediserveIndia. Our patient assistance team will review your inquiry.',
    })
  } catch (error) {
    console.error('Inquiry submission error:', error)
    return NextResponse.json(
      {
        error: 'We could not submit your inquiry. Your information has been preserved. Please try again.',
      },
      { status: 500 }
    )
  }
}

// GET /api/inquiries — Admin leads list with search, filter, and pagination
export async function GET(request: Request) {
  const session = await getAdminSession()
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized. Admin session required.' }, { status: 401 })
  }

  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search') || ''
    const status = searchParams.get('status') || ''
    const page = parseInt(searchParams.get('page') || '1', 10)
    const limit = parseInt(searchParams.get('limit') || '50', 10)
    const skip = (page - 1) * limit

    const whereClause: Record<string, unknown> = {}

    if (status && status !== 'all') {
      whereClause.status = status
    }

    if (search) {
      whereClause.OR = [
        { referenceNumber: { contains: search } },
        { patientName: { contains: search } },
        { email: { contains: search } },
        { phone: { contains: search } },
        { whatsapp: { contains: search } },
        { country: { contains: search } },
        { treatmentName: { contains: search } },
      ]
    }

    const [inquiries, totalCount] = await Promise.all([
      db.medicalInquiry.findMany({
        where: whereClause,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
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
      }),
      db.medicalInquiry.count({ where: whereClause }),
    ])

    return NextResponse.json({
      inquiries,
      pagination: {
        page,
        limit,
        total: totalCount,
        totalPages: Math.ceil(totalCount / limit),
      },
    })
  } catch (error) {
    console.error('Failed to fetch inquiries:', error)
    return NextResponse.json(
      { error: 'Failed to retrieve inquiries from CRM database.' },
      { status: 500 }
    )
  }
}
