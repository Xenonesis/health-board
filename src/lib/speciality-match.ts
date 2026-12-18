/**
 * Single source of truth for mapping department names, procedure categories
 * and deep-link values onto the directory's specialty filter groups.
 */

export interface SpecialtyGroup {
  id: string
  label: string
  shortLabel: string
  keywords: string[]
}

export const SPECIALTY_GROUPS: SpecialtyGroup[] = [
  { id: 'all', label: 'All Specialties', shortLabel: 'All', keywords: [] },
  { id: 'cardio', label: 'Cardiology & Cardiac Sciences', shortLabel: 'Cardiology', keywords: ['cardio', 'cardiac', 'vascular'] },
  { id: 'onco', label: 'Oncology & Cancer Care', shortLabel: 'Oncology', keywords: ['onco', 'cancer', 'radiation'] },
  { id: 'ortho', label: 'Orthopaedics & Joint Surgery', shortLabel: 'Orthopaedics', keywords: ['ortho', 'joint', 'spine'] },
  { id: 'gastro', label: 'Gastroenterology & GI Surgery', shortLabel: 'Gastroenterology', keywords: ['gastro', 'gi '] },
  { id: 'nephro', label: 'Nephrology & Urology', shortLabel: 'Nephro / Urology', keywords: ['nephro', 'uro'] },
  { id: 'transplants', label: 'Organ & Stem Cell Transplants', shortLabel: 'Transplants', keywords: ['transplant', 'hematology', 'bone marrow'] },
  { id: 'neuro', label: 'Neurology & Neurosurgery', shortLabel: 'Neurology', keywords: ['neuro'] },
  { id: 'bariatric', label: 'Bariatric & Metabolic', shortLabel: 'Bariatrics', keywords: ['bariatric', 'metabolic'] },
  { id: 'cosmetic', label: 'Cosmetic & Plastic Surgery', shortLabel: 'Cosmetic', keywords: ['cosmetic', 'plastic', 'aesthetic'] },
  { id: 'fertility', label: 'Fertility & Gynaecology', shortLabel: 'Fertility', keywords: ['gynec', 'gynae', 'obstetric', 'fertility', 'ivf', 'reproductive'] },
  { id: 'ent', label: 'ENT & Head-Neck Surgery', shortLabel: 'ENT', keywords: ['ent &', 'head-neck', 'head & neck', 'otolaryng', 'otorhino'] },
  { id: 'pulmo', label: 'Pulmonology & Respiratory Medicine', shortLabel: 'Pulmonology', keywords: ['pulmo', 'respirat'] },
  { id: 'rheuma', label: 'Rheumatology & Immunology', shortLabel: 'Rheumatology', keywords: ['rheuma', 'immunolog'] },
]

const SPECIALTY_ALIASES: Record<string, string> = {
  cardiology: 'cardio',
  'cardiac sciences': 'cardio',
  'cardiac surgery': 'cardio',
  'cardiology & cardiac sciences': 'cardio',
  oncology: 'onco',
  cancer: 'onco',
  'cancer care': 'onco',
  'oncology & cancer care': 'onco',
  orthopedics: 'ortho',
  orthopaedics: 'ortho',
  'orthopedics & joint surgery': 'ortho',
  'orthopaedics & joint surgery': 'ortho',
  ortho: 'ortho',
  transplants: 'transplants',
  transplant: 'transplants',
  'organ transplant': 'transplants',
  'organ transplants': 'transplants',
  'organ & stem cell transplants': 'transplants',
  neurology: 'neuro',
  neurosciences: 'neuro',
  neurosurgery: 'neuro',
  'neurology & neurosurgery': 'neuro',
  'bariatric surgery': 'bariatric',
  bariatrics: 'bariatric',
  'bariatric & metabolic': 'bariatric',
  'cosmetic surgery': 'cosmetic',
  cosmetic: 'cosmetic',
  'plastic surgery': 'cosmetic',
  'cosmetic & plastic surgery': 'cosmetic',
  'fertility & ivf': 'fertility',
  fertility: 'fertility',
  ivf: 'fertility',
  'gynecology & obstetrics': 'fertility',
  'gynaecology & obstetrics': 'fertility',
  gynecology: 'fertility',
  gynaecology: 'fertility',
  'fertility & gynaecology': 'fertility',
  'ent & head-neck surgery': 'ent',
  ent: 'ent',
  'head-neck surgery': 'ent',
  gastroenterology: 'gastro',
  'gastroenterology & gi surgery': 'gastro',
  'gi surgery': 'gastro',
  'nephrology & urology': 'nephro',
  nephrology: 'nephro',
  urology: 'nephro',
  'kidney transplant': 'nephro',
  pulmonology: 'pulmo',
  'pulmonology & respiratory medicine': 'pulmo',
  respiratory: 'pulmo',
  rheumatology: 'rheuma',
  'rheumatology & immunology': 'rheuma',
  immunology: 'rheuma',
}

/**
 * Resolve any department-ish string (group id, group label, procedure category,
 * DB speciality or URL value) to a SPECIALTY_GROUPS id. Returns 'all' for empty
 * and `null` when nothing matches.
 */
export function resolveSpecialtyGroupId(raw?: string | null): string | null {
  const value = (raw || '').trim().toLowerCase().replace(/\s+/g, ' ')
  if (!value) return null
  if (value === 'all' || value === 'all specialties') return 'all'

  const exact = SPECIALTY_GROUPS.find(
    (group) =>
      group.id === value ||
      group.shortLabel.toLowerCase() === value ||
      group.label.toLowerCase() === value
  )
  if (exact) return exact.id

  if (SPECIALTY_ALIASES[value]) return SPECIALTY_ALIASES[value]

  const partial = SPECIALTY_GROUPS.find(
    (group) => group.id !== 'all' && group.keywords.some((keyword) => value.includes(keyword))
  )
  return partial?.id ?? null
}

export function getSpecialtyGroup(raw?: string | null): SpecialtyGroup | null {
  const id = resolveSpecialtyGroupId(raw)
  if (!id) return null
  return SPECIALTY_GROUPS.find((group) => group.id === id) ?? null
}

/**
 * True when `text` (a doctor's speciality or a hospital's specialities +
 * description) belongs to the department `raw` refers to. Matching by keyword
 * keeps "Orthopedics" hitting "Orthopaedics" and "Bariatric Surgery" hitting
 * "Bariatric and minimally invasive surgery".
 */
export function matchesSpecialty(raw: string | null | undefined, text: string): boolean {
  const value = (raw || '').trim().toLowerCase()
  if (!value || value === 'all') return true
  const haystack = (text || '').toLowerCase()
  const group = getSpecialtyGroup(value)
  if (group && group.id !== 'all' && group.keywords.some((keyword) => haystack.includes(keyword))) {
    return true
  }
  if (value.length >= 4) return haystack.includes(value)
  // Short codes (ENT, GI, IVF) must match as a whole word or "Department" would match ENT.
  const escaped = value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`(^|[^a-z])${escaped}([^a-z]|$)`).test(haystack)
}
