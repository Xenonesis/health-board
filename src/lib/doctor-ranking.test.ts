import { describe, it, expect } from 'vitest'
import {
  isDelhiNcrLocation,
  compareDoctorsByMssm,
  rankAndFilterDoctors,
  resolveDoctorSortKey,
} from './doctor-ranking'
import type { Doctor } from './types'

function makeDoctor(overrides: Partial<Doctor>): Doctor {
  return {
    id: overrides.id ?? 'doc-1',
    name: overrides.name ?? 'Dr. Test',
    speciality: overrides.speciality ?? 'Cardiology',
    hospital: overrides.hospital ?? 'Test Hospital',
    location: overrides.location ?? 'Saket, New Delhi, India',
    image: '',
    experience: overrides.experience ?? 20,
    rating: overrides.rating ?? 4.7,
    reviews: overrides.reviews ?? 200,
    qualifications: 'MBBS, MD',
    about: '',
    mssmScore: overrides.mssmScore,
    mssmTier: overrides.mssmTier,
    isDelhiNcr: overrides.isDelhiNcr,
  }
}

describe('isDelhiNcrLocation', () => {
  it('matches all Delhi NCR hubs', () => {
    expect(isDelhiNcrLocation('Saket, New Delhi, India')).toBe(true)
    expect(isDelhiNcrLocation('Sector 38, Gurugram, India')).toBe(true)
    expect(isDelhiNcrLocation('Sector 44, Gurgaon, India')).toBe(true)
    expect(isDelhiNcrLocation('Sector 62, Noida, India')).toBe(true)
    expect(isDelhiNcrLocation('Vaishali, Ghaziabad, India')).toBe(true)
    expect(isDelhiNcrLocation('Faridabad, Haryana, India')).toBe(true)
    expect(isDelhiNcrLocation('Delhi NCR, India')).toBe(true)
  })

  it('rejects non-Delhi NCR cities', () => {
    expect(isDelhiNcrLocation('Greams Road, Chennai, India')).toBe(false)
    expect(isDelhiNcrLocation('Aminjikarai, Chennai, India', 'MGM Healthcare')).toBe(false)
    expect(isDelhiNcrLocation('Jubilee Hills, Hyderabad, India')).toBe(false)
    expect(isDelhiNcrLocation('Bandra, Mumbai, India')).toBe(false)
    expect(isDelhiNcrLocation('Bengaluru, Karnataka, India')).toBe(false)
    expect(isDelhiNcrLocation('')).toBe(false)
  })
})

describe('compareDoctorsByMssm', () => {
  it('ranks higher numeric mSSM scores first and places null scores last', () => {
    const docs = [
      makeDoctor({ id: 'no-score', mssmScore: null, rating: 5.0 }),
      makeDoctor({ id: 'score-95', mssmScore: 95, rating: 4.5 }),
      makeDoctor({ id: 'score-98', mssmScore: 98, rating: 4.6 }),
      makeDoctor({ id: 'score-95-b', mssmScore: 95, rating: 4.9 }),
    ]

    const sorted = [...docs].sort(compareDoctorsByMssm)
    expect(sorted.map((d) => d.id)).toEqual([
      'score-98',
      'score-95-b',
      'score-95',
      'no-score',
    ])
  })
})

describe('rankAndFilterDoctors', () => {
  const sampleDoctors: Doctor[] = [
    makeDoctor({
      id: 'chennai-99',
      name: 'Dr. Chennai Top',
      location: 'Greams Road, Chennai, India',
      mssmScore: 99,
      rating: 5.0,
    }),
    makeDoctor({
      id: 'delhi-95',
      name: 'Dr. Delhi Mid',
      location: 'Saket, New Delhi, India',
      mssmScore: 95,
      rating: 4.7,
    }),
    makeDoctor({
      id: 'gurgaon-98',
      name: 'Dr. Gurgaon Top',
      location: 'Sector 38, Gurugram, India',
      mssmScore: 98,
      rating: 4.8,
    }),
    makeDoctor({
      id: 'hyd-97',
      name: 'Dr. Hyderabad Top',
      location: 'Jubilee Hills, Hyderabad, India',
      mssmScore: 97,
      rating: 4.9,
    }),
  ]

  it('filters strictly to Delhi NCR ranked by mSSM when region is delhi-ncr', () => {
    const result = rankAndFilterDoctors(sampleDoctors, {
      region: 'delhi-ncr',
      sort: 'mssm',
    })
    expect(result.map((d) => d.id)).toEqual(['gurgaon-98', 'delhi-95'])
  })

  it('promotes Delhi NCR first then other cities ranked by mSSM by default', () => {
    const result = rankAndFilterDoctors(sampleDoctors)
    expect(result.map((d) => d.id)).toEqual([
      'gurgaon-98',
      'delhi-95',
      'chennai-99',
      'hyd-97',
    ])
  })

  it('sorts globally by mSSM when sort is mssm-global', () => {
    const result = rankAndFilterDoctors(sampleDoctors, { sort: 'mssm-global' })
    expect(result.map((d) => d.id)).toEqual([
      'chennai-99',
      'gurgaon-98',
      'hyd-97',
      'delhi-95',
    ])
  })

  it('defaults unknown sort keys to mssm', () => {
    expect(resolveDoctorSortKey('unknown')).toBe('mssm')
    expect(resolveDoctorSortKey('')).toBe('mssm')
    expect(resolveDoctorSortKey('experience')).toBe('experience')
  })
})
