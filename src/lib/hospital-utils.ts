import { db } from '@/lib/db'
import { getHospitalProfileExtra, type HospitalProfileExtra } from '@/lib/hospital-profiles-data'
import type { Doctor, Hospital, Review } from '@/lib/types'

export function slugifyHospitalName(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export function normalizeHospitalName(name: string): string {
  return name
    .toLowerCase()
    .replace(/[–—-]/g, ' ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function doesHospitalNameMatch(a: string, b: string): boolean {
  const na = normalizeHospitalName(a)
  const nb = normalizeHospitalName(b)
  if (!na || !nb) return false
  if (na === nb) return true
  if (na.includes(nb) || nb.includes(na)) return true
  return false
}

export async function findHospitalByIdOrSlug(idOrSlug: string): Promise<Hospital | null> {
  if (!idOrSlug) return null

  const direct = (await db.hospital.findUnique({ where: { id: idOrSlug } })) as unknown as Hospital | null
  if (direct) return direct

  const all = (await db.hospital.findMany()) as unknown as Hospital[]
  const dec = decodeURIComponent(idOrSlug).toLowerCase()
  const slug = idOrSlug.toLowerCase()

  return (
    all.find(
      (h) =>
        h.id === idOrSlug ||
        h.name.toLowerCase() === dec ||
        slugifyHospitalName(h.name) === slug
    ) || null
  )
}

/**
 * Four hospital records have no parsed dossier yet. Rather than render a thin
 * page, build the profile from the verified hospital record we do have.
 */
function synthesizeHospitalProfile(hospital: Hospital): HospitalProfileExtra {
  return {
    title: hospital.name,
    code: null,
    subtitle: hospital.accredited
      ? 'JCI / NABH Accredited Multispecialty Hospital'
      : 'Verified Partner Hospital',
    intro: '',
    overview: hospital.description ? [hospital.description] : [],
    highlights: [],
    highlightPairs: [],
    specialtyGroups: hospital.specialities.length > 0 ? [{ items: hospital.specialities }] : [],
    clinicalExperience: [],
    whyConsider: [],
    internationalServices: [],
    infrastructure: [],
    technology: [],
    accreditation: hospital.accredited ? ['JCI Accredited', 'NABH Accredited'] : [],
    pricing: [],
    insurance: [],
    rehab: [],
    address: hospital.location,
    phone: null,
    mvi: null,
    rightForYou:
      'A good fit for international patients who want a verified, accredited campus with Mediserve coordinating the specialist match, itemized estimate, and travel logistics.',
    recommendation: '',
    mediserveView: [],
    sources: [],
  }
}

export interface HospitalFullDetail {
  hospital: Hospital
  profileExtra: HospitalProfileExtra | null
  doctors: Doctor[]
  reviews: Review[]
  relatedHospitals: Hospital[]
}

export async function getHospitalFullDetail(idOrSlug: string): Promise<HospitalFullDetail | null> {
  const hospital = await findHospitalByIdOrSlug(idOrSlug)
  if (!hospital) return null

  // Exact name match covers most campuses; the fuzzy pool is only a fallback, so
  // a hospital page does not pull every doctor in the directory.
  const [exactDoctors, allReviews, allHospitals] = await Promise.all([
    db.doctor.findMany({ where: { hospital: hospital.name }, take: 60 }) as Promise<Doctor[]>,
    db.patientReview.findMany({ take: 200 }) as Promise<Review[]>,
    db.hospital.findMany() as Promise<Hospital[]>,
  ])

  let doctors = exactDoctors
  if (doctors.length === 0) {
    const pool = (await db.doctor.findMany({ take: 400 })) as Doctor[]
    doctors = pool.filter((d) => doesHospitalNameMatch(d.hospital, hospital.name))
  }

  const reviews = allReviews.filter((r) => doesHospitalNameMatch(r.hospital, hospital.name))

  const cityToken = hospital.location.split(',')[0]?.trim().toLowerCase() || ''
  const cityParts = hospital.location.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean)
  const cityMatchToken = cityParts.length >= 2 ? cityParts[cityParts.length - 2] : cityToken

  const relatedHospitals = allHospitals
    .filter((h) => h.id !== hospital.id)
    .sort((a, b) => {
      const aSameCity = cityMatchToken && a.location.toLowerCase().includes(cityMatchToken) ? 1 : 0
      const bSameCity = cityMatchToken && b.location.toLowerCase().includes(cityMatchToken) ? 1 : 0
      if (aSameCity !== bSameCity) return bSameCity - aSameCity
      return (b.rating || 0) - (a.rating || 0)
    })
    .slice(0, 4)

  return {
    hospital,
    profileExtra: getHospitalProfileExtra(hospital.name) ?? synthesizeHospitalProfile(hospital),
    doctors,
    reviews,
    relatedHospitals,
  }
}
