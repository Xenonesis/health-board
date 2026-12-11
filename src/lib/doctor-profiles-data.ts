import profilesJson from './doctor-profiles-data.json'

export interface DoctorHeroMetric {
  value: string
  label: string
  sublabel?: string
}

export interface DoctorWhyStandsOut {
  title: string
  description: string
}

export interface DoctorMssmDimension {
  dimension: string
  rating: string
}

export interface DoctorScoreScaleItem {
  range: string
  label: string
}

export interface DoctorProfileExtra {
  sourceFile: string
  title: string
  focusLine: string
  hospitalLine: string
  recommendedBadge: string
  heroMetrics: DoctorHeroMetric[]
  mediserveView: string[]
  whyStandsOut: DoctorWhyStandsOut[]
  areasOfSpecialInterest: string[]
  clinicalExperience: string[]
  awardsAndAchievements: string[]
  qualificationsAndTraining: string[]
  researchAcademicsInnovation: string[]
  bestSuitedForIntro: string
  bestSuitedFor: string[]
  internationalSuitability: string[]
  patientRatingValue: string
  patientRatingNote: string
  mssmScore: number | null
  mssmTier: string
  mssmDisclaimer: string
  mssmBreakdown: DoctorMssmDimension[]
  scoreMeaningIntro: string
  scoreScale: DoctorScoreScaleItem[]
  importantNote: string[]
}

const PROFILES_BY_KEY = profilesJson as Record<string, DoctorProfileExtra>

export function normalizeDoctorKey(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/\([^)]*\)/g, ' ')
    .replace(/\b(dr|prof|col|brig|lt|gen|maj|padma|shri|mrs|ms|mr)\.?\b/g, ' ')
    .replace(/[^a-z0-9]+/g, '')
}

export function getDoctorProfileExtra(doctorName: string): DoctorProfileExtra | null {
  if (!doctorName) return null
  const key = normalizeDoctorKey(doctorName)
  if (!key) return null
  if (PROFILES_BY_KEY[key]) return PROFILES_BY_KEY[key]

  for (const [k, val] of Object.entries(PROFILES_BY_KEY)) {
    if (k.includes(key) || key.includes(k)) {
      return val
    }
  }
  return null
}
