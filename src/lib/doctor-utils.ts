import { db } from './db'
import { doesHospitalNameMatch } from './hospital-utils'
import { getDoctorProfileExtra, type DoctorProfileExtra } from './doctor-profiles-data'
import type { Doctor, Hospital } from './types'

export function slugifyDoctorName(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export async function findDoctorByIdOrSlug(idOrSlug: string): Promise<Doctor | null> {
  const direct = (await db.doctor.findUnique({ where: { id: idOrSlug } })) as unknown as Doctor | null
  if (direct) return direct

  const all = (await db.doctor.findMany()) as unknown as Doctor[]
  const dec = decodeURIComponent(idOrSlug).toLowerCase()
  const slug = idOrSlug.toLowerCase()

  return (
    all.find(
      (d) =>
        d.id === idOrSlug ||
        d.name.toLowerCase() === dec ||
        slugifyDoctorName(d.name) === slug
    ) || null
  )
}

/**
 * Some rows come from document parsing with a slug or a header artefact as the
 * name ("dr-sanjay-kumar--gudwani", "| DOCTORPROFILE"). Turns those back into a
 * human display name without touching records that already look correct.
 */
function titleCaseSlug(slug: string): string {
  return slug
    .replace(/[._]+/g, '-')
    .split('-')
    .map((w) => w.trim())
    .filter(Boolean)
    .map((w) => (/^[A-Z]/.test(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(' ')
}

function isSlugName(name: string): boolean {
  if (!name.includes('-') && !name.includes('_')) return false
  return /^[A-Za-z0-9]+(?:[-_]+[A-Za-z0-9]+)*$/.test(name)
}

function isJunkName(name: string): boolean {
  if (/[|<>{}]/.test(name)) return true
  const words = name.replace(/^dr\.?\s+/i, '').split(/\s+/).filter(Boolean)
  if (words.length === 0) return true
  if (words.length === 1 && !/[a-z]/.test(words[0].replace(/[^a-zA-Z]/g, ''))) return true
  return false
}

function nameFromAbout(about: string): string | null {
  const match = about.match(
    /\bDr\.?\s+([A-Z][\w.]*(?:\s+[A-Z][\w.]*){1,3})\s+(?:is|brings|has|serves|works|speciali[sz]es|leads)/
  )
  if (!match) return null
  const candidate = match[1].replace(/\s+/g, ' ').trim()
  return candidate.length >= 3 ? `Dr. ${candidate}` : null
}

export function resolveDoctorDisplayName(doctor: Doctor): string {
  const raw = (doctor.name || '').trim()
  if (!raw) return `${doctor.speciality} Consultant`
  if (isSlugName(raw)) {
    const cleaned = titleCaseSlug(raw)
    return /^dr\.?\s/i.test(cleaned) ? cleaned.replace(/^dr\b\.?/i, 'Dr.') : `Dr. ${cleaned}`
  }
  if (isJunkName(raw)) {
    return nameFromAbout(doctor.about || '') || `${doctor.speciality} Consultant`
  }
  return raw
}

function normalizeDoctorRecord(raw: Doctor): Doctor {
  const displayName = resolveDoctorDisplayName(raw)
  if (displayName === raw.name) return raw

  const about = (raw.about || '').split(raw.name).join(displayName)
  return { ...raw, name: displayName, about }
}

export interface DoctorFullDetail {
  doctor: Doctor
  profileExtra: DoctorProfileExtra | null
  relatedDoctors: Doctor[]
  hospitalId?: string
}

export async function getDoctorFullDetail(idOrSlug: string): Promise<DoctorFullDetail | null> {
  const doctor = await findDoctorByIdOrSlug(idOrSlug)
  if (!doctor) return null

  const [sameSpeciality, sameHospital, allHospitals] = await Promise.all([
    db.doctor.findMany({ where: { speciality: doctor.speciality }, take: 12 }) as unknown as Promise<Doctor[]>,
    db.doctor.findMany({ where: { hospital: doctor.hospital }, take: 12 }) as unknown as Promise<Doctor[]>,
    db.hospital.findMany() as unknown as Promise<Hospital[]>,
  ])

  const relatedDoctors: Doctor[] = []
  const seenDoctorIds = new Set<string>([doctor.id])
  for (const candidate of [...sameSpeciality, ...sameHospital]) {
    if (seenDoctorIds.has(candidate.id)) continue
    seenDoctorIds.add(candidate.id)
    relatedDoctors.push(normalizeDoctorRecord(candidate))
    if (relatedDoctors.length === 3) break
  }

  const matchedHospital = allHospitals.find((h) => doesHospitalNameMatch(h.name, doctor.hospital))
  // Profile data is keyed on the parsed document name, so resolve it before renaming.
  const profileExtra = getDoctorProfileExtra(doctor.name)

  return {
    doctor: normalizeDoctorRecord(doctor),
    profileExtra,
    relatedDoctors,
    hospitalId: matchedHospital?.id,
  }
}
