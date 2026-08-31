'use client'

import React, { useState } from 'react'
import {
  Shield,
  ShieldCheck,
  Star,
  ArrowRight,
  MapPin
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useQuoteStore } from '@/lib/quote-store'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'

// 10 Dimensions matching reference image exactly
const MVI_DIMENSIONS = [
  {
    id: 1,
    line1: '1. Clinical Outcomes',
    line2: '& Success Rates',
    shortDesc: 'Audited post-op survival, infection-control rates & minimal complication metrics.',
    weight: '15%',
    icon: (
      // 1. Clinical Outcomes: 3 ascending bars with upward trend arrow
      <svg className="w-7 h-7 text-[#0052cc] dark:text-sky-400" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 26h24" />
        <rect x="6.5" y="17" width="4" height="9" rx="0.5" />
        <rect x="14" y="12" width="4" height="14" rx="0.5" />
        <rect x="21.5" y="7" width="4" height="19" rx="0.5" />
        <path d="M5 14l7.5-6 6 5 8-8" />
        <path d="M22 5h4.5v4.5" />
      </svg>
    )
  },
  {
    id: 2,
    line1: '2. Specialist &',
    line2: 'Surgeon Credentials',
    shortDesc: 'NMC & international board certifications, 20+ years super-specialty surgical volume.',
    weight: '15%',
    icon: (
      // 2. Specialist & Surgeon: Doctor bust with stethoscope & coat
      <svg className="w-7 h-7 text-[#0052cc] dark:text-sky-400" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="16" cy="9" r="4.5" />
        <path d="M12.5 6.5h7" />
        <path d="M7.5 27v-2.5a5.5 5.5 0 0 1 5.5-5.5h6a5.5 5.5 0 0 1 5.5 5.5V27" />
        <path d="M13 19l3 3.5 3-3.5" />
        <path d="M11.5 16.5v3a4.5 4.5 0 0 0 9 0v-3" />
        <circle cx="20.5" cy="19.5" r="1" fill="currentColor" />
      </svg>
    )
  },
  {
    id: 3,
    line1: '3. International',
    line2: 'Patient Services',
    shortDesc: 'Dedicated multilingual concierge desks, airport transit, and local embassy liaison teams.',
    weight: '10%',
    icon: (
      // 3. International Patient Services: Concierge coordinator with patient family
      <svg className="w-7 h-7 text-[#0052cc] dark:text-sky-400" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="16" cy="8" r="3.5" />
        <path d="M11.5 17a4.5 4.5 0 0 1 9 0" />
        <circle cx="8" cy="12" r="2.8" />
        <path d="M4 22v-1a4 4 0 0 1 6.5-3.1" />
        <circle cx="24" cy="12" r="2.8" />
        <path d="M21.5 17.9A4 4 0 0 1 28 21v1" />
        <path d="M12 25h8" />
        <path d="M16 20v5" />
      </svg>
    )
  },
  {
    id: 4,
    line1: '4. Accreditation',
    line2: 'Standing',
    shortDesc: 'Continuous JCI (Joint Commission International) & NABH Level-5 clinical certifications.',
    weight: '10%',
    icon: (
      // 4. Accreditation Standing: Rosette medal with ribbon tails
      <svg className="w-7 h-7 text-[#0052cc] dark:text-sky-400" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="16" cy="11.5" r="6.5" />
        <circle cx="16" cy="11.5" r="3.2" />
        <path d="M16 3.5l1.8 2.2 2.8-.5.8 2.7 2.7 1-.3 2.8 2 2-1.3 2.5.8 2.7-2.7.9-.7 2.8-2.8-.4L16 19.5l-2.2-2-2.8.4-.7-2.8-2.7-.9.8-2.7-1.3-2.5 2-2-.3-2.8 2.7-1 .8-2.7 2.8.5L16 3.5Z" strokeWidth="1.3" />
        <path d="M12 18l-3 9.5 4-2 3 2-1.5-9.5" />
        <path d="M20 18l3 9.5-4-2-3 2 1.5-9.5" />
      </svg>
    )
  },
  {
    id: 5,
    line1: '5. Infrastructure &',
    line2: 'Technology',
    shortDesc: 'Da Vinci Xi robotics, Proton Beam therapy, 256-slice CT, and 3T intra-operative MRI.',
    weight: '10%',
    icon: (
      // 5. Infrastructure & Technology: Hospital with cross, wings & tech broadcast antennas
      <svg className="w-7 h-7 text-[#0052cc] dark:text-sky-400" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 27h24" />
        <path d="M11 27V9l5-4 5 4v18" />
        <path d="M16 11v5" />
        <path d="M13.5 13.5h5" />
        <path d="M6 27V15h5" />
        <rect x="7.5" y="17" width="2" height="2" rx="0.3" fill="currentColor" stroke="none" />
        <rect x="7.5" y="21" width="2" height="2" rx="0.3" fill="currentColor" stroke="none" />
        <path d="M21 15h5v12" />
        <rect x="22.5" y="17" width="2" height="2" rx="0.3" fill="currentColor" stroke="none" />
        <rect x="22.5" y="21" width="2" height="2" rx="0.3" fill="currentColor" stroke="none" />
        <path d="M16 5V2" />
        <path d="M12.5 3.5l1.5 2" />
        <path d="M19.5 3.5l-1.5 2" />
      </svg>
    )
  },
  {
    id: 6,
    line1: '6. Pricing Transparency',
    line2: '& Stability',
    shortDesc: 'Transparent line-item pre-travel estimates with zero hidden hospital markups.',
    weight: '10%',
    icon: (
      // 6. Pricing Transparency: Rupee symbol inside coin
      <svg className="w-7 h-7 text-[#0052cc] dark:text-sky-400" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="16" cy="16" r="12" />
        <path d="M11 9.5h10" />
        <path d="M11 13.5h10" />
        <path d="M11 9.5h5a3.2 3.2 0 0 1 0 6.4H11" />
        <path d="m15.5 15.9 5.5 7.1" />
      </svg>
    )
  },
  {
    id: 7,
    line1: '7. Location &',
    line2: 'Accessibility',
    shortDesc: 'Proximity to international airports, 4-star recovery guest suites, and low-traffic zones.',
    weight: '10%',
    icon: (
      // 7. Location & Accessibility: Pin with ground navigation wave
      <svg className="w-7 h-7 text-[#0052cc] dark:text-sky-400" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 26.5s-7.5-6.8-7.5-12.5a7.5 7.5 0 1 1 15 0c0 5.7-7.5 12.5-7.5 12.5Z" />
        <circle cx="16" cy="14" r="2.8" />
        <path d="M9 28c2.2.8 4.5 1.2 7 1.2s4.8-.4 7-1.2" strokeWidth="1.5" strokeDasharray="3 2" />
      </svg>
    )
  },
  {
    id: 8,
    line1: '8. Patient Reviews',
    line2: '& Experience',
    shortDesc: 'Verified international patient feedback, nurse-to-patient ratios, and prompt discharge.',
    weight: '10%',
    icon: (
      // 8. Patient Reviews: Chat bubble with 3 feedback dots
      <svg className="w-7 h-7 text-[#0052cc] dark:text-sky-400" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M27 15c0 5.5-4.9 10-11 10a12.5 12.5 0 0 1-4.8-1L5 26l1.8-4.5A9.4 9.4 0 0 1 5 15C5 9.5 9.9 5 16 5s11 4.5 11 10Z" />
        <circle cx="11" cy="15" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="16" cy="15" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="21" cy="15" r="1.4" fill="currentColor" stroke="none" />
      </svg>
    )
  },
  {
    id: 9,
    line1: '9. Aftercare &',
    line2: 'Rehabilitation',
    shortDesc: 'In-house physiotherapy gyms, dietitians, and 12-month post-op tele-consultation portals.',
    weight: '5%',
    icon: (
      // 9. Aftercare: Two hands cupping and supporting a heart
      <svg className="w-7 h-7 text-[#0052cc] dark:text-sky-400" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 11.5c-1.8-2.6-5-2.6-6.8 0-1.8 2.6 0 5.8 6.8 11 6.8-5.2 8.6-8.4 6.8-11-1.8-2.6-5-2.6-6.8 0Z" />
        <path d="M6.5 18c-1.5 2-1 4.5.5 6.5 2 2.2 4.8 2.8 9 2" strokeWidth="1.5" />
        <path d="M25.5 18c1.5 2 1 4.5-.5 6.5-2 2.2-4.8 2.8-9 2" strokeWidth="1.5" />
      </svg>
    )
  },
  {
    id: 10,
    line1: '10. Insurance &',
    line2: 'Payment Support',
    shortDesc: 'Global cashless TPA network, direct wire transfers, and currency exchange facilities.',
    weight: '5%',
    icon: (
      // 10. Insurance & Payment: Umbrella with 3 bottom arches and J-handle
      <svg className="w-7 h-7 text-[#0052cc] dark:text-sky-400" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M28 16A12 12 0 0 0 4 16c0 0 4-1.5 8 0 4-1.5 8 0 8 0s4-1.5 8 0Z" />
        <path d="M16 15v10a2.5 2.5 0 0 0 5 0" />
        <path d="M16 4v2" />
      </svg>
    )
  }
]

// 7 City cards with authentic architectural line illustrations
const CITIES = [
  {
    id: 'delhi',
    name: 'Delhi NCR',
    subtext1: 'Advanced care across',
    subtext2: 'all major specialities',
    hospitals: 'Medanta The Medicity, Fortis Memorial Research Institute, Artemis Hospital, Max Super Speciality, Apollo Indraprastha',
    specialties: 'Robotic Surgery, Cardiology, Oncology, Organ Transplants',
    landmark: (
      // India Gate Illustration
      <svg className="w-14 h-14 text-[#0052cc] dark:text-sky-400" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 56h48" />
        <path d="M12 56V24h40v32" />
        <path d="M10 24h44" />
        <path d="M16 24V16h32v8" />
        <path d="M22 16V10h20v6" />
        <path d="M24 56V34a8 8 0 0 1 16 0v22" />
        <line x1="18" y1="28" x2="18" y2="52" />
        <line x1="46" y1="28" x2="46" y2="52" />
        <rect x="26" y="12" width="12" height="2" />
      </svg>
    )
  },
  {
    id: 'mumbai',
    name: 'Mumbai',
    subtext1: 'World-class specialists',
    subtext2: '& advanced treatments',
    hospitals: 'Kokilaben Dhirubhai Ambani Hospital, Fortis Mulund, P.D. Hinduja Hospital, Global Hospital, Nanavati Max',
    specialties: 'Pediatric Cardiac, Bone Marrow, Robotic Joint, Cosmetic',
    landmark: (
      // Gateway of India Illustration
      <svg className="w-14 h-14 text-[#0052cc] dark:text-sky-400" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 56h52" />
        <path d="M10 56V22h44v34" />
        <path d="M8 22h48" />
        <path d="M14 22V14h36v8" />
        <path d="M22 56V30a10 10 0 0 1 20 0v26" />
        <path d="M12 22l-2-6h4l-2 6" />
        <path d="M52 22l-2-6h4l-2 6" />
        <circle cx="16" cy="28" r="2" />
        <circle cx="48" cy="28" r="2" />
        <path d="M28 14c0-4 8-4 8 0" />
      </svg>
    )
  },
  {
    id: 'chennai',
    name: 'Chennai',
    subtext1: 'Excellence in cardiac care,',
    subtext2: 'transplants & more',
    hospitals: 'Apollo Hospitals Greams Road, MGM Healthcare, MIOT International, Gleneagles HealthCity',
    specialties: 'Heart & Lung Transplants, Proton Beam Therapy, Orthopedics, Ophthalmology',
    landmark: (
      // South Indian Temple Gopuram
      <svg className="w-14 h-14 text-[#0052cc] dark:text-sky-400" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 56h40" />
        <path d="M16 56V44h32v12" />
        <path d="M18 44V34h28v10" />
        <path d="M21 34V24h22v10" />
        <path d="M24 24V14h16v10" />
        <path d="M27 14V6h10v8" />
        <path d="M26 56V48a6 6 0 0 1 12 0v8" />
        <line x1="14" y1="44" x2="50" y2="44" />
        <line x1="16" y1="34" x2="48" y2="34" />
        <line x1="19" y1="24" x2="45" y2="24" />
        <line x1="22" y1="14" x2="42" y2="14" />
        <circle cx="32" cy="4" r="1.5" />
      </svg>
    )
  },
  {
    id: 'hyderabad',
    name: 'Hyderabad',
    subtext1: 'Advanced oncology,',
    subtext2: 'transplants & minimal invasive care',
    hospitals: 'Yashoda Hospitals, Apollo Jubilee Hills, AIG Hospitals, KIMS Hospitals',
    specialties: 'Gastroenterology & Liver, Robotic Oncology, Kidney Care, Neurosurgery',
    landmark: (
      // Charminar Illustration
      <svg className="w-14 h-14 text-[#0052cc] dark:text-sky-400" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 56h44" />
        <path d="M14 56V24h36v32" />
        <path d="M12 24h40" />
        <path d="M11 56V12l3-4 3 4v44" />
        <path d="M47 56V12l3-4 3 4v44" />
        <path d="M22 56V34a10 10 0 0 1 20 0v22" />
        <path d="M24 24V16h16v8" />
        <circle cx="32" cy="20" r="2" />
      </svg>
    )
  },
  {
    id: 'bangalore',
    name: 'Bangalore',
    subtext1: 'Leading experts in oncology,',
    subtext2: 'neurosciences & robotics',
    hospitals: 'Manipal Hospitals, Narayana Health City, Fortis Cunningham Road, Aster CMI',
    specialties: 'Pediatric Cardiac, Bone Marrow, Robotic Neurology, CyberKnife',
    landmark: (
      // Vidhana Soudha Illustration
      <svg className="w-14 h-14 text-[#0052cc] dark:text-sky-400" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 56h52" />
        <path d="M12 56V28h40v28" />
        <path d="M8 28h48" />
        <path d="M22 28V18a10 10 0 0 1 20 0v10" />
        <path d="M32 10v8" />
        <circle cx="32" cy="8" r="1.5" fill="currentColor" />
        <path d="M24 56V40a8 8 0 0 1 16 0v16" />
        <line x1="16" y1="28" x2="16" y2="56" />
        <line x1="48" y1="28" x2="48" y2="56" />
      </svg>
    )
  },
  {
    id: 'kolkata',
    name: 'Kolkata',
    subtext1: 'Trusted care in cardiac,',
    subtext2: 'oncology & complex surgery',
    hospitals: 'Apollo Multispeciality Hospitals, Medica Superspecialty, Fortis Anandapur',
    specialties: 'Cardiology, Radiation Oncology, Joint Replacement, Urology',
    landmark: (
      // Howrah Bridge Illustration
      <svg className="w-14 h-14 text-[#0052cc] dark:text-sky-400" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 52h56" />
        <path d="M8 52V18l24 16 24-16v34" />
        <path d="M8 18h48" />
        <line x1="18" y1="25" x2="18" y2="52" />
        <line x1="32" y1="34" x2="32" y2="52" />
        <line x1="46" y1="25" x2="46" y2="52" />
        <line x1="8" y1="18" x2="32" y2="52" />
        <line x1="56" y1="18" x2="32" y2="52" />
      </svg>
    )
  },
  {
    id: 'more-cities',
    name: 'More Cities',
    subtext1: 'Ahmedabad, Pune,',
    subtext2: 'Jaipur & many more',
    hospitals: 'Marengo CIMS Ahmedabad, Ruby Hall Clinic Pune, Manipal Hospitals Jaipur',
    specialties: 'IVF & Fertility, Ayurveda, Bariatrics, Dental, Rehabilitation',
    landmark: (
      // 9 Dots Matrix Hub Icon
      <svg className="w-14 h-14 text-[#0052cc] dark:text-sky-400" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="18" cy="18" r="3.5" fill="currentColor" />
        <circle cx="32" cy="18" r="3.5" fill="currentColor" />
        <circle cx="46" cy="18" r="3.5" fill="currentColor" />
        <circle cx="18" cy="32" r="3.5" fill="currentColor" />
        <circle cx="32" cy="32" r="3.5" fill="currentColor" />
        <circle cx="46" cy="32" r="3.5" fill="currentColor" />
        <circle cx="18" cy="46" r="3.5" fill="currentColor" />
        <circle cx="32" cy="46" r="3.5" fill="currentColor" />
        <circle cx="46" cy="46" r="3.5" fill="currentColor" />
      </svg>
    )
  }
]

export function TheHospitalsWeTrust() {
  const [isMviModalOpen, setIsMviModalOpen] = useState(false)
  const [selectedCity, setSelectedCity] = useState<typeof CITIES[0] | null>(null)
  const { openModal } = useQuoteStore()

  return (
    <section className="py-16 sm:py-24 bg-[#f8fbff] dark:bg-[#030712] text-slate-900 dark:text-slate-100 transition-colors relative overflow-hidden border-b border-[#e2ecf9] dark:border-slate-800">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-0 left-1/3 w-[650px] h-[650px] bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[550px] h-[550px] bg-emerald-500/5 dark:bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#0052cc] text-white text-xs font-mono font-bold tracking-wider uppercase shadow-xs mb-4">
            <span>SECTION 5</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#0a1c3b] dark:text-white uppercase font-sans">
            THE HOSPITALS WE TRUST
          </h2>

          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 font-sans max-w-2xl mx-auto leading-relaxed">
            Not every hospital is right for every patient. That&apos;s why we evaluate<br className="hidden sm:inline" />
            them before we recommend them.
          </p>

          {/* Hairline Pulse Divider */}
          <div className="flex items-center justify-center gap-3 mt-4 text-[#0052cc] dark:text-sky-400 max-w-xs mx-auto">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-slate-300 dark:to-slate-700" />
            <svg className="w-9 h-4 stroke-current fill-none stroke-2 shrink-0" viewBox="0 0 36 16">
              <path d="M0 8h9l3-6 4 12 3-8 3 4 3-2h11" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-slate-300 dark:to-slate-700" />
          </div>
        </div>

        {/* 1. Top Card: THE MEDISERVE VERIFIED INDEX™ (MVI) */}
        <div className="relative mb-6 rounded-[24px] bg-white dark:bg-[#070e1b] border border-[#dce7f6] dark:border-slate-800 shadow-[0_8px_30px_rgba(0,82,204,0.04)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.7)] p-6 sm:p-7 lg:p-8 transition-all">
          
          {/* Heartbeat pulse widget breaking top border in center */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white dark:bg-[#070e1b] px-3 flex items-center justify-center">
            <svg className="w-9 h-5 text-[#0052cc] dark:text-sky-400" viewBox="0 0 36 18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M0 9h9l3-7 4 14 3-10 3 5 3-2h11" />
            </svg>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
            
            {/* Left Column: Laurel Badge, MVI Headline, Description, Benchmark & Button */}
            <div className="lg:col-span-5 flex flex-col justify-between h-full border-b lg:border-b-0 lg:border-r border-[#e2ecf9] dark:border-slate-800 pb-6 lg:pb-0 lg:pr-7">
              <div>
                {/* Top Part: Laurel Wreath + Heading */}
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-3">
                  {/* Gold Laurel Wreath Graphic with center shield */}
                  <div className="relative w-28 h-28 sm:w-32 sm:h-32 flex-shrink-0 flex items-center justify-center">
                    <svg className="w-full h-full text-[#d49b28]" viewBox="0 0 140 140" fill="none" stroke="currentColor">
                      <defs>
                        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f59e0b" />
                          <stop offset="50%" stopColor="#d97706" />
                          <stop offset="100%" stopColor="#b45309" />
                        </linearGradient>
                      </defs>
                      
                      {/* Left Laurel Branch */}
                      <path d="M42 110C24 90 22 46 52 24" stroke="url(#goldGrad)" strokeWidth="3" strokeLinecap="round" />
                      {/* Paired Laurel leaves left */}
                      <path d="M34 100c-6-4-8-12-5-19 3 2 6 7 5 19Z" fill="url(#goldGrad)" />
                      <path d="M44 95c-5 4-11 4-17 0 5-3 10-2 17 0Z" fill="url(#goldGrad)" />
                      <path d="M26 80c-7-4-8-13-4-20 3 3 6 8 4 20Z" fill="url(#goldGrad)" />
                      <path d="M37 76c-6 4-12 3-17-1 5-4 11-2 17 1Z" fill="url(#goldGrad)" />
                      <path d="M27 60c-7-4-8-13-3-19 3 3 6 8 3 19Z" fill="url(#goldGrad)" />
                      <path d="M38 56c-6 3-12 2-17-2 5-3 11-1 17 2Z" fill="url(#goldGrad)" />
                      <path d="M34 40c-6-5-6-13-1-18 3 3 5 8 1 18Z" fill="url(#goldGrad)" />
                      <path d="M44 38c-5 4-11 2-15-3 5-3 10-1 15 3Z" fill="url(#goldGrad)" />
                      <path d="M48 26c-4-6-2-13 4-16 2 4 2 9-4 16Z" fill="url(#goldGrad)" />

                      {/* Right Laurel Branch */}
                      <path d="M98 110C116 90 118 46 88 24" stroke="url(#goldGrad)" strokeWidth="3" strokeLinecap="round" />
                      {/* Paired Laurel leaves right */}
                      <path d="M106 100c6-4 8-12 5-19-3 2-6 7-5 19Z" fill="url(#goldGrad)" />
                      <path d="M96 95c5 4 11 4 17 0-5-3-10-2-17 0Z" fill="url(#goldGrad)" />
                      <path d="M114 80c7-4 8-13 4-20-3 3-6 8-4 20Z" fill="url(#goldGrad)" />
                      <path d="M103 76c6 4 12 3 17-1-5-4-11-2-17 1Z" fill="url(#goldGrad)" />
                      <path d="M113 60c7-4 8-13 3-19-3 3-6 8-3 19Z" fill="url(#goldGrad)" />
                      <path d="M102 56c6 3 12 2 17-2-5-3-11-1-17 2Z" fill="url(#goldGrad)" />
                      <path d="M106 40c6-5 6-13 1-18-3 3-5 8-1 18Z" fill="url(#goldGrad)" />
                      <path d="M96 38c5 4 11 2 15-3-5-3-10-1-15 3Z" fill="url(#goldGrad)" />
                      <path d="M92 26c4-6 2-13-4-16-2 4-2 9 4 16Z" fill="url(#goldGrad)" />

                      {/* Bottom Ribbon Knot & loops */}
                      <path d="M60 114c-6 2-12 8-14 14 6-2 11-6 14-14Z" fill="url(#goldGrad)" />
                      <path d="M80 114c6 2 12 8 14 14-6-2-11-6-14-14Z" fill="url(#goldGrad)" />
                      <circle cx="70" cy="114" r="4.5" fill="url(#goldGrad)" />
                    </svg>

                    {/* Central Shield with MVI Emblem */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#0a1c3b] dark:bg-slate-900 border-2 border-amber-400 flex items-center justify-center shadow-md mb-0.5">
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      </div>
                      <div className="font-extrabold text-base sm:text-lg text-[#0a1c3b] dark:text-white leading-none font-sans tracking-wide">
                        MVI
                      </div>
                      <div className="text-[7px] sm:text-[7.5px] font-mono font-bold text-slate-800 dark:text-slate-200 uppercase tracking-tight mt-0.5 leading-[1.1]">
                        MEDISERVE<br />VERIFIED INDEX
                      </div>
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="font-sans font-extrabold text-lg sm:text-xl text-[#0a1c3b] dark:text-white leading-tight">
                      THE MEDISERVE VERIFIED INDEX™ (MVI)
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#0052cc] dark:text-sky-400 font-semibold mt-1 leading-snug">
                      Our proprietary system for evaluating the hospitals we recommend.
                    </p>
                  </div>
                </div>

                {/* Description text */}
                <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed mb-4 text-center sm:text-left">
                  MVI score is based on <strong className="font-semibold text-slate-900 dark:text-white">10 critical dimensions</strong> that ensure the highest standards of care, safety and patient experience.
                </p>

                {/* Benchmark Score Callout Box */}
                <div className="p-3 sm:p-3.5 rounded-xl bg-[#f8fbff] dark:bg-slate-900/90 border border-[#dce7f6] dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 mb-5">
                  <div className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug max-w-[190px] text-center sm:text-left">
                    Only hospitals that meet our benchmark make the Mediserve recommended list.
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right">
                      <div className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-tight">MVI SCORE</div>
                      <div className="text-2xl sm:text-3xl font-extrabold text-[#16a34a] font-mono leading-none">
                        90<span className="text-xs font-normal text-slate-400">+/100</span>
                      </div>
                    </div>
                    <div className="h-8 w-px bg-slate-200 dark:bg-slate-700" />
                    <div>
                      <div className="flex text-[#f59e0b] gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-[#f59e0b]" />
                        ))}
                      </div>
                      <div className="text-[8.5px] font-mono text-[#0052cc] dark:text-sky-400 mt-1 whitespace-nowrap font-medium">
                        Trusted. Evaluated. Recommended.
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Explore How MVI Works Action Button */}
              <div>
                <button
                  type="button"
                  onClick={() => setIsMviModalOpen(true)}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-[#0052cc] text-[#0052cc] dark:text-sky-400 dark:border-sky-500 bg-white dark:bg-transparent hover:bg-[#0052cc] hover:text-white dark:hover:bg-sky-500 dark:hover:text-slate-900 text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer group shadow-2xs"
                >
                  <Shield className="w-4 h-4" />
                  <span>Explore How MVI Works</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

            </div>

            {/* Right Column: 10 Critical Dimensions Grid */}
            <div className="lg:col-span-7 flex flex-col justify-center h-full">
              <div className="text-sm font-bold text-[#0052cc] dark:text-sky-400 mb-5 text-center">
                We evaluate hospitals across 10 critical dimensions
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4">
                {MVI_DIMENSIONS.map((dim) => (
                  <div
                    key={dim.id}
                    className="flex flex-col items-center text-center p-2 rounded-2xl bg-white dark:bg-slate-900/60 hover:bg-[#f0f6ff] dark:hover:bg-slate-800 border border-transparent hover:border-[#cbe0fc] hover:shadow-sm transition-all duration-200 group cursor-default"
                  >
                    <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full border border-[#cbe0fc] dark:border-sky-500/30 bg-[#f0f6ff] dark:bg-sky-950/40 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform shadow-2xs">
                      {dim.icon}
                    </div>
                    <span className="text-[11px] font-semibold text-slate-800 dark:text-slate-200 leading-tight">
                      {dim.line1}<br />{dim.line2}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* 2. Bottom Card: FIND TRUSTED HOSPITALS ACROSS INDIA */}
        <div className="rounded-[24px] bg-white dark:bg-[#070e1b] border border-[#dce7f6] dark:border-slate-800 shadow-[0_8px_30px_rgba(0,82,204,0.04)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.7)] p-6 sm:p-8 transition-all mb-6">
          
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#0a1c3b] dark:text-white uppercase tracking-tight font-sans">
              FIND TRUSTED HOSPITALS ACROSS INDIA
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
              Choose your city and we&apos;ll help you find the right hospital, the right specialist and the right treatment.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            {/* Left Dotted India Map Visual */}
            <div className="lg:col-span-3 flex items-center justify-center p-2">
              <div className="relative w-52 h-60 sm:w-60 sm:h-68 flex items-center justify-center">
                {/* Stylized Dotted India Map SVG */}
                <svg className="w-full h-full text-slate-400 dark:text-slate-600" viewBox="0 0 200 240" fill="none">
                  {/* Grid of Map Matrix Dots */}
                  <g fill="currentColor" opacity="0.55">
                    {/* North (Kashmir/Punjab/Delhi) */}
                    <circle cx="80" cy="25" r="2" />
                    <circle cx="90" cy="25" r="2" />
                    <circle cx="75" cy="35" r="2" />
                    <circle cx="85" cy="35" r="2" />
                    <circle cx="95" cy="35" r="2" />
                    <circle cx="70" cy="45" r="2" />
                    <circle cx="80" cy="45" r="2" />
                    <circle cx="90" cy="45" r="2" />
                    <circle cx="100" cy="45" r="2" />

                    {/* Central / West (Rajasthan, Gujarat, MP) */}
                    <circle cx="50" cy="65" r="2" />
                    <circle cx="60" cy="65" r="2" />
                    <circle cx="70" cy="65" r="2" />
                    <circle cx="80" cy="65" r="2" />
                    <circle cx="90" cy="65" r="2" />
                    <circle cx="100" cy="65" r="2" />
                    <circle cx="110" cy="65" r="2" />
                    
                    <circle cx="45" cy="85" r="2" />
                    <circle cx="55" cy="85" r="2" />
                    <circle cx="65" cy="85" r="2" />
                    <circle cx="75" cy="85" r="2" />
                    <circle cx="85" cy="85" r="2" />
                    <circle cx="95" cy="85" r="2" />
                    <circle cx="105" cy="85" r="2" />
                    <circle cx="115" cy="85" r="2" />
                    <circle cx="125" cy="85" r="2" />
                    <circle cx="135" cy="85" r="2" />
                    <circle cx="145" cy="85" r="2" />

                    {/* East (Bengal, Northeast) */}
                    <circle cx="155" cy="75" r="2" />
                    <circle cx="165" cy="75" r="2" />
                    <circle cx="175" cy="75" r="2" />
                    <circle cx="130" cy="95" r="2" />
                    <circle cx="140" cy="95" r="2" />

                    {/* Deccan / West Coast (Maharashtra, Goa, Telangana) */}
                    <circle cx="55" cy="110" r="2" />
                    <circle cx="65" cy="110" r="2" />
                    <circle cx="75" cy="110" r="2" />
                    <circle cx="85" cy="110" r="2" />
                    <circle cx="95" cy="110" r="2" />
                    <circle cx="105" cy="110" r="2" />
                    <circle cx="115" cy="110" r="2" />

                    <circle cx="60" cy="130" r="2" />
                    <circle cx="70" cy="130" r="2" />
                    <circle cx="80" cy="130" r="2" />
                    <circle cx="90" cy="130" r="2" />
                    <circle cx="100" cy="130" r="2" />
                    <circle cx="110" cy="130" r="2" />

                    {/* South (Karnataka, AP, Tamil Nadu, Kerala) */}
                    <circle cx="65" cy="150" r="2" />
                    <circle cx="75" cy="150" r="2" />
                    <circle cx="85" cy="150" r="2" />
                    <circle cx="95" cy="150" r="2" />
                    <circle cx="105" cy="150" r="2" />

                    <circle cx="70" cy="170" r="2" />
                    <circle cx="80" cy="170" r="2" />
                    <circle cx="90" cy="170" r="2" />
                    <circle cx="100" cy="170" r="2" />

                    <circle cx="75" cy="190" r="2" />
                    <circle cx="85" cy="190" r="2" />
                    <circle cx="95" cy="190" r="2" />

                    <circle cx="85" cy="210" r="2" />
                  </g>

                  {/* 6 Teardrop Blue Location Pins with White Dot */}
                  {/* Delhi */}
                  <g className="cursor-pointer group" onClick={() => setSelectedCity(CITIES[0])}>
                    <path d="M82 46c-3.3 0-6 2.7-6 6 0 4.5 6 10 6 10s6-5.5 6-10c0-3.3-2.7-6-6-6z" fill="#0052cc" />
                    <circle cx="82" cy="52" r="2" fill="white" />
                  </g>

                  {/* Mumbai */}
                  <g className="cursor-pointer group" onClick={() => setSelectedCity(CITIES[1])}>
                    <path d="M58 108c-3.3 0-6 2.7-6 6 0 4.5 6 10 6 10s6-5.5 6-10c0-3.3-2.7-6-6-6z" fill="#0052cc" />
                    <circle cx="58" cy="114" r="2" fill="white" />
                  </g>

                  {/* Kolkata */}
                  <g className="cursor-pointer group" onClick={() => setSelectedCity(CITIES[5])}>
                    <path d="M140 94c-3.3 0-6 2.7-6 6 0 4.5 6 10 6 10s6-5.5 6-10c0-3.3-2.7-6-6-6z" fill="#0052cc" />
                    <circle cx="140" cy="100" r="2" fill="white" />
                  </g>

                  {/* Hyderabad */}
                  <g className="cursor-pointer group" onClick={() => setSelectedCity(CITIES[3])}>
                    <path d="M88 128c-3.3 0-6 2.7-6 6 0 4.5 6 10 6 10s6-5.5 6-10c0-3.3-2.7-6-6-6z" fill="#0052cc" />
                    <circle cx="88" cy="134" r="2" fill="white" />
                  </g>

                  {/* Bangalore */}
                  <g className="cursor-pointer group" onClick={() => setSelectedCity(CITIES[4])}>
                    <path d="M78 160c-3.3 0-6 2.7-6 6 0 4.5 6 10 6 10s6-5.5 6-10c0-3.3-2.7-6-6-6z" fill="#0052cc" />
                    <circle cx="78" cy="166" r="2" fill="white" />
                  </g>

                  {/* Chennai */}
                  <g className="cursor-pointer group" onClick={() => setSelectedCity(CITIES[2])}>
                    <path d="M96 168c-3.3 0-6 2.7-6 6 0 4.5 6 10 6 10s6-5.5 6-10c0-3.3-2.7-6-6-6z" fill="#0052cc" />
                    <circle cx="96" cy="174" r="2" fill="white" />
                  </g>
                </svg>
              </div>
            </div>

            {/* Right 7 City Landmark Cards */}
            <div className="lg:col-span-9">
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                {CITIES.map((city) => (
                  <div
                    key={city.id}
                    onClick={() => setSelectedCity(city)}
                    className="flex flex-col items-center justify-between p-3.5 rounded-2xl bg-[#fbfdff] dark:bg-slate-900/60 hover:bg-white dark:hover:bg-slate-800 border border-[#dce7f6] dark:border-slate-800 hover:border-[#0052cc] hover:shadow-lg dark:hover:shadow-[0_8px_25px_rgba(0,0,0,0.6)] cursor-pointer transition-all duration-300 group text-center min-h-[210px]"
                  >
                    {/* Landmark Graphic */}
                    <div className="h-16 flex items-center justify-center group-hover:scale-105 transition-transform">
                      {city.landmark}
                    </div>

                    <div className="my-auto">
                      <h4 className="font-bold text-xs sm:text-sm text-[#0a1c3b] dark:text-white group-hover:text-[#0052cc] dark:group-hover:text-sky-400 transition-colors">
                        {city.name}
                      </h4>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 leading-tight">
                        {city.subtext1}<br />{city.subtext2}
                      </p>
                    </div>

                    <div className="pt-2 text-[#0052cc] dark:text-sky-400 group-hover:translate-x-1 transition-transform">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* 3. Bottom Reassurance Strip (Pill Banner) */}
        <div className="rounded-[20px] bg-white dark:bg-[#070e1b] border border-[#dce7f6] dark:border-slate-800 shadow-sm p-4 sm:p-5 flex flex-col lg:flex-row items-center justify-between gap-6">
          
          {/* Left Headline */}
          <div className="flex items-center gap-3.5 text-center sm:text-left">
            <div className="w-12 h-12 rounded-xl bg-[#0052cc] text-white flex items-center justify-center shadow-xs shrink-0">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <h4 className="font-bold text-sm sm:text-base text-[#0a1c3b] dark:text-white">
                Your health is too important to leave to chance.
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                With Mediserve, you&apos;re in safe hands.
              </p>
            </div>
          </div>

          <div className="hidden lg:block h-10 w-px bg-slate-200 dark:bg-slate-800" />

          {/* Right 4 Pillars */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 text-xs text-slate-700 dark:text-slate-300 font-medium w-full lg:w-auto">
            {/* Pillar 1 */}
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900 flex items-center justify-center text-[#0052cc] dark:text-sky-400 shrink-0">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="2" />
                  <path d="M16 7V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v3" />
                  <line x1="12" y1="11" x2="12" y2="17" />
                  <line x1="9" y1="14" x2="15" y2="14" />
                </svg>
              </div>
              <div className="leading-tight">
                <div className="font-bold text-[#0a1c3b] dark:text-white">30+ Years</div>
                <div className="text-slate-500 dark:text-slate-400">of Experience</div>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900 flex items-center justify-center text-[#0052cc] dark:text-sky-400 shrink-0">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <div className="leading-tight">
                <div className="font-bold text-[#0a1c3b] dark:text-white">Personalized</div>
                <div className="text-slate-500 dark:text-slate-400">Guidance</div>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900 flex items-center justify-center text-[#0052cc] dark:text-sky-400 shrink-0">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                  <path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l1-1 1 1c.87.78 2.18.75 3-.07a2.17 2.17 0 0 0 0-3.08L12 5Z" />
                </svg>
              </div>
              <div className="leading-tight">
                <div className="font-bold text-[#0a1c3b] dark:text-white">End-to-End</div>
                <div className="text-slate-500 dark:text-slate-400">Support</div>
              </div>
            </div>

            {/* Pillar 4 */}
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900 flex items-center justify-center text-[#0052cc] dark:text-sky-400 shrink-0">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                  <path d="M2 12h20" />
                </svg>
              </div>
              <div className="leading-tight">
                <div className="font-bold text-[#0a1c3b] dark:text-white">Trusted by Patients</div>
                <div className="text-slate-500 dark:text-slate-400">from 30+ Countries</div>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* MVI Deep Dive Modal */}
      <Dialog open={isMviModalOpen} onOpenChange={setIsMviModalOpen}>
        <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto p-6 sm:p-8">
          <DialogHeader>
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-mono font-bold w-fit mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>THE MEDISERVE VERIFIED INDEX™ AUDIT</span>
            </div>
            <DialogTitle className="text-xl sm:text-2xl font-serif font-bold text-slate-900 dark:text-white">
              How the 100-Point MVI Hospital Audit Works
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Every hospital on MediserveIndia undergoes continuous, rigorous auditing across 10 medical dimensions before being recommended to international travelers.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 my-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {MVI_DIMENSIONS.map((dim) => (
                <div key={dim.id} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-900 dark:text-white">
                      {dim.line1} {dim.line2}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 font-bold">
                      {dim.weight}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    {dim.shortDesc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Only hospitals scoring <strong className="text-emerald-600 dark:text-emerald-400 font-mono font-bold">90+/100</strong> are approved.
            </div>
            <button
              type="button"
              onClick={() => {
                setIsMviModalOpen(false)
                openModal('MVI Verified Hospital Inquiry')
              }}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#0052cc] text-white hover:bg-blue-700 text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-sm"
            >
              <span>Get MVI-Rated Hospital Recommendations</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* City Detail Dialog */}
      <Dialog open={!!selectedCity} onOpenChange={(open) => !open && setSelectedCity(null)}>
        {selectedCity && (
          <DialogContent className="max-w-lg p-6">
            <DialogHeader>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#0052cc]" />
                <span className="text-xs font-mono font-bold text-slate-500 uppercase">Hospital Hub</span>
              </div>
              <DialogTitle className="text-xl font-serif font-bold text-slate-900 dark:text-white mt-1">
                {selectedCity.name} Hospital Network
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-600 dark:text-slate-400">
                {selectedCity.subtext1} {selectedCity.subtext2}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 my-4 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                <strong className="text-slate-900 dark:text-white block font-semibold">Key Accredited Hospitals:</strong>
                <p className="text-slate-600 dark:text-slate-300">{selectedCity.hospitals}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                <strong className="text-slate-900 dark:text-white block font-semibold">Flagship Specialties:</strong>
                <p className="text-slate-600 dark:text-slate-300">{selectedCity.specialties}</p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  const cityName = selectedCity.name
                  setSelectedCity(null)
                  openModal(`Hospital in ${cityName}`)
                }}
                className="w-full px-4 py-2.5 rounded-xl bg-[#0052cc] text-white hover:bg-blue-700 font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <span>Find Doctors in {selectedCity.name}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  )
}
