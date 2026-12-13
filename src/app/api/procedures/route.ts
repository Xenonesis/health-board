import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { canonicalProcedureCategory } from '@/lib/procedure-category'

function parseDestinations(value: unknown): string[] {
  if (Array.isArray(value)) return value as string[]
  if (typeof value === 'string') {
    try {
      const parsed = JSON.parse(value.replace(/\r?\n/g, ' '))
      if (Array.isArray(parsed)) return parsed as string[]
    } catch {
      return value
        .split(',')
        .map((part) => part.trim())
        .filter(Boolean)
    }
  }
  return ['India']
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const q = searchParams.get('q')
    const limit = searchParams.get('limit')

    const where: Record<string, unknown> = {}
    if (category && category !== 'All') {
      where.category = category
    }
    if (q) {
      where.OR = [{ name: { contains: q } }, { description: { contains: q } }]
    }

    let procedures = await db.procedure.findMany({ where, orderBy: { name: 'asc' } })

    if (limit) {
      procedures = procedures.slice(0, parseInt(limit, 10))
    }

    const result = procedures.map((procedure) => ({
      ...procedure,
      // Normalised so filters, counts and cards agree on one department name.
      category: canonicalProcedureCategory(procedure.category),
      description:
        typeof procedure.description === 'string' ? procedure.description.replace(/\s+/g, ' ').trim() : '',
      destinations: parseDestinations(procedure.destinations),
    }))

    return NextResponse.json({ procedures: result })
  } catch (error) {
    console.error('Failed to fetch procedures:', error)
    return NextResponse.json({ error: 'Failed to fetch procedures' }, { status: 500 })
  }
}
