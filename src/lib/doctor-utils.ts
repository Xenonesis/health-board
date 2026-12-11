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

export interface DoctorFullDetail {
  doctor: Doctor
  profileExtra: DoctorProfileExtra | null
  relatedDoctors: Doctor[]
  hospitalId?: string
}

export async function getDoctorFullDetail(idOrSlug: string): Promise<DoctorFullDetail | null> {
  const doctor = await findDoctorByIdOrSlug(idOrSlug)
  if (!doctor) return null

  const [allDoctors, allHospitals] = await Promise.all([
    db.doctor.findMany() as unknown as Promise<Doctor[]>,
    db.hospital.findMany() as unknown as Promise<Hospital[]>,
  ])

  const relatedDoctors = allDoctors
    .filter((d) => d.id !== doctor.id && (d.speciality === doctor.speciality || d.hospital === doctor.hospital))
    .slice(0, 3)

  const matchedHospital = allHospitals.find((h) => doesHospitalNameMatch(h.name, doctor.hospital))
  const profileExtra = getDoctorProfileExtra(doctor.name)

  return {
    doctor,
    profileExtra,
    relatedDoctors,
    hospitalId: matchedHospital?.id,
  }
}
