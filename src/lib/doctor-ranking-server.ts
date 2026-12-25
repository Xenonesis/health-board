import { getDoctorProfileExtra } from './doctor-profiles-data'
import {
  isDelhiNcrLocation,
  rankAndFilterDoctors,
  type RankDoctorsOptions,
} from './doctor-ranking'
import type { Doctor } from './types'

/**
 * Server-only helper that enriches doctor records with mSSM editorial metadata
 * from `doctor-profiles-data.json` without bundling the 4MB JSON into the client.
 */
export function enrichDoctorWithMssm<T extends Doctor>(doctor: T): T {
  const profile = getDoctorProfileExtra(doctor.name)
  const mssmScore =
    profile && typeof profile.mssmScore === 'number' && Number.isFinite(profile.mssmScore)
      ? profile.mssmScore
      : null
  const mssmTier = profile?.mssmTier || null
  const sourceCity = profile?.sourceFile?.split('/')[1] || ''
  const isDelhiNcr =
    isDelhiNcrLocation(doctor.location, doctor.hospital) ||
    /^delhi$/i.test(sourceCity)

  return {
    ...doctor,
    mssmScore,
    mssmTier,
    isDelhiNcr,
  }
}

export function enrichAndRankDoctors<T extends Doctor>(
  doctors: T[],
  options: RankDoctorsOptions = {}
): T[] {
  const enriched = doctors.map((doctor) => enrichDoctorWithMssm(doctor))
  return rankAndFilterDoctors(enriched, options) as T[]
}
