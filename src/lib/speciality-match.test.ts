import { describe, it, expect } from 'vitest'
import { resolveSpecialtyGroupId, matchesSpecialty } from '@/lib/speciality-match'

describe('resolveSpecialtyGroupId', () => {
  it('resolves canonical procedure categories and US/UK spellings to doctor groups', () => {
    expect(resolveSpecialtyGroupId('Cardiology')).toBe('cardio')
    expect(resolveSpecialtyGroupId('Orthopedics')).toBe('ortho')
    expect(resolveSpecialtyGroupId('Orthopaedics')).toBe('ortho')
    expect(resolveSpecialtyGroupId('Transplants')).toBe('transplants')
    expect(resolveSpecialtyGroupId('Neurology')).toBe('neuro')
    expect(resolveSpecialtyGroupId('Bariatric Surgery')).toBe('bariatric')
    expect(resolveSpecialtyGroupId('Cosmetic Surgery')).toBe('cosmetic')
    expect(resolveSpecialtyGroupId('Fertility & IVF')).toBe('fertility')
    expect(resolveSpecialtyGroupId('ENT & Head-Neck Surgery')).toBe('ent')
  })

  it('resolves raw group ids and short labels', () => {
    expect(resolveSpecialtyGroupId('cardio')).toBe('cardio')
    expect(resolveSpecialtyGroupId('Dance Therapy')).toBeNull()
    expect(resolveSpecialtyGroupId('Nephro / Urology')).toBe('nephro')
    expect(resolveSpecialtyGroupId('all')).toBe('all')
    expect(resolveSpecialtyGroupId('')).toBeNull()
  })
})

describe('matchesSpecialty', () => {
  it('matches a hospital by keyword rather than exact spelling', () => {
    expect(matchesSpecialty('Orthopedics', 'Department of Orthopaedics and Joint Replacement')).toBe(true)
    expect(matchesSpecialty('Bariatric Surgery', 'Bariatric and minimally invasive surgery')).toBe(true)
    expect(matchesSpecialty('Fertility & IVF', 'Department of IVF and Reproductive Medicine')).toBe(true)
    expect(matchesSpecialty('Transplants', 'Bone Marrow Transplant Unit')).toBe(true)
  })

  it('does not match unrelated departments', () => {
    expect(matchesSpecialty('Cardiology', 'Department of Dermatology')).toBe(false)
    expect(matchesSpecialty('ENT', 'Department of Cardiology')).toBe(false)
  })

  it('matches short codes as whole words', () => {
    expect(matchesSpecialty('ENT', 'ENT & Head Neck Surgery')).toBe(true)
    expect(matchesSpecialty('ENT', 'Neuro Sciences')).toBe(false)
  })
})
