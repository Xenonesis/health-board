'use client'

import React, { useState } from 'react'
import Image from 'next/image'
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

// 10 Dimensions matching authentic clinical evaluation domains
const MVI_DIMENSIONS = [
  {
    id: 1,
    title: 'Clinical Outcomes & Success Rates',
    line1: '1. Clinical Outcomes',
    line2: '& Success Rates',
    image: '/images/dimensions/clinical-outcomes.jpg',
    shortDesc: 'Audited post-op survival rates, 30-day readmissions, and surgical site infection (SSI) rates below international thresholds (<0.8%).',
    weight: '15%',
    criteria: 'Audited SSI < 0.8% · 30-Day Survival Logs',
  },
  {
    id: 2,
    title: 'Specialist & Surgeon Credentials',
    line1: '2. Specialist &',
    line2: 'Surgeon Credentials',
    image: '/images/dimensions/specialist-credentials.jpg',
    shortDesc: 'NMC & international board certifications, fellowship training, and 20+ years super-specialty surgical case volume.',
    weight: '15%',
    criteria: '15+ Yrs Super-Specialty · Fellowship Trained',
  },
  {
    id: 3,
    title: 'International Patient Concierge',
    line1: '3. International',
    line2: 'Patient Services',
    image: '/images/dimensions/international-services.jpg',
    shortDesc: 'Dedicated multilingual concierge desks (Arabic, French, Russian), tarmac airport pickup, and embassy liaison support.',
    weight: '10%',
    criteria: 'Multilingual Desks · Airport Transfers',
  },
  {
    id: 4,
    title: 'JCI & NABH Accreditation Standing',
    line1: '4. Accreditation',
    line2: 'Standing',
    image: '/images/dimensions/accreditation-standing.jpg',
    shortDesc: 'Continuous JCI (Joint Commission International USA) & NABH Digital Level-5 clinical certifications with zero citations.',
    weight: '10%',
    criteria: 'JCI (USA) Gold Seal · NABH Level-5',
  },
  {
    id: 5,
    title: 'Infrastructure & Advanced Technology',
    line1: '5. Infrastructure &',
    line2: 'Technology',
    image: '/images/dimensions/infrastructure-technology.jpg',
    shortDesc: 'Fourth-generation Da Vinci Xi robotics, Proton Beam therapy, 256-slice dual-source CT, and 3T intra-operative MRI.',
    weight: '10%',
    criteria: 'Da Vinci Xi Robotics · Class-100 OTs',
  },
  {
    id: 6,
    title: 'Pricing Transparency & Stability',
    line1: '6. Pricing Transparency',
    line2: '& Stability',
    image: '/images/dimensions/pricing-transparency.jpg',
    shortDesc: 'Binding line-item pre-travel cost estimates with verified zero hospital markups and transparent implant certification.',
    weight: '10%',
    criteria: 'Binding Package Invoices · 0 Markup',
  },
  {
    id: 7,
    title: 'Location & Airport Accessibility',
    line1: '7. Location &',
    line2: 'Accessibility',
    image: '/images/dimensions/location-accessibility.jpg',
    shortDesc: 'Direct proximity to international airports (20–35 min), verified partner recovery guest suites, and low-traffic transit.',
    weight: '10%',
    criteria: '20-35m Airport Transit · Recovery Suites',
  },
  {
    id: 8,
    title: 'Patient Reviews & Clinical Ratios',
    line1: '8. Patient Reviews',
    line2: '& Experience',
    image: '/images/dimensions/patient-reviews.jpg',
    shortDesc: 'Empirically audited international patient satisfaction (>92% Net Promoter Score) and 1:1 dedicated ICU nurse-to-patient ratios.',
    weight: '10%',
    criteria: '1:1 ICU Nurse Ratio · 92%+ Verified NPS',
  },
  {
    id: 9,
    title: 'Aftercare & Long-Term Tele-Care',
    line1: '9. Aftercare &',
    line2: 'Rehabilitation',
    image: '/images/dimensions/aftercare-rehab.jpg',
    shortDesc: 'In-house robotic physiotherapy gyms, dedicated nutritionists, and 12-month post-op tele-consultation portals with surgical leads.',
    weight: '5%',
    criteria: 'Robotic Physical Therapy · 12M Tele-Followup',
  },
  {
    id: 10,
    title: 'Insurance & Cashless Support',
    line1: '10. Insurance &',
    line2: 'Payment Support',
    image: '/images/dimensions/insurance-payment.jpg',
    shortDesc: 'Direct billing with major global TPAs (Allianz, Cigna, Bupa), international wire processing, and multi-currency exchange desks.',
    weight: '5%',
    criteria: 'Global TPA Network (Cigna, Bupa, Allianz)',
  },
]


// 7 City cards with authentic landmark photography
const CITIES = [
  {
    id: 'delhi',
    name: 'Delhi NCR',
    landmarkName: 'India Gate',
    image: '/images/cities/delhi.jpg',
    subtext1: 'Advanced care across',
    subtext2: 'all major specialities',
    hospitals: 'Medanta The Medicity, Fortis Memorial Research Institute, Artemis Hospital, Max Super Speciality, Apollo Indraprastha',
    specialties: 'Robotic Surgery, Cardiology, Oncology, Organ Transplants',
  },
  {
    id: 'mumbai',
    name: 'Mumbai',
    landmarkName: 'Gateway of India',
    image: '/images/cities/mumbai.jpg',
    subtext1: 'World-class specialists',
    subtext2: '& advanced treatments',
    hospitals: 'Kokilaben Dhirubhai Ambani Hospital, Fortis Mulund, P.D. Hinduja Hospital, Global Hospital, Nanavati Max',
    specialties: 'Pediatric Cardiac, Bone Marrow, Robotic Joint, Cosmetic',
  },
  {
    id: 'chennai',
    name: 'Chennai',
    landmarkName: 'Kapaleeshwarar Temple',
    image: '/images/cities/chennai.jpg',
    subtext1: 'Excellence in cardiac care,',
    subtext2: 'transplants & more',
    hospitals: 'Apollo Hospitals Greams Road, MGM Healthcare, MIOT International, Gleneagles HealthCity',
    specialties: 'Heart & Lung Transplants, Proton Beam Therapy, Orthopedics, Ophthalmology',
  },
  {
    id: 'hyderabad',
    name: 'Hyderabad',
    landmarkName: 'Charminar',
    image: '/images/cities/hyderabad-charminar.jpg',
    subtext1: 'Advanced oncology,',
    subtext2: 'transplants & minimal invasive care',
    hospitals: 'Yashoda Hospitals, Apollo Jubilee Hills, AIG Hospitals, KIMS Hospitals',
    specialties: 'Gastroenterology & Liver, Robotic Oncology, Kidney Care, Neurosurgery',
  },
  {
    id: 'bangalore',
    name: 'Bangalore',
    landmarkName: 'Vidhana Soudha',
    image: '/images/cities/bangalore-vidhana.jpg',
    subtext1: 'Leading experts in oncology,',
    subtext2: 'neurosciences & robotics',
    hospitals: 'Manipal Hospitals, Narayana Health City, Fortis Cunningham Road, Aster CMI',
    specialties: 'Pediatric Cardiac, Bone Marrow, Robotic Neurology, CyberKnife',
  },
  {
    id: 'kolkata',
    name: 'Kolkata',
    landmarkName: 'Howrah Bridge',
    image: '/images/cities/kolkata-howrah.jpg',
    subtext1: 'Trusted care in cardiac,',
    subtext2: 'oncology & complex surgery',
    hospitals: 'Apollo Multispeciality Hospitals, Medica Superspecialty, Fortis Anandapur',
    specialties: 'Cardiology, Radiation Oncology, Joint Replacement, Urology',
  },
  {
    id: 'more-cities',
    name: 'More Cities',
    landmarkName: 'Jaipur, Pune, Ahmedabad',
    image: '/images/cities/more-cities.jpg',
    subtext1: 'Ahmedabad, Pune,',
    subtext2: 'Jaipur & many more',
    hospitals: 'Marengo CIMS Ahmedabad, Ruby Hall Clinic Pune, Manipal Hospitals Jaipur',
    specialties: 'IVF & Fertility, Ayurveda, Bariatrics, Dental, Rehabilitation',
  },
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

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 sm:gap-3">
                {MVI_DIMENSIONS.map((dim) => (
                  <div
                    key={dim.id}
                    className="flex flex-col items-center text-center p-2 rounded-2xl bg-white dark:bg-slate-900/60 hover:bg-[#f0f6ff] dark:hover:bg-slate-800 border border-[#dce7f6]/60 dark:border-slate-800/80 hover:border-[#0052cc] hover:shadow-md transition-all duration-300 group cursor-default"
                  >
                    {/* Real Dimension Photo */}
                    <div className="w-full aspect-4/3 rounded-xl overflow-hidden relative mb-2 bg-slate-100 dark:bg-slate-800 shadow-2xs border border-slate-200/60 dark:border-slate-800/80">
                      <Image
                        src={dim.image}
                        alt={`${dim.line1} ${dim.line2}`}
                        fill
                        className="object-cover group-hover:scale-108 transition-transform duration-500"
                        sizes="(max-width: 640px) 50vw, 20vw"
                      />
                    </div>
                    <span className="text-[11px] font-semibold text-slate-800 dark:text-slate-200 leading-tight group-hover:text-[#0052cc] dark:group-hover:text-sky-400 transition-colors">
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
            {/* Right 7 City Landmark Cards */}
            <div className="lg:col-span-9">
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                {CITIES.map((city) => (
                  <div
                    key={city.id}
                    onClick={() => setSelectedCity(city)}
                    className="flex flex-col items-center justify-between p-3 rounded-2xl bg-[#fbfdff] dark:bg-slate-900/60 hover:bg-white dark:hover:bg-slate-800 border border-[#dce7f6] dark:border-slate-800 hover:border-[#0052cc] hover:shadow-lg dark:hover:shadow-[0_8px_25px_rgba(0,0,0,0.6)] cursor-pointer transition-all duration-300 group text-center min-h-[220px]"
                  >
                    {/* Real Landmark Photo */}
                    <div className="w-full aspect-4/3 rounded-xl overflow-hidden relative mb-2.5 bg-slate-100 dark:bg-slate-800 shadow-2xs border border-slate-200/60 dark:border-slate-800/80">
                      <Image
                        src={city.image}
                        alt={city.name}
                        fill
                        className="object-cover group-hover:scale-108 transition-transform duration-500"
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 15vw"
                      />
                    </div>
                    <div className="my-auto w-full">
                      <h4 className="font-bold text-xs sm:text-sm text-[#0a1c3b] dark:text-white group-hover:text-[#0052cc] dark:group-hover:text-sky-400 transition-colors">
                        {city.name}
                      </h4>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 leading-tight">
                        {city.subtext1}<br />{city.subtext2}
                      </p>
                    </div>

                    <div className="pt-2 text-[#0052cc] dark:text-sky-400 group-hover:translate-x-1 transition-transform flex items-center justify-center">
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
              <div className="w-8 h-8 rounded-lg overflow-hidden relative border border-blue-200 dark:border-blue-900 shrink-0 shadow-2xs">
                <Image src="/images/concierge/pillar-doctor.jpg" alt="30+ Years Experience" fill className="object-cover" sizes="32px" />
              </div>
              <div className="leading-tight">
                <div className="font-bold text-[#0a1c3b] dark:text-white">30+ Years</div>
                <div className="text-slate-500 dark:text-slate-400">of Experience</div>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg overflow-hidden relative border border-blue-200 dark:border-blue-900 shrink-0 shadow-2xs">
                <Image src="/images/concierge/pillar-care.jpg" alt="Personalized Guidance" fill className="object-cover" sizes="32px" />
              </div>
              <div className="leading-tight">
                <div className="font-bold text-[#0a1c3b] dark:text-white">Personalized</div>
                <div className="text-slate-500 dark:text-slate-400">Guidance</div>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg overflow-hidden relative border border-blue-200 dark:border-blue-900 shrink-0 shadow-2xs">
                <Image src="/images/concierge/step-recovery.jpg" alt="End-to-End Support" fill className="object-cover" sizes="32px" />
              </div>
              <div className="leading-tight">
                <div className="font-bold text-[#0a1c3b] dark:text-white">End-to-End</div>
                <div className="text-slate-500 dark:text-slate-400">Support</div>
              </div>
            </div>

            {/* Pillar 4 */}
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg overflow-hidden relative border border-blue-200 dark:border-blue-900 shrink-0 shadow-2xs">
                <Image src="/images/concierge/step-travel.jpg" alt="Trusted by Patients from 30+ Countries" fill className="object-cover" sizes="32px" />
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
        <DialogContent className="sm:max-w-4xl md:max-w-5xl w-[95vw] max-h-[90vh] flex flex-col p-0 overflow-hidden rounded-2xl border-border bg-card shadow-2xl">
          {/* Header with Empirical Audit Pillars */}
          <div className="p-6 sm:p-7 border-b border-border/80 bg-muted/30 shrink-0">
            <div className="flex items-center gap-2 mb-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono font-bold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>THE MEDISERVE VERIFIED INDEX™ (MVI)</span>
              </div>
            </div>

            <DialogTitle className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
              How the 100-Point MVI Hospital Audit Works
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm text-muted-foreground mt-1 max-w-2xl leading-relaxed">
              Every partner hospital on MediserveIndia undergoes continuous, rigorous auditing across 10 empirical medical dimensions before receiving recommendation to international travelers.
            </DialogDescription>

            {/* 4 Empirical Audit Metrics Banner */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-4">
              <div className="p-2.5 rounded-xl border border-border/80 bg-card/80 text-center">
                <div className="text-base font-bold font-mono text-primary">10</div>
                <div className="text-[11px] text-muted-foreground font-medium">Empirical Domains</div>
              </div>
              <div className="p-2.5 rounded-xl border border-border/80 bg-card/80 text-center">
                <div className="text-base font-bold font-mono text-foreground">100</div>
                <div className="text-[11px] text-muted-foreground font-medium">Scored Points</div>
              </div>
              <div className="p-2.5 rounded-xl border border-border/80 bg-card/80 text-center">
                <div className="text-base font-bold font-mono text-emerald-600 dark:text-emerald-400">90+</div>
                <div className="text-[11px] text-muted-foreground font-medium">Approval Threshold</div>
              </div>
              <div className="p-2.5 rounded-xl border border-border/80 bg-card/80 text-center">
                <div className="text-base font-bold font-mono text-sky-600 dark:text-sky-400">Quarterly</div>
                <div className="text-[11px] text-muted-foreground font-medium">Independent Audits</div>
              </div>
            </div>
          </div>

          {/* Body: 10 Dimensions in 2-Column Responsive Grid */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-4 no-scrollbar">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {MVI_DIMENSIONS.map((dim) => (
                <div
                  key={dim.id}
                  className="p-4 rounded-xl border border-border/80 bg-background hover:bg-accent/40 hover:border-primary/40 transition-all flex items-start gap-3.5 shadow-2xs group"
                >
                  {/* Real Dimension Photo */}
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden relative shrink-0 border border-border/80 bg-muted">
                    <Image
                      src={dim.image}
                      alt={dim.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="64px"
                    />
                  </div>

                  {/* Dimension Content */}
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-xs font-mono font-bold text-primary shrink-0">
                          #{dim.id < 10 ? `0${dim.id}` : dim.id}
                        </span>
                        <h4 className="font-bold text-xs sm:text-sm text-foreground leading-snug">
                          {dim.title}
                        </h4>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-bold shrink-0">
                        {dim.weight}
                      </span>
                    </div>

                    <p className="text-[11px] text-muted-foreground leading-relaxed">
                      {dim.shortDesc}
                    </p>

                    <div className="pt-1">
                      <span className="inline-flex items-center text-[10px] font-mono font-medium text-foreground/80 bg-muted px-2 py-0.5 rounded border border-border/60">
                        {dim.criteria}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer with Verification Note and CTAs */}
          <div className="p-4 sm:p-5 bg-card border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
            <div className="text-xs text-muted-foreground text-center sm:text-left">
              Only hospitals scoring <strong className="text-emerald-600 dark:text-emerald-400 font-mono font-bold">90+/100</strong> are approved for international patient admission.
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setIsMviModalOpen(false)}
                className="w-full sm:w-auto px-4 py-2 rounded-xl border border-border hover:bg-muted text-xs font-medium text-foreground transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsMviModalOpen(false)
                  openModal('MVI Verified Hospital Inquiry')
                }}
                className="w-full sm:w-auto px-5 py-2 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-sm transition-all"
              >
                <span>Get MVI-Rated Hospital Recommendations</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* City Detail Dialog */}
      <Dialog open={!!selectedCity} onOpenChange={(open) => !open && setSelectedCity(null)}>
        {selectedCity && (
          <DialogContent className="max-w-lg p-0 overflow-hidden">
            {/* Real Landmark Photo Header */}
            <div className="relative h-44 w-full bg-slate-900">
              <Image
                src={selectedCity.image}
                alt={selectedCity.name}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <DialogTitle className="text-xl font-serif font-bold text-white">
                  {selectedCity.name} Hospital Network
                </DialogTitle>
                <DialogDescription className="text-xs text-slate-200 mt-0.5">
                  {selectedCity.subtext1} {selectedCity.subtext2}
                </DialogDescription>
              </div>
            </div>

            <div className="p-6 pt-4 space-y-4 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                <strong className="text-slate-900 dark:text-white block font-semibold">Key Accredited Hospitals:</strong>
                <p className="text-slate-600 dark:text-slate-300">{selectedCity.hospitals}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
                <strong className="text-slate-900 dark:text-white block font-semibold">Flagship Specialties:</strong>
                <p className="text-slate-600 dark:text-slate-300">{selectedCity.specialties}</p>
              </div>

              <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-2">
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
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  )
}
