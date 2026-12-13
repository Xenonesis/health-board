/**
 * The procedure table grew two spellings for the same department
 * ("Orthopaedics" / "Orthopedics", "Transplants" / "Organ Transplants",
 * "Neurosciences" / "Neurology"). Filters and counts must agree, so every
 * consumer resolves a row's category through this module.
 */
export const PROCEDURE_CATEGORY_ORDER = [
  'Cardiology',
  'Oncology',
  'Orthopedics',
  'Transplants',
  'Neurology',
  'Bariatric Surgery',
  'Cosmetic Surgery',
  'Fertility & IVF',
]

const CATEGORY_ALIASES: Record<string, string> = {
  cardiology: 'Cardiology',
  cardiac: 'Cardiology',
  'cardiac sciences': 'Cardiology',
  oncology: 'Oncology',
  'cancer care': 'Oncology',
  orthopedics: 'Orthopedics',
  orthopaedics: 'Orthopedics',
  'orthopedics & joint surgery': 'Orthopedics',
  transplants: 'Transplants',
  transplant: 'Transplants',
  'organ transplants': 'Transplants',
  'organ transplant': 'Transplants',
  neurology: 'Neurology',
  neurosciences: 'Neurology',
  neurosurgery: 'Neurology',
  'bariatric surgery': 'Bariatric Surgery',
  bariatric: 'Bariatric Surgery',
  'cosmetic surgery': 'Cosmetic Surgery',
  cosmetic: 'Cosmetic Surgery',
  'plastic surgery': 'Cosmetic Surgery',
  'fertility & ivf': 'Fertility & IVF',
  fertility: 'Fertility & IVF',
  ivf: 'Fertility & IVF',
}

export function canonicalProcedureCategory(raw?: string | null): string {
  const value = (raw || '').trim()
  if (!value) return 'General Surgery'
  const key = value.toLowerCase().replace(/\s+/g, ' ')
  if (CATEGORY_ALIASES[key]) return CATEGORY_ALIASES[key]
  if (key.length < 6) return value
  const partial = Object.keys(CATEGORY_ALIASES).find((alias) => key.includes(alias) || alias.includes(key))
  return partial ? CATEGORY_ALIASES[partial] : value
}

/** Ordered filter list built from the rows that actually exist, starting with All. */
export function buildProcedureCategories(procedures: { category?: string | null }[]): string[] {
  const present = new Set(procedures.map((p) => canonicalProcedureCategory(p.category)))
  present.delete('')
  const ordered = PROCEDURE_CATEGORY_ORDER.filter((category) => present.has(category))
  const extras = [...present]
    .filter((category) => !PROCEDURE_CATEGORY_ORDER.includes(category))
    .sort((a, b) => a.localeCompare(b))
  return ['All', ...ordered, ...extras]
}
