import { z } from 'zod'

// Allowed MIME types & max file size (10 MB)
export const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024 // 10MB
export const ALLOWED_FILE_TYPES = [
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/jpg',
]

export const ALLOWED_EXTENSIONS = ['.pdf', '.jpg', '.jpeg', '.png']

const GENDERS = ['Male', 'Female', 'Other', 'Prefer not to say'] as const

// Step 1: Personal Details Schema
export const step1PersonalSchema = z.object({
  patientName: z
    .string()
    .trim()
    .min(2, { message: 'Please enter your full name (minimum 2 characters).' })
    .max(100, { message: 'Full name must not exceed 100 characters.' }),
  email: z
    .string()
    .trim()
    .min(1, { message: 'Please enter your email address.' })
    .email({ message: 'Please enter a valid email address (e.g., patient@example.com).' }),
  countryDialCode: z.string().min(1, { message: 'Dial code is required.' }),
  phone: z
    .string()
    .trim()
    .min(5, { message: 'Please enter a valid phone number (minimum 5 digits).' })
    .max(20, { message: 'Phone number is too long.' })
    .regex(/^[\d\s\-+()]+$/, { message: 'Phone number contains invalid characters.' }),
  whatsappDialCode: z.string().min(1, { message: 'WhatsApp dial code is required.' }),
  whatsapp: z
    .string()
    .trim()
    .min(5, { message: 'Please enter a valid WhatsApp number (minimum 5 digits).' })
    .max(20, { message: 'WhatsApp number is too long.' })
    .regex(/^[\d\s\-+()]+$/, { message: 'WhatsApp number contains invalid characters.' }),
  sameAsPhone: z.boolean().default(false),
  country: z.string().min(1, { message: 'Please select your country of residence.' }),
  city: z.string().trim().max(100).optional().default(''),
  age: z
    .union([z.number(), z.string()])
    .refine((val) => val !== '' && val !== undefined && val !== null, {
      message: 'Please enter patient age.',
    })
    .transform((val) => (typeof val === 'string' ? parseInt(val, 10) : val))
    .pipe(
      z
        .number({ message: 'Age must be a valid number.' })
        .int({ message: 'Age must be an integer.' })
        .min(0, { message: 'Age cannot be negative.' })
        .max(120, { message: 'Please enter a valid age between 0 and 120.' })
    ),
  gender: z.enum(GENDERS, {
    message: 'Please select a gender option.',
  }),
})

// Step 2: Medical Information Base Object Schema
export const step2MedicalBaseSchema = z.object({
  treatmentId: z.string().optional().default(''),
  treatmentName: z.string().min(1, { message: 'Please select the required treatment or medical speciality.' }),
  treatmentOther: z.string().optional().default(''),
  diagnosis: z
    .string()
    .trim()
    .min(5, { message: 'Please briefly describe the diagnosis, symptoms, or medical condition (min 5 characters).' })
    .max(2000, { message: 'Description must not exceed 2,000 characters.' }),
  medicalHistory: z.string().trim().max(2000, { message: 'Medical history must not exceed 2,000 characters.' }).optional().default(''),
  currentCondition: z.string().trim().max(2000, { message: 'Current condition must not exceed 2,000 characters.' }).optional().default(''),
  preferredHospitalId: z.string().optional().default(''),
  preferredHospitalName: z.string().optional().default('No preference'),
  preferredCity: z.string().optional().default('No Preference'),
  travelTimeline: z.string().optional().default('Just exploring options'),
  additionalNotes: z.string().trim().max(1000, { message: 'Additional notes must not exceed 1,000 characters.' }).optional().default(''),
})

export const step2MedicalSchema = step2MedicalBaseSchema.refine(
  (data) => {
    if (data.treatmentName === 'Other / Not Sure') {
      return (data.treatmentOther ?? '').trim().length >= 3
    }
    return true
  },
  {
    message: 'Please describe the treatment or medical assistance you need.',
    path: ['treatmentOther'],
  }
)

// Step 3: Medical Reports Schema
export const uploadedReportItemSchema = z.object({
  id: z.string(),
  fileName: z.string(),
  fileSize: z.number().max(MAX_FILE_SIZE_BYTES, { message: 'Each file must not exceed 10 MB.' }),
  fileType: z.string().refine((type) => ALLOWED_FILE_TYPES.includes(type), {
    message: 'Unsupported file format. Please upload PDF, JPG, JPEG, or PNG.',
  }),
  storagePath: z.string(),
  uploadedAt: z.string().optional(),
})

export const step3ReportsSchema = z.object({
  reports: z.array(uploadedReportItemSchema).max(10, { message: 'Maximum 10 medical reports can be attached.' }).default([]),
})

// Step 4: Consent Schema
export const step4ConsentSchema = z.object({
  consentConfirmed: z.literal(true, {
    message: 'You must confirm and consent before submitting your medical inquiry.',
  }),
})

// Combined Complete Submission Schema
export const medicalInquirySubmissionSchema = z
  .object({
    ...step1PersonalSchema.shape,
    ...step2MedicalBaseSchema.shape,
    ...step3ReportsSchema.shape,
    ...step4ConsentSchema.shape,
  })
  .refine(
    (data) => {
      if (data.treatmentName === 'Other / Not Sure') {
        return (data.treatmentOther ?? '').trim().length >= 3
      }
      return true
    },
    {
      message: 'Please describe the treatment or medical assistance you need.',
      path: ['treatmentOther'],
    }
  )

export type Step1PersonalInput = z.infer<typeof step1PersonalSchema>
export type Step2MedicalInput = z.infer<typeof step2MedicalSchema>
export type Step3ReportsInput = z.infer<typeof step3ReportsSchema>
export type Step4ConsentInput = z.infer<typeof step4ConsentSchema>
export type MedicalInquirySubmissionInput = z.infer<typeof medicalInquirySubmissionSchema>

// Helper to generate reference number MSI-YYYY-XXXXXX
export function generateInquiryReference(): string {
  const currentYear = new Date().getFullYear()
  const randomSuffix = Math.floor(100000 + Math.random() * 900000)
  return `MSI-${currentYear}-${randomSuffix}`
}

// Helper to construct WhatsApp Click-to-Chat URL
export function createWhatsAppChatUrl(
  whatsappNumber: string,
  referenceNumber: string,
  patientName?: string,
  treatmentName?: string
): string {
  const cleanNumber = whatsappNumber.replace(/[^\d]/g, '')
  
  let message = `Hello MediserveIndia, I recently submitted medical inquiry ${referenceNumber} and would like assistance regarding my case.`
  if (patientName && treatmentName) {
    message = `Hello MediserveIndia, my name is ${patientName}. I submitted medical inquiry ${referenceNumber} for ${treatmentName} and would like to speak with a patient coordinator.`
  }

  const encoded = encodeURIComponent(message)
  return `https://wa.me/${cleanNumber}?text=${encoded}`
}
