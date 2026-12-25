// ── Procedure ──
export interface Procedure {
  id: string
  name: string
  category: string
  description: string
  icon: string
  startingPrice: number
  destinations: string[]
  duration: string
}

// ── Hospital ──
export interface Hospital {
  id: string
  name: string
  location: string
  country: string
  image: string
  logo?: string | null
  description: string
  rating: number
  reviews: number
  accredited: boolean
  featured?: boolean
  specialities: string[]
}

// ── Doctor ──
export interface Doctor {
  id: string
  name: string
  speciality: string
  hospital: string
  location: string
  image: string
  experience: number
  rating: number
  reviews: number
  qualifications: string
  about: string
  mssmScore?: number | null
  mssmTier?: string | null
  isDelhiNcr?: boolean
}

// ── Review ──
export interface Review {
  id: string
  patientName: string
  country: string
  treatment: string
  hospital: string
  rating: number
  title: string
  content: string
  helpful: number
  verified: boolean
  createdAt: string
}

export interface ReviewSummary {
  total: number
  avgRating: number
  distribution: { stars: number; count: number; pct: number }[]
}

export interface ReviewFormData {
  patientName: string
  country: string
  treatment: string
  hospital: string
  rating: number
  title: string
  content: string
}

// ── Cost Calculator ──
export interface CostResult {
  breakdown: {
    medical: number
    accommodation: number
    companions: number
    logistics: number
    discount: number
  }
  total: number
  currency: string
  procedure: string
  destination: string
  roomType: string
  days: number
  companions: string
  note: string
}

// ── FAQ ──
export interface FAQ {
  id: string
  category: string
  question: string
  answer: string
}

// ── Quote ──
export interface QuoteFormData {
  name: string
  email: string
  phone: string
  country: string
  procedure: string
  message: string
}

// ── Search ──
export interface SearchResult {
  id: string
  name: string
  location?: string
  speciality?: string
  hospital?: string
  startingPrice?: number
  inrPrice?: number | null
  priceCurrency?: string | null
  rating?: number
}

// ── Medical Inquiry & Reports (MediserveIndia Intake System) ──

export type InquiryStatus =
  | 'New'
  | 'Contacted'
  | 'Reports Pending'
  | 'Reports Received'
  | 'Under Review'
  | 'Hospital Coordination'
  | 'Treatment Proposal Shared'
  | 'Follow-up'
  | 'Converted'
  | 'Lost'
  | 'Closed'

export interface UploadedReportItem {
  id: string
  fileName: string
  fileSize: number
  fileType: string
  storagePath: string
  uploadedAt?: string
}

export interface MedicalReport {
  id: string
  inquiryId: string
  fileName: string
  storagePath: string
  fileType: string
  fileSize: number
  createdAt: string | Date
}

export interface MedicalInquiry {
  id: string
  referenceNumber: string
  patientName: string
  email: string
  phone: string
  whatsapp: string
  country: string
  city?: string | null
  age: number
  gender: string
  treatmentId?: string | null
  treatmentName: string
  treatmentOther?: string | null
  diagnosis: string
  medicalHistory?: string | null
  currentCondition?: string | null
  preferredHospitalId?: string | null
  preferredHospitalName?: string | null
  preferredCity?: string | null
  travelTimeline?: string | null
  additionalNotes?: string | null
  status: InquiryStatus | string
  assignedTo?: string | null
  staffNotes?: string | null
  nextFollowUpAt?: string | Date | null
  reports?: MedicalReport[]
  createdAt: string | Date
  updatedAt: string | Date
}

export interface InquiryFormData {
  // Step 1: Personal Details
  patientName: string
  email: string
  countryDialCode: string
  phone: string
  whatsappDialCode: string
  whatsapp: string
  sameAsPhone: boolean
  country: string
  city: string
  age: number | ''
  gender: string

  // Step 2: Medical Information
  treatmentId: string
  treatmentName: string
  treatmentOther: string
  diagnosis: string
  medicalHistory: string
  currentCondition: string
  preferredHospitalId: string
  preferredHospitalName: string
  preferredCity: string
  travelTimeline: string
  additionalNotes: string

  // Step 3: Medical Reports
  reports: UploadedReportItem[]

  // Step 4: Consent
  consentConfirmed: boolean
}
