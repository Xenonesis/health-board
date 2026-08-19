import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getAdminSession } from '@/lib/auth'

export async function GET(req: NextRequest) {
  const session = await getAdminSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const category = searchParams.get('category') || undefined

  try {
    const articles = await db.article.findMany({
      where: category && category !== 'All' ? { category } : undefined,
    })
    return NextResponse.json({ articles })
  } catch (error) {
    console.error('Failed to fetch articles:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await req.json()
    if (!body.title || !body.excerpt || !body.content) {
      return NextResponse.json({ error: 'Title, excerpt, and content are required' }, { status: 400 })
    }

    const article = await db.article.create({ data: body })
    return NextResponse.json({ success: true, article }, { status: 201 })
  } catch (error) {
    console.error('Failed to create article:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
