import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getAdminSession } from '@/lib/auth'

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params
  try {
    const hospital = await db.hospital.findUnique({ where: { id } })
    if (!hospital) return NextResponse.json({ error: 'Hospital not found' }, { status: 404 })
    return NextResponse.json({ hospital })
  } catch (error) {
    console.error('Failed to get hospital:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params
  try {
    const body = await req.json()
    const hospital = await db.hospital.update({ where: { id }, data: body })
    return NextResponse.json({ success: true, hospital })
  } catch (error) {
    console.error('Failed to update hospital:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params
  try {
    await db.hospital.delete({ where: { id } })
    return NextResponse.json({ success: true, id })
  } catch (error) {
    console.error('Failed to delete hospital:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
