import { describe, it, expect } from 'vitest'
import { slugifyHospitalName, doesHospitalNameMatch } from '@/lib/hospital-utils'
import { getHospitalProfileExtra } from '@/lib/hospital-profiles-data'

describe('hospital-utils', () => {
  it('slugifies hospital names cleanly', () => {
    expect(slugifyHospitalName('Apollo Hospitals, Greams Road, Chennai')).toBe(
      'apollo-hospitals-greams-road-chennai'
    )
    expect(slugifyHospitalName('Medanta – The Medicity')).toBe('medanta-the-medicity')
  })

  it('matches hospital names flexibly across DB and doctor records', () => {
    expect(
      doesHospitalNameMatch(
        'Apollo Hospitals, Greams Road, Chennai',
        'Apollo Hospitals, Greams Road, Chennai'
      )
    ).toBe(true)
    expect(
      doesHospitalNameMatch('Medanta – The Medicity', 'Medanta - The Medicity')
    ).toBe(true)
    expect(
      doesHospitalNameMatch('Indraprastha Apollo Hospitals', 'Apollo Hospitals, Greams Road, Chennai')
    ).toBe(false)
  })
})

describe('hospital-profiles-data', () => {
  it('returns detailed profile data for mapped hospitals', () => {
    const medanta = getHospitalProfileExtra('Medanta – The Medicity')
    expect(medanta).not.toBeNull()
    expect(medanta?.mvi?.score).toBe(96)
    expect(medanta?.overview.length).toBeGreaterThan(0)

    const apollo = getHospitalProfileExtra('Apollo Hospitals, Greams Road, Chennai')
    expect(apollo).not.toBeNull()
    expect(apollo?.specialtyGroups.length).toBeGreaterThan(0)
  })

  it('returns null for unknown hospitals', () => {
    expect(getHospitalProfileExtra('Non Existent Hospital XYZ')).toBeNull()
  })
})
