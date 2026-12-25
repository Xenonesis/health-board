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

const DOCTOR_KEY_ALIASES: Record<string, string> = {
  kushalmadan: 'kaushalmadan',
}

function extractFallbackMssm(
  profile: DoctorProfileExtra
): { score: number; tier: string } | null {
  for (const metric of profile.heroMetrics || []) {
    const value = (metric.value || '').trim()
    const label = (metric.label || '').trim()

    // Case 1: { value: "MSSM Score", label: "94 / 100 | HIGHLY RECOMMENDED" }
    if (/mssm|mediserve\s*score/i.test(value)) {
      const labelMatch = label.match(/(\d{1,3})\s*\/\s*100(?:\s*[|·\-]\s*([^|()]+))?/i)
      if (labelMatch) {
        const score = Number(labelMatch[1])
        if (Number.isFinite(score) && score >= 0 && score <= 100) {
          return { score, tier: (labelMatch[2] || '').trim() }
        }
      }
      // Case 2: { value: "MEDISERVE SCORE89 / 100 (RECOMMENDED)" }
      const valueMatch = value.match(/(\d{1,3})\s*\/\s*100(?:\s*\(([^)]+)\))?/i)
      if (valueMatch) {
        const score = Number(valueMatch[1])
        if (Number.isFinite(score) && score >= 0 && score <= 100) {
          return { score, tier: (valueMatch[2] || '').trim() }
        }
      }
    }
  }
  return null
}

function withRecoveredMssm(profile: DoctorProfileExtra): DoctorProfileExtra {
  if (typeof profile.mssmScore === 'number' && Number.isFinite(profile.mssmScore)) {
    return profile
  }
  const recovered = extractFallbackMssm(profile)
  if (!recovered) return profile
  return {
    ...profile,
    mssmScore: recovered.score,
    mssmTier: profile.mssmTier || recovered.tier,
  }
}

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
  const rawKey = normalizeDoctorKey(doctorName)
  if (!rawKey) return null
  const key = DOCTOR_KEY_ALIASES[rawKey] || rawKey
  if (PROFILES_BY_KEY[key]) return withRecoveredMssm(PROFILES_BY_KEY[key])

  for (const [k, val] of Object.entries(PROFILES_BY_KEY)) {
    if (k.includes(key) || key.includes(k)) {
      return withRecoveredMssm(val)
    }
  }
  return null
}
