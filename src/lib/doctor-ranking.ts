import type { Doctor } from './types'

export const PROMOTED_REGION = 'delhi-ncr' as const

export type DoctorSortKey =
  | 'mssm'
  | 'mssm-global'
  | 'rating'
  | 'experience'
  | 'reviews'
  | 'name'

export const DELHI_NCR_PATTERN =
  /\b(delhi|new delhi|gurgaon|gurugram|noida|greater noida|ghaziabad|faridabad|ncr)\b/i

/**
 * Determines whether a doctor belongs to the Delhi NCR region
 * based on their location (and optionally hospital name).
 */
export function isDelhiNcrLocation(
  location?: string | null,
  hospital?: string | null
): boolean {
  const combined = `${location ?? ''} ${hospital ?? ''}`.trim()
  if (!combined) return false
  return DELHI_NCR_PATTERN.test(combined)
}

export function isDoctorInDelhiNcr(
  doctor: Pick<Doctor, 'location' | 'hospital' | 'isDelhiNcr'>
): boolean {
  if (typeof doctor.isDelhiNcr === 'boolean') return doctor.isDelhiNcr
  return isDelhiNcrLocation(doctor.location, doctor.hospital)
}

export function getDoctorMssmScore(
  doctor: Pick<Doctor, 'mssmScore'>
): number | null {
  return typeof doctor.mssmScore === 'number' && Number.isFinite(doctor.mssmScore)
    ? doctor.mssmScore
    : null
}

/**
 * Compares two doctors purely by mSSM score (highest first),
 * placing doctors without a numeric score after scored doctors,
 * with rating, review count, experience, and name as tie-breakers.
 */
export function compareDoctorsByMssm(a: Doctor, b: Doctor): number {
  const scoreA = getDoctorMssmScore(a)
  const scoreB = getDoctorMssmScore(b)

  if (scoreA !== null && scoreB === null) return -1
  if (scoreA === null && scoreB !== null) return 1
  if (scoreA !== null && scoreB !== null && scoreB !== scoreA) {
    return scoreB - scoreA
  }

  if ((b.rating || 0) !== (a.rating || 0)) return (b.rating || 0) - (a.rating || 0)
  if ((b.reviews || 0) !== (a.reviews || 0)) return (b.reviews || 0) - (a.reviews || 0)
  if ((b.experience || 0) !== (a.experience || 0)) {
    return (b.experience || 0) - (a.experience || 0)
  }
  return (a.name || '').localeCompare(b.name || '')
}

/**
 * Promotes Delhi NCR doctors first, ranking within each tier by mSSM score.
 */
export function compareDoctorsDelhiNcrFirstByMssm(a: Doctor, b: Doctor): number {
  const aDelhi = isDoctorInDelhiNcr(a) ? 1 : 0
  const bDelhi = isDoctorInDelhiNcr(b) ? 1 : 0
  if (bDelhi !== aDelhi) return bDelhi - aDelhi
  return compareDoctorsByMssm(a, b)
}

export function sortDoctors(doctors: Doctor[], sort: DoctorSortKey = 'mssm'): Doctor[] {
  return [...doctors].sort((a, b) => {
    switch (sort) {
      case 'mssm':
        return compareDoctorsDelhiNcrFirstByMssm(a, b)
      case 'mssm-global':
        return compareDoctorsByMssm(a, b)
      case 'rating':
        if ((b.rating || 0) !== (a.rating || 0)) return (b.rating || 0) - (a.rating || 0)
        return (b.reviews || 0) - (a.reviews || 0)
      case 'experience':
        return (b.experience || 0) - (a.experience || 0)
      case 'reviews':
        return (b.reviews || 0) - (a.reviews || 0)
      case 'name':
        return (a.name || '').localeCompare(b.name || '')
      default:
        return compareDoctorsDelhiNcrFirstByMssm(a, b)
    }
  })
}

export interface RankDoctorsOptions {
  region?: string | null
  sort?: DoctorSortKey | string | null
}

const VALID_SORTS = new Set<DoctorSortKey>([
  'mssm',
  'mssm-global',
  'rating',
  'experience',
  'reviews',
  'name',
])

export function resolveDoctorSortKey(raw?: string | null): DoctorSortKey {
  const key = (raw || '').trim().toLowerCase() as DoctorSortKey
  return VALID_SORTS.has(key) ? key : 'mssm'
}

export function rankAndFilterDoctors(
  doctors: Doctor[],
  options: RankDoctorsOptions = {}
): Doctor[] {
  const region = (options.region || '').trim().toLowerCase()
  const sort = resolveDoctorSortKey(options.sort)

  const filtered =
    region === PROMOTED_REGION
      ? doctors.filter((doctor) => isDoctorInDelhiNcr(doctor))
      : doctors

  return sortDoctors(filtered, sort)
}
