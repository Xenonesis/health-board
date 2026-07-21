import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const treatment = searchParams.get('treatment')
    const hospital = searchParams.get('hospital')
    const limit = searchParams.get('limit')

    const where: Record<string, unknown> = {}
    if (treatment && treatment !== 'All') {
      where.treatment = { contains: treatment }
    }
    if (hospital && hospital !== 'All') {
      where.hospital = { contains: hospital }
    }

    let reviews = await db.patientReview.findMany({
      where,
      orderBy: [{ helpful: 'desc' }, { createdAt: 'desc' }],
    })

    if (limit) {
      reviews = reviews.slice(0, parseInt(limit))
    }

    // Compute summary stats
    const allReviews = await db.patientReview.findMany()
    const totalReviews = allReviews.length
    const avgRating = totalReviews > 0
      ? (allReviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1)
      : '0'
    const ratingDistribution = [5, 4, 3, 2, 1].map(stars => {
      const count = allReviews.filter(r => r.rating === stars).length
      return { stars, count, pct: totalReviews > 0 ? Math.round((count / totalReviews) * 100) : 0 }
    })

    return NextResponse.json({
      reviews,
      summary: {
        total: totalReviews,
        avgRating: parseFloat(avgRating),
        distribution: ratingDistribution,
      },
    })
  } catch (error) {
    console.error('Failed to fetch reviews:', error)
    return NextResponse.json({ error: 'Failed to fetch reviews' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { patientName, country, treatment, hospital, rating, title, content } = body

    if (!patientName || !country || !title || !content || !rating) {
      return NextResponse.json(
        { error: 'patientName, country, title, content and rating are required' },
        { status: 400 }
      )
    }

    const review = await db.patientReview.create({
      data: {
        patientName,
        country,
        treatment: treatment || '',
        hospital: hospital || '',
        rating: parseInt(rating),
        title,
        content,
        verified: false,
      },
    })

    return NextResponse.json({
      success: true,
      id: review.id,
      message: 'Thank you for your review! It will be visible after verification.',
    })
  } catch (error) {
    console.error('Failed to create review:', error)
    return NextResponse.json({ error: 'Failed to submit review' }, { status: 500 })
  }
}

// PATCH to mark a review as helpful
export async function PATCH(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json({ error: 'Review id is required' }, { status: 400 })
    }

    const review = await db.patientReview.update({
      where: { id },
      data: { helpful: { increment: 1 } },
    })

    return NextResponse.json({ success: true, helpful: review.helpful })
  } catch (error) {
    console.error('Failed to update review:', error)
    return NextResponse.json({ error: 'Failed to update review' }, { status: 500 })
  }
}
