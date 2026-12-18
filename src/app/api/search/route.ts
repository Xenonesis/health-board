import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

interface SearchProcedure {
  id: string
  name: string
  category?: string | null
  description?: string | null
  duration?: string | null
  destinations?: unknown
  [key: string]: unknown
}

interface SearchHospital {
  id: string
  name: string
  location?: string | null
  country?: string | null
  description?: string | null
  specialities: string[]
  rating?: number | null
  [key: string]: unknown
}

interface SearchDoctor {
  id: string
  name: string
  speciality?: string | null
  hospital?: string | null
  qualifications?: string | null
  location?: string | null
  rating?: number | null
  [key: string]: unknown
}

function parseStringList(value: unknown, fallback: string[]): string[] {
  if (Array.isArray(value)) return value as string[]
  if (typeof value !== 'string') return fallback
  try {
    const parsed = JSON.parse(value.replace(/\r?\n/g, ' '))
    if (Array.isArray(parsed)) return parsed as string[]
  } catch {
    const parts = value.split(',').map((part) => part.trim()).filter(Boolean)
    if (parts.length > 0) return parts
  }
  return fallback
}

/** Lowercase, punctuation-free form so "Dr. Naresh" matches "Dr Naresh" and "Head-Neck" matches "Head Neck". */
function normalize(value: unknown): string {
  return String(value ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

function tokenize(query: string): string[] {
  return normalize(query).split(' ').filter(Boolean).slice(0, 6)
}

function matchesAllTokens(tokens: string[], fields: unknown[]): boolean {
  if (tokens.length === 0) return true
  const haystack = normalize(fields.filter(Boolean).join(' '))
  return tokens.every((token) => haystack.includes(token))
}

/** 0 = exact primary match, 3 = only secondary field matched. */
function relevance(tokens: string[], primary: unknown): number {
  const name = normalize(primary)
  const joined = tokens.join(' ')
  if (name === joined) return 0
  if (name.startsWith(joined)) return 1
  if (name.includes(joined)) return 2
  if (tokens.every((token) => name.includes(token))) return 3
  return 4
}

function byRelevanceThen<T>(items: T[], tokens: string[], primary: (item: T) => unknown, rating: (item: T) => number = () => 0): T[] {
  return items.sort((a, b) => {
    const diff = relevance(tokens, primary(a)) - relevance(tokens, primary(b))
    if (diff !== 0) return diff
    return rating(b) - rating(a)
  })
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const q = (searchParams.get('q') || '').trim()
    const type = searchParams.get('type') || 'all' // all | procedure | hospital | doctor
    const tokens = tokenize(q)

    if (tokens.length === 0) {
      return NextResponse.json({ procedures: [], hospitals: [], doctors: [] })
    }

    // The first token narrows the Supabase query; remaining tokens are ANDed in memory
    // so multi-word doctor names and "speciality + hospital" queries all match.
    const firstToken = tokens[0]
    const where = { OR: [{ name: { contains: firstToken } }] }

    const [rawProcedures, rawHospitals, rawDoctors] = await Promise.all([
      type === 'all' || type === 'procedure'
        ? db.procedure.findMany({ where })
        : Promise.resolve([]),
      type === 'all' || type === 'hospital'
        ? db.hospital.findMany({ where })
        : Promise.resolve([]),
      type === 'all' || type === 'doctor'
        ? db.doctor.findMany({ where })
        : Promise.resolve([]),
    ])
    const procedures = rawProcedures as unknown as SearchProcedure[]
    const hospitals = rawHospitals as unknown as SearchHospital[]
    const doctors = rawDoctors as unknown as SearchDoctor[]

    const matchedProcedures = byRelevanceThen(
      procedures.filter((p) =>
        matchesAllTokens(tokens, [p.name, p.category, p.description, p.duration, p.destinations])
      ),
      tokens,
      (p) => p.name
    ).slice(0, 8)

    const matchedHospitals = byRelevanceThen(
      hospitals.filter((h) =>
        matchesAllTokens(tokens, [h.name, h.location, h.country, h.description, h.specialities])
      ),
      tokens,
      (h) => h.name,
      (h) => h.rating ?? 0
    ).slice(0, 6)

    const matchedDoctors = byRelevanceThen(
      doctors.filter((d) =>
        matchesAllTokens(tokens, [d.name, d.speciality, d.hospital, d.qualifications, d.location])
      ),
      tokens,
      (d) => d.name,
      (d) => d.rating ?? 0
    ).slice(0, 8)

    return NextResponse.json({
      procedures: matchedProcedures.map((p) => ({
        ...p,
        destinations: parseStringList(p.destinations, ['India']),
      })),
      hospitals: matchedHospitals.map((h) => ({
        ...h,
        specialities: parseStringList(h.specialities, []),
      })),
      doctors: matchedDoctors,
    })
  } catch (error) {
    console.error('Search failed:', error)
    return NextResponse.json({ error: 'Search failed' }, { status: 500 })
  }
}
