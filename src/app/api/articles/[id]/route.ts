import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  console.log('[API articles/[id]] Requested id:', id)
  try {
    const article = await db.article.findUnique({ where: { id } })
    const articleTitle = article && typeof article === 'object' && 'title' in article ? article.title : null
    console.log('[API articles/[id]] Found article:', articleTitle)
    if (!article) return NextResponse.json({ error: 'Article not found' }, { status: 404 })
    return NextResponse.json({ article })
  } catch (error) {
    console.error('Failed to get article:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
