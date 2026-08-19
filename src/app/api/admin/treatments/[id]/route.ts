import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getAdminSession } from '@/lib/auth'

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params
  try {
    const treatment = await db.procedure.findUnique({ where: { id } })
    if (!treatment) return NextResponse.json({ error: 'Treatment not found' }, { status: 404 })
    return NextResponse.json({ treatment })
  } catch (error) {
    console.error('Failed to get treatment:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params
  try {
    const body = await req.json()
    const treatment = await db.procedure.update({ where: { id }, data: body })
    return NextResponse.json({ success: true, treatment })
  } catch (error) {
    console.error('Failed to update treatment:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params
  try {
    await db.procedure.delete({ where: { id } })
    return NextResponse.json({ success: true, id })
  } catch (error) {
    console.error('Failed to delete treatment:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
