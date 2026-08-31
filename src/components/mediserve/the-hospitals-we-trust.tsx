'use client'

import React, { useState } from 'react'
import {
  Shield,
  ShieldCheck,
  Star,
  ArrowRight,
  TrendingUp,
  Award,
  Building2,
  Users,
  BadgePercent,
  MapPin,
  MessageSquareQuote,
  HeartHandshake,
  Umbrella,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  ChevronRight,
  X,
  Stethoscope,
  Info,
  Clock,
  Globe2,
  UserCheck
} from 'lucide-react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import { useQuoteStore } from '@/lib/quote-store'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'

// 10 Critical MVI Dimensions
const MVI_DIMENSIONS = [
  {
    id: 1,
    number: '1.',
    title: 'Clinical Outcomes & Success Rates',
    shortDesc: 'Audited post-op survival, infection-control rates & minimal complication metrics.',
    weight: '15%',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" />
        <path d="m19 9-5 5-4-4-3 3" />
        <path d="M19 5v4h-4" />
      </svg>
    )
  },
  {
    id: 2,
    number: '2.',
    title: 'Specialist & Surgeon Credentials',
    shortDesc: 'NMC & international board certifications, 20+ years super-specialty surgical volume.',
    weight: '15%',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="7" r="4" />
        <path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
        <path d="M16 11l2 2 4-4" />
      </svg>
    )
  },
  {
    id: 3,
    number: '3.',
    title: 'International Patient Services',
    shortDesc: 'Dedicated multilingual concierge desks, airport transit, and local embassy liaison teams.',
    weight: '10%',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
        <path d="M2 12h20" />
        <path d="M12 16a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
      </svg>
    )
  },
  {
    id: 4,
    number: '4.',
    title: 'Accreditation Standing',
    shortDesc: 'Continuous JCI (Joint Commission International) & NABH Level-5 clinical certifications.',
    weight: '10%',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    )
  },
  {
    id: 5,
    number: '5.',
    title: 'Infrastructure & Technology',
    shortDesc: 'Da Vinci Xi robotics, Proton Beam therapy, 256-slice CT, and 3T intra-operative MRI.',
    weight: '10%',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 22h16" />
        <path d="M6 2v20" />
        <path d="M18 2v20" />
        <path d="M6 10h12" />
        <path d="M6 6h12" />
        <path d="M6 14h12" />
        <path d="M6 18h12" />
        <path d="M10 2v4" />
        <path d="M14 2v4" />
      </svg>
    )
  },
  {
    id: 6,
    number: '6.',
    title: 'Pricing Transparency & Stability',
    shortDesc: 'Transparent line-item pre-travel estimates with zero hidden hospital markups.',
    weight: '10%',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M6 10h12" />
        <path d="M6 14h12" />
        <path d="M10 6h4a4 4 0 0 1 0 8H6" />
        <path d="m14 14-4 6" />
      </svg>
    )
  },
  {
    id: 7,
    number: '7.',
    title: 'Location & Accessibility',
    shortDesc: 'Proximity to international airports, 4-star recovery guest suites, and low-traffic zones.',
    weight: '10%',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    )
  },
  {
    id: 8,
    number: '8.',
    title: 'Patient Reviews & Experience',
    shortDesc: 'Verified international patient feedback, nurse-to-patient ratios, and prompt discharge.',
    weight: '10%',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
        <circle cx="8" cy="12" r="1" />
        <circle cx="12" cy="12" r="1" />
        <circle cx="16" cy="12" r="1" />
      </svg>
    )
  },
  {
    id: 9,
    number: '9.',
    title: 'Aftercare & Rehabilitation',
    shortDesc: 'In-house physiotherapy gyms, dietitians, and 12-month post-op tele-consultation portals.',
    weight: '5%',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        <path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l1-1 1 1c.87.78 2.18.75 3-.07a2.17 2.17 0 0 0 0-3.08L12 5Z" />
      </svg>
    )
  },
  {
    id: 10,
    number: '10.',
    title: 'Insurance & Payment Support',
    shortDesc: 'Global cashless TPA network, direct wire transfers, and currency exchange facilities.',
    weight: '5%',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v20" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    )
  }
]

// 7 Major Indian Medical Hubs
const CITIES = [
  {
    id: 'delhi',
    name: 'Delhi NCR',
    subtext: 'Advanced care across all major specialities',
    hospitals: 'Medanta, Fortis Memorial, Artemis, Max Saket, Apollo Indraprastha',
    specialties: 'Robotic Surgery, Cardiology, Oncology, Transplants',
    landmark: (
      // India Gate SVG
      <svg className="w-12 h-12 text-slate-700 dark:text-slate-300" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 44h32" />
        <path d="M12 44V18h24v26" />
        <path d="M10 18h28" />
        <path d="M14 18V12h20v6" />
        <path d="M18 12V8h12v4" />
        <path d="M19 44V26a5 5 0 0 1 10 0v18" />
        <line x1="16" y1="22" x2="16" y2="40" />
        <line x1="32" y1="22" x2="32" y2="40" />
      </svg>
    )
  },
  {
    id: 'mumbai',
    name: 'Mumbai',
    subtext: 'World-class specialists & advanced treatments',
    hospitals: 'Kokilaben Dhirubhai Ambani, Fortis Mulund, Hinduja, Global Hospital',
    specialties: 'Pediatric Cardiac, Bone Marrow, Robotic Joint, Cosmetic',
    landmark: (
      // Gateway of India SVG
      <svg className="w-12 h-12 text-slate-700 dark:text-slate-300" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 44h36" />
        <path d="M10 44V16h28v28" />
        <path d="M8 16h32" />
        <path d="M14 16V10h20v6" />
        <path d="M17 44V24a7 7 0 0 1 14 0v20" />
        <path d="M10 16l-3-4h6l-3 4" />
        <path d="M38 16l-3-4h6l-3 4" />
        <circle cx="12" cy="20" r="1.5" />
        <circle cx="36" cy="20" r="1.5" />
      </svg>
    )
  },
  {
    id: 'chennai',
    name: 'Chennai',
    subtext: 'Excellence in cardiac care, transplants & more',
    hospitals: 'Apollo Greams Road, MGM Healthcare, MIOT International, Gleneagles',
    specialties: 'Heart & Lung Transplants, Proton Therapy, Orthopedics, Ophthalmology',
    landmark: (
      // Kapaleeshwarar Gopuram Temple SVG
      <svg className="w-12 h-12 text-slate-700 dark:text-slate-300" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 44h28" />
        <path d="M13 44V34h22v10" />
        <path d="M15 34V24h18v10" />
        <path d="M17 24V14h14v10" />
        <path d="M19 14V6h10v8" />
        <path d="M21 6V3h6v3" />
        <path d="M20 44V38a4 4 0 0 1 8 0v6" />
        <line x1="12" y1="34" x2="36" y2="34" />
        <line x1="14" y1="24" x2="34" y2="24" />
        <line x1="16" y1="14" x2="32" y2="14" />
      </svg>
    )
  },
  {
    id: 'hyderabad',
    name: 'Hyderabad',
    subtext: 'Advanced oncology, transplants & minimal invasive care',
    hospitals: 'Yashoda Hospitals, Apollo Jubilee Hills, AIG Hospitals, KIMS',
    specialties: 'Gastroenterology & Liver, Robotic Oncology, Kidney Care, Neurosurgery',
    landmark: (
      // Charminar SVG
      <svg className="w-12 h-12 text-slate-700 dark:text-slate-300" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 44h32" />
        <path d="M12 44V18h24v26" />
        <path d="M10 18h28" />
        <path d="M9 44V10l3-4 3 4v34" />
        <path d="M33 44V10l3-4 3 4v34" />
        <path d="M18 44V26a6 6 0 0 1 12 0v18" />
        <path d="M19 18V12h10v6" />
        <circle cx="24" cy="15" r="1.5" />
      </svg>
    )
  },
  {
    id: 'bangalore',
    name: 'Bangalore',
    subtext: 'Leading experts in oncology, neurosciences & robotics',
    hospitals: 'Manipal Hospital, Narayana Health City, Fortis Cunningham, Aster CMI',
    specialties: 'Pediatric Cardiac, Bone Marrow, Robotic Neurology, CyberKnife',
    landmark: (
      // Vidhana Soudha SVG
      <svg className="w-12 h-12 text-slate-700 dark:text-slate-300" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 44h36" />
        <path d="M10 44V22h28v22" />
        <path d="M8 22h32" />
        <path d="M18 22V14a6 6 0 0 1 12 0v8" />
        <path d="M24 8v6" />
        <path d="M19 44V32a5 5 0 0 1 10 0v12" />
        <line x1="14" y1="22" x2="14" y2="44" />
        <line x1="34" y1="22" x2="34" y2="44" />
      </svg>
    )
  },
  {
    id: 'kolkata',
    name: 'Kolkata',
    subtext: 'Trusted care in cardiac, oncology & complex surgery',
    hospitals: 'Apollo Multispecialty, Medica Superspecialty, Fortis Anandapur',
    specialties: 'Cardiology, Radiation Oncology, Joint Replacement, Urology',
    landmark: (
      // Howrah Bridge SVG
      <svg className="w-12 h-12 text-slate-700 dark:text-slate-300" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 42h40" />
        <path d="M8 42V12l16 12 16-12v30" />
        <path d="M8 12h32" />
        <line x1="16" y1="18" x2="16" y2="42" />
        <line x1="24" y1="24" x2="24" y2="42" />
        <line x1="32" y1="18" x2="32" y2="42" />
        <line x1="8" y1="12" x2="24" y2="42" />
        <line x1="40" y1="12" x2="24" y2="42" />
      </svg>
    )
  },
  {
    id: 'more-cities',
    name: 'More Cities',
    subtext: 'Ahmedabad, Pune, Jaipur & many more',
    hospitals: 'Marengo CIMS Ahmedabad, Ruby Hall Pune, Manipal Jaipur',
    specialties: 'IVF, Ayurveda, Bariatrics, Dental, Rehabilitation',
    landmark: (
      // 9 Dots Hub Grid SVG
      <svg className="w-12 h-12 text-slate-700 dark:text-slate-300" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="14" cy="14" r="3" fill="currentColor" fillOpacity="0.2" />
        <circle cx="24" cy="14" r="3" fill="currentColor" fillOpacity="0.2" />
        <circle cx="34" cy="14" r="3" fill="currentColor" fillOpacity="0.2" />
        <circle cx="14" cy="24" r="3" fill="currentColor" fillOpacity="0.2" />
        <circle cx="24" cy="24" r="3" fill="currentColor" fillOpacity="0.2" />
        <circle cx="34" cy="24" r="3" fill="currentColor" fillOpacity="0.2" />
        <circle cx="14" cy="34" r="3" fill="currentColor" fillOpacity="0.2" />
        <circle cx="24" cy="34" r="3" fill="currentColor" fillOpacity="0.2" />
        <circle cx="34" cy="34" r="3" fill="currentColor" fillOpacity="0.2" />
      </svg>
    )
  }
]

export function TheHospitalsWeTrust() {
  const [isMviModalOpen, setIsMviModalOpen] = useState(false)
  const [selectedCity, setSelectedCity] = useState<typeof CITIES[0] | null>(null)
  const { openModal } = useQuoteStore()

  return (
    <section className="py-20 lg:py-28 bg-[#faf7f2] dark:bg-[#040811] text-slate-900 dark:text-slate-100 transition-colors relative overflow-hidden border-b border-[#ebe4dc] dark:border-slate-800/80">
      {/* Background Ambient Glows */}
      <div className="absolute top-0 left-1/3 w-[600px] h-[600px] bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-emerald-500/5 dark:bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#0052cc] text-white text-[11px] font-mono font-bold tracking-wider uppercase shadow-sm mb-4">
            <span>SECTION 5</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold tracking-tight text-[#0a1c3b] dark:text-white uppercase">
            The Hospitals We Trust
          </h2>

          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 font-sans max-w-2xl mx-auto leading-relaxed">
            Not every hospital is right for every patient. That&apos;s why we evaluate them before we recommend them.
          </p>

          {/* ECG Pulse Divider Wave */}
          <div className="flex items-center justify-center gap-2 mt-4 text-[#0052cc] dark:text-sky-400">
            <div className="w-12 h-px bg-slate-300 dark:bg-slate-700" />
            <svg className="w-8 h-4 stroke-current fill-none stroke-2" viewBox="0 0 32 16">
              <path d="M0 8h8l3-6 4 12 3-8 3 4 3-2h8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div className="w-12 h-px bg-slate-300 dark:bg-slate-700" />
          </div>
        </div>

        {/* 1. Top Card: THE MEDISERVE VERIFIED INDEX™ (MVI) */}
        <div className="mb-10 rounded-[24px] bg-white dark:bg-[#070e1b] border border-[#ebe4dc] dark:border-slate-800 shadow-[0_12px_40px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.7)] p-6 sm:p-8 lg:p-10 transition-all">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Laurel Badge, MVI Headline & Score */}
            <div className="lg:col-span-5 flex flex-col justify-between h-full border-b lg:border-b-0 lg:border-r border-slate-100 dark:border-slate-800/80 pb-8 lg:pb-0 lg:pr-8">
              <div>
                {/* Gold Laurel Wreath with Shield SVG */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative w-20 h-20 flex-shrink-0 flex items-center justify-center">
                    {/* Laurel Wreath Graphic */}
                    <svg className="w-full h-full text-amber-500" viewBox="0 0 100 100" fill="none" stroke="currentColor">
                      {/* Left Laurel Branch */}
                      <path d="M30 80C20 65 20 35 38 20" strokeWidth="2.5" strokeLinecap="round" />
                      <path d="M25 72c-4-4-5-9-3-14" strokeWidth="2" fill="currentColor" fillOpacity="0.3" />
                      <path d="M22 58c-5-4-5-10-2-14" strokeWidth="2" fill="currentColor" fillOpacity="0.3" />
                      <path d="M24 44c-4-5-3-11 1-14" strokeWidth="2" fill="currentColor" fillOpacity="0.3" />
                      <path d="M30 32c-3-5-1-10 4-13" strokeWidth="2" fill="currentColor" fillOpacity="0.3" />

                      {/* Right Laurel Branch */}
                      <path d="M70 80C80 65 80 35 62 20" strokeWidth="2.5" strokeLinecap="round" />
                      <path d="M75 72c4-4 5-9 3-14" strokeWidth="2" fill="currentColor" fillOpacity="0.3" />
                      <path d="M78 58c5-4 5-10 2-14" strokeWidth="2" fill="currentColor" fillOpacity="0.3" />
                      <path d="M76 44c4-5 3-11-1-14" strokeWidth="2" fill="currentColor" fillOpacity="0.3" />
                      <path d="M70 32c3-5 1-10-4-13" strokeWidth="2" fill="currentColor" fillOpacity="0.3" />

                      {/* Bottom Ribbon Knot */}
                      <circle cx="50" cy="84" r="3" fill="currentColor" />
                    </svg>

                    {/* Central Shield with MVI Emblem */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <div className="w-8 h-8 rounded bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-xs">
                        <Shield className="w-5 h-5 text-white fill-white" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-serif font-bold text-lg sm:text-xl text-[#0a1c3b] dark:text-white leading-tight">
                      THE MEDISERVE VERIFIED INDEX™ (MVI)
                    </h3>
                    <p className="text-xs text-[#0052cc] dark:text-sky-400 font-medium mt-0.5">
                      Our proprietary system for evaluating the hospitals we recommend.
                    </p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  MVI score is based on <strong className="font-semibold text-slate-900 dark:text-white">10 critical dimensions</strong> that ensure the highest standards of care, safety and patient experience.
                </p>

                {/* Score Benchmark Callout Box */}
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
                  <div className="text-xs text-slate-600 dark:text-slate-300 text-center sm:text-left">
                    Only hospitals that meet our benchmark make the Mediserve recommended list.
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right">
                      <div className="text-[10px] font-mono font-bold text-slate-500 uppercase">MVI SCORE</div>
                      <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 font-mono leading-none">
                        90<span className="text-sm font-normal text-slate-400">+/100</span>
                      </div>
                    </div>
                    <div className="h-8 w-px bg-slate-200 dark:bg-slate-700" />
                    <div>
                      <div className="flex text-amber-400 gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                        ))}
                      </div>
                      <div className="text-[9px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                        Trusted. Evaluated.
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div>
                <button
                  type="button"
                  onClick={() => setIsMviModalOpen(true)}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-[#0052cc] text-[#0052cc] dark:text-sky-400 dark:border-sky-500 hover:bg-[#0052cc] hover:text-white dark:hover:bg-sky-500 dark:hover:text-slate-900 text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer group shadow-2xs"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Explore How MVI Works</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Right Column: 10 Critical Dimensions Grid */}
            <div className="lg:col-span-7">
              <div className="text-xs font-mono font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-6 text-center lg:text-left">
                We evaluate hospitals across 10 critical dimensions
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                {MVI_DIMENSIONS.map((dim) => (
                  <div
                    key={dim.id}
                    className="flex flex-col items-center text-center p-3 rounded-xl bg-slate-50/70 dark:bg-slate-900/50 hover:bg-white dark:hover:bg-slate-800 border border-slate-100 dark:border-slate-800 hover:border-sky-500/40 hover:shadow-md transition-all duration-200 group cursor-default"
                  >
                    <div className="w-11 h-11 rounded-full bg-sky-50 dark:bg-sky-950/40 border border-sky-200/60 dark:border-sky-500/20 text-[#0052cc] dark:text-sky-400 flex items-center justify-center mb-2.5 group-hover:scale-110 transition-transform shadow-2xs">
                      {dim.icon}
                    </div>
                    <span className="text-[11px] font-semibold text-slate-800 dark:text-slate-200 leading-tight">
                      {dim.number} {dim.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* 2. Bottom Card: FIND TRUSTED HOSPITALS ACROSS INDIA */}
        <div className="rounded-[24px] bg-white dark:bg-[#070e1b] border border-[#ebe4dc] dark:border-slate-800 shadow-[0_12px_40px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.7)] p-6 sm:p-8 transition-all mb-8">
          
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#0a1c3b] dark:text-white uppercase tracking-tight">
              Find Trusted Hospitals Across India
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
              Choose your city and we&apos;ll help you find the right hospital, the right specialist and the right treatment.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            {/* Left Dotted India Map Visual */}
            <div className="lg:col-span-3 flex items-center justify-center p-4">
              <div className="relative w-48 h-56 sm:w-56 sm:h-64 flex items-center justify-center">
                {/* Stylized Dotted India Map SVG */}
                <svg className="w-full h-full text-slate-400 dark:text-slate-600" viewBox="0 0 200 240" fill="none">
                  {/* Grid of Map Matrix Dots */}
                  <g fill="currentColor" opacity="0.6">
                    {/* North (Kashmir/Punjab/Delhi) */}
                    <circle cx="80" cy="30" r="2" />
                    <circle cx="90" cy="30" r="2" />
                    <circle cx="75" cy="40" r="2" />
                    <circle cx="85" cy="40" r="2" />
                    <circle cx="95" cy="40" r="2" />
                    <circle cx="70" cy="50" r="2" />
                    <circle cx="80" cy="50" r="2.5" />
                    <circle cx="90" cy="50" r="2" />
                    <circle cx="100" cy="50" r="2" />

                    {/* Central / West (Rajasthan, Gujarat, MP) */}
                    <circle cx="50" cy="70" r="2" />
                    <circle cx="60" cy="70" r="2" />
                    <circle cx="70" cy="70" r="2" />
                    <circle cx="80" cy="70" r="2" />
                    <circle cx="90" cy="70" r="2" />
                    <circle cx="100" cy="70" r="2" />
                    <circle cx="110" cy="70" r="2" />
                    
                    <circle cx="45" cy="90" r="2" />
                    <circle cx="55" cy="90" r="2" />
                    <circle cx="65" cy="90" r="2" />
                    <circle cx="75" cy="90" r="2" />
                    <circle cx="85" cy="90" r="2" />
                    <circle cx="95" cy="90" r="2" />
                    <circle cx="105" cy="90" r="2" />
                    <circle cx="115" cy="90" r="2" />
                    <circle cx="125" cy="90" r="2" />
                    <circle cx="135" cy="90" r="2" />
                    <circle cx="145" cy="90" r="2" />

                    {/* East (Bengal, Northeast) */}
                    <circle cx="155" cy="80" r="2" />
                    <circle cx="165" cy="80" r="2" />
                    <circle cx="175" cy="80" r="2" />
                    <circle cx="130" cy="100" r="2" />
                    <circle cx="140" cy="100" r="2" />

                    {/* Deccan / West Coast (Maharashtra, Goa, Telangana) */}
                    <circle cx="55" cy="115" r="2" />
                    <circle cx="65" cy="115" r="2" />
                    <circle cx="75" cy="115" r="2" />
                    <circle cx="85" cy="115" r="2" />
                    <circle cx="95" cy="115" r="2" />
                    <circle cx="105" cy="115" r="2" />
                    <circle cx="115" cy="115" r="2" />

                    <circle cx="60" cy="135" r="2" />
                    <circle cx="70" cy="135" r="2" />
                    <circle cx="80" cy="135" r="2" />
                    <circle cx="90" cy="135" r="2" />
                    <circle cx="100" cy="135" r="2" />
                    <circle cx="110" cy="135" r="2" />

                    {/* South (Karnataka, AP, Tamil Nadu, Kerala) */}
                    <circle cx="65" cy="155" r="2" />
                    <circle cx="75" cy="155" r="2" />
                    <circle cx="85" cy="155" r="2" />
                    <circle cx="95" cy="155" r="2" />
                    <circle cx="105" cy="155" r="2" />

                    <circle cx="70" cy="175" r="2" />
                    <circle cx="80" cy="175" r="2" />
                    <circle cx="90" cy="175" r="2" />
                    <circle cx="100" cy="175" r="2" />

                    <circle cx="75" cy="195" r="2" />
                    <circle cx="85" cy="195" r="2" />
                    <circle cx="95" cy="195" r="2" />

                    <circle cx="85" cy="215" r="2" />
                  </g>

                  {/* Pulsing Medical Hub Location Pins */}
                  {/* Delhi */}
                  <g className="cursor-pointer" onClick={() => setSelectedCity(CITIES[0])}>
                    <circle cx="82" cy="58" r="7" className="fill-blue-500/30 animate-ping" />
                    <circle cx="82" cy="58" r="4.5" className="fill-[#0052cc] stroke-white dark:stroke-slate-900 stroke-2" />
                  </g>

                  {/* Mumbai */}
                  <g className="cursor-pointer" onClick={() => setSelectedCity(CITIES[1])}>
                    <circle cx="58" cy="120" r="7" className="fill-blue-500/30 animate-ping" />
                    <circle cx="58" cy="120" r="4.5" className="fill-[#0052cc] stroke-white dark:stroke-slate-900 stroke-2" />
                  </g>

                  {/* Kolkata */}
                  <g className="cursor-pointer" onClick={() => setSelectedCity(CITIES[5])}>
                    <circle cx="140" cy="105" r="7" className="fill-blue-500/30 animate-ping" />
                    <circle cx="140" cy="105" r="4.5" className="fill-[#0052cc] stroke-white dark:stroke-slate-900 stroke-2" />
                  </g>

                  {/* Hyderabad */}
                  <g className="cursor-pointer" onClick={() => setSelectedCity(CITIES[3])}>
                    <circle cx="88" cy="138" r="7" className="fill-blue-500/30 animate-ping" />
                    <circle cx="88" cy="138" r="4.5" className="fill-[#0052cc] stroke-white dark:stroke-slate-900 stroke-2" />
                  </g>

                  {/* Bangalore */}
                  <g className="cursor-pointer" onClick={() => setSelectedCity(CITIES[4])}>
                    <circle cx="78" cy="170" r="7" className="fill-blue-500/30 animate-ping" />
                    <circle cx="78" cy="170" r="4.5" className="fill-[#0052cc] stroke-white dark:stroke-slate-900 stroke-2" />
                  </g>

                  {/* Chennai */}
                  <g className="cursor-pointer" onClick={() => setSelectedCity(CITIES[2])}>
                    <circle cx="95" cy="178" r="7" className="fill-blue-500/30 animate-ping" />
                    <circle cx="95" cy="178" r="4.5" className="fill-[#0052cc] stroke-white dark:stroke-slate-900 stroke-2" />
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
                    className="flex flex-col items-center justify-between p-4 rounded-xl bg-slate-50/80 dark:bg-slate-900/60 hover:bg-white dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-800 hover:border-sky-500/60 hover:shadow-lg dark:hover:shadow-[0_8px_25px_rgba(0,0,0,0.6)] cursor-pointer transition-all duration-300 group text-center min-h-[190px]"
                  >
                    {/* Landmark Graphic */}
                    <div className="h-14 flex items-center justify-center group-hover:scale-110 transition-transform">
                      {city.landmark}
                    </div>

                    <div className="my-auto">
                      <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white group-hover:text-[#0052cc] dark:group-hover:text-sky-400 transition-colors">
                        {city.name}
                      </h4>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-2 mt-1 leading-tight">
                        {city.subtext}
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
        <div className="p-1 rounded-[20px] bg-gradient-to-r from-blue-500/10 via-sky-500/10 to-indigo-500/10 border border-blue-200/60 dark:border-blue-500/20">
          <div className="bg-white/90 dark:bg-[#070e1b]/95 backdrop-blur-md rounded-[16px] p-5 sm:p-6 flex flex-col lg:flex-row items-center justify-between gap-6">
            
            {/* Left Headline */}
            <div className="flex items-center gap-3.5 text-center sm:text-left">
              <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-sm shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                  Your health is too important to leave to chance.
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  With Mediserve, you&apos;re in safe hands.
                </p>
              </div>
            </div>

            {/* Right 4 Pillars */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 text-xs text-slate-700 dark:text-slate-300 font-medium w-full lg:w-auto">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#0052cc] dark:text-sky-400 shrink-0" />
                <span>30+ Years of Experience</span>
              </div>
              <div className="flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-[#0052cc] dark:text-sky-400 shrink-0" />
                <span>Personalized Guidance</span>
              </div>
              <div className="flex items-center gap-2">
                <HeartHandshake className="w-4 h-4 text-[#0052cc] dark:text-sky-400 shrink-0" />
                <span>End-to-End Support</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe2 className="w-4 h-4 text-[#0052cc] dark:text-sky-400 shrink-0" />
                <span>Trusted by Patients from 30+ Countries</span>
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
                      {dim.number} {dim.title}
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
                {selectedCity.subtext}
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
