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
  description: string
  rating: number
  reviews: number
  accredited: boolean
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
  rating?: number
}
