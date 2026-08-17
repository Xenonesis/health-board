import { describe, it, expect } from 'vitest'
import {
  generateInquiryReference,
  createWhatsAppChatUrl,
  step1PersonalSchema,
  step2MedicalSchema,
  step4ConsentSchema,
  medicalInquirySubmissionSchema,
} from '@/lib/inquiry-schema'

describe('generateInquiryReference', () => {
  it('generates a valid inquiry reference code matching MSI-YYYY-XXXXXX format', () => {
    const ref = generateInquiryReference()
    const currentYear = new Date().getFullYear()
    expect(ref).toMatch(new RegExp(`^MSI-${currentYear}-\\d{6}$`))
  })

  it('generates unique references across consecutive calls', () => {
    const ref1 = generateInquiryReference()
    const ref2 = generateInquiryReference()
    expect(ref1).not.toBe(ref2)
  })
})

describe('createWhatsAppChatUrl', () => {
  it('generates standard WhatsApp Click-to-Chat URL with encoded reference', () => {
    const url = createWhatsAppChatUrl('+91 98101 47453', 'MSI-2026-001245')
    expect(url).toContain('https://wa.me/919810147453?text=')
    expect(url).toContain(encodeURIComponent('MSI-2026-001245'))
  })

  it('includes patient name and treatment if provided', () => {
    const url = createWhatsAppChatUrl(
      '+91 98101 47453',
      'MSI-2026-001245',
      'John Doe',
      'Heart Surgery'
    )
    expect(url).toContain(encodeURIComponent('John Doe'))
    expect(url).toContain(encodeURIComponent('Heart Surgery'))
  })
})

describe('step1PersonalSchema', () => {
  it('validates a complete, correct Step 1 input', () => {
    const validData = {
      patientName: 'Ahmed Al-Mansoor',
      email: 'ahmed@example.com',
      countryDialCode: '+971',
      phone: '50 123 4567',
      whatsappDialCode: '+971',
      whatsapp: '50 123 4567',
      sameAsPhone: true,
      country: 'United Arab Emirates',
      city: 'Dubai',
      age: 48,
      gender: 'Male',
    }
    const result = step1PersonalSchema.safeParse(validData)
    expect(result.success).toBe(true)
  })

  it('rejects invalid email and missing patient name', () => {
    const invalidData = {
      patientName: 'A',
      email: 'invalid-email',
      countryDialCode: '+91',
      phone: '123',
      whatsappDialCode: '+91',
      whatsapp: '123',
      sameAsPhone: false,
      country: '',
      age: -5,
      gender: 'InvalidGender',
    }
    const result = step1PersonalSchema.safeParse(invalidData)
    expect(result.success).toBe(false)
  })
})

describe('step2MedicalSchema', () => {
  it('validates standard treatment with diagnosis', () => {
    const validMedical = {
      treatmentName: 'Knee Replacement',
      diagnosis: 'Severe osteoarthritis in right knee joint causing mobility issues.',
      medicalHistory: 'Hypertension controlled with medication',
      currentCondition: 'Walking with cane',
      preferredHospitalName: 'Apollo Hospitals',
      preferredCity: 'Delhi NCR',
      travelTimeline: 'Within 1 month',
      additionalNotes: 'Need airport pickup',
    }
    const result = step2MedicalSchema.safeParse(validMedical)
    expect(result.success).toBe(true)
  })

  it('requires treatmentOther when treatment is "Other / Not Sure"', () => {
    const missingOther = {
      treatmentName: 'Other / Not Sure',
      treatmentOther: '',
      diagnosis: 'Need second opinion for chest pains.',
    }
    const result = step2MedicalSchema.safeParse(missingOther)
    expect(result.success).toBe(false)

    const withOther = {
      treatmentName: 'Other / Not Sure',
      treatmentOther: 'Rare neurological consult needed',
      diagnosis: 'Need second opinion for persistent spasms.',
    }
    const validResult = step2MedicalSchema.safeParse(withOther)
    expect(validResult.success).toBe(true)
  })
})

describe('step4ConsentSchema', () => {
  it('requires consentConfirmed to be true', () => {
    expect(step4ConsentSchema.safeParse({ consentConfirmed: true }).success).toBe(true)
    expect(step4ConsentSchema.safeParse({ consentConfirmed: false }).success).toBe(false)
  })
})
