import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getAdminSession } from '@/lib/auth'

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params
  try {
    const doctor = await db.doctor.findUnique({ where: { id } })
    if (!doctor) return NextResponse.json({ error: 'Doctor not found' }, { status: 404 })
    return NextResponse.json({ doctor })
  } catch (error) {
    console.error('Failed to get doctor:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params
  try {
    const body = await req.json()
    const doctor = await db.doctor.update({ where: { id }, data: body })
    return NextResponse.json({ success: true, doctor })
  } catch (error) {
    console.error('Failed to update doctor:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params
  try {
    await db.doctor.delete({ where: { id } })
    return NextResponse.json({ success: true, id })
  } catch (error) {
    console.error('Failed to delete doctor:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
