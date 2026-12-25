import { describe, it, expect } from 'vitest'
import { slugifyDoctorName } from './doctor-utils'
import { getDoctorProfileExtra, normalizeDoctorKey } from './doctor-profiles-data'

describe('doctor-utils and doctor-profiles-data', () => {
  it('slugifies doctor names cleanly', () => {
    expect(slugifyDoctorName('Dr. A. B. Gopalamurugan')).toBe('dr-a-b-gopalamurugan')
    expect(slugifyDoctorName('Dr. (Prof.) SVS Deo')).toBe('dr-prof-svs-deo')
  })

  it('normalizes doctor keys across prefixes and initials', () => {
    expect(normalizeDoctorKey('Dr. A. B. Gopalamurugan')).toBe('abgopalamurugan')
    expect(normalizeDoctorKey('Dr. (Prof.) SVS Deo')).toBe('svsdeo')
    expect(normalizeDoctorKey('Dr. A. Ajay Reddy')).toBe('aajayreddy')
  })

  it('retrieves full docx profile data for the 3 sample doctors', () => {
    const chennaiDoc = getDoctorProfileExtra('Dr. A. B. Gopalamurugan')
    expect(chennaiDoc).not.toBeNull()
    expect(chennaiDoc?.mssmScore).toBe(97)
    expect(chennaiDoc?.whyStandsOut.length).toBeGreaterThanOrEqual(3)
    expect(chennaiDoc?.areasOfSpecialInterest.length).toBeGreaterThan(0)
    expect(chennaiDoc?.mssmBreakdown.length).toBe(5)

    const delhiDoc = getDoctorProfileExtra('Dr. (Prof.) SVS Deo')
    expect(delhiDoc).not.toBeNull()
    expect(delhiDoc?.mssmScore).toBe(96)
    expect(delhiDoc?.whyStandsOut.length).toBeGreaterThanOrEqual(3)
    expect(delhiDoc?.scoreScale.length).toBeGreaterThan(0)

    const hydDoc = getDoctorProfileExtra('Dr. A. Ajay Reddy')
    expect(hydDoc).not.toBeNull()
    expect(hydDoc?.mssmScore).toBe(94)
    expect(hydDoc?.clinicalExperience.length).toBeGreaterThan(0)
    expect(hydDoc?.qualificationsAndTraining.length).toBeGreaterThan(0)
  })

  it('recovers mSSM scores for alias and heroMetrics fallback doctors', () => {
    expect(getDoctorProfileExtra('Dr. Kushal Madan')?.mssmScore).toBe(91)
    expect(getDoctorProfileExtra('Dr. Manish Agarwal')?.mssmScore).toBe(89)
    expect(getDoctorProfileExtra('Dr. Manish Agarwal')?.mssmTier).toBe('RECOMMENDED')
    expect(getDoctorProfileExtra('Dr. R. Manikandan')?.mssmScore).toBe(94)
    expect(getDoctorProfileExtra('Dr. R. Manikandan')?.mssmTier).toBe('HIGHLY RECOMMENDED')
    expect(getDoctorProfileExtra('Dr. M. Manimaran')?.mssmScore).toBe(93)
    expect(getDoctorProfileExtra('Dr. Madhu Sankar')?.mssmScore).toBe(92)
    expect(getDoctorProfileExtra('Dr. Arun Sampath')?.mssmScore).toBe(91)
    expect(getDoctorProfileExtra('Dr. Sachi Sankhala')?.mssmScore).toBe(90)
    expect(getDoctorProfileExtra('Dr. G. Suresh')?.mssmScore).toBe(89)
    expect(getDoctorProfileExtra('Dr. Yuvaraj Kaliannan')?.mssmScore).toBe(88)
    expect(getDoctorProfileExtra('Dr. Rama Krishnan R')?.mssmScore).toBe(85)
    expect(getDoctorProfileExtra('Dr. Kuldeep Singh')?.mssmScore).toBeNull()
  })
})
