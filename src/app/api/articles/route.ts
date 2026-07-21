import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const limit = searchParams.get('limit')

    const where: Record<string, unknown> = {}
    if (category && category !== 'All') {
      where.category = category
    }

    let articles = await db.article.findMany({
      where,
      orderBy: { publishedAt: 'desc' },
    })

    if (limit) {
      articles = articles.slice(0, parseInt(limit))
    }

    return NextResponse.json({ articles })
  } catch (error) {
    console.error('Failed to fetch articles:', error)
    return NextResponse.json({ error: 'Failed to fetch articles' }, { status: 500 })
  }
}
