'use client'

import React, { useState } from 'react'
import {
  FileUp,
  Stethoscope,
  PlaneTakeoff,
  HeartHandshake,
  ArrowRight,
  ShieldCheck,
  MessageSquare,
  CheckCircle2,
  Lock,
  Clock,
  Sparkles,
  FileCheck,
  Building2,
  UserCheck,
  Award,
  Calendar,
  Eye,
  Activity,
  PhoneCall,
  FileText,
  ChevronRight,
  Zap,
  Globe,
  BadgeCheck,
  CreditCard,
  Layers,
  MapPin,
  Car,
  Hotel
} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { SectionWrapper } from '@/components/mediserve/section-wrapper'
import { cn } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'
import { useQuoteStore } from '@/lib/quote-store'

// 4 Core Concierge Steps
const careSteps = [
  {
    step: '01',
    icon: FileUp,
    image: '/images/concierge/step-intake.jpg',
    title: 'Secure Report Intake',
    subtitle: 'Encrypted Digital Dossier',
    description: 'Submit your recent MRI scans, biopsy reports, or diagnostic history through our HIPAA-compliant intake portal. Zero upfront fees.',
    turnaround: 'Immediate (< 15 min)',
    accentColor: '#0284c7', // Sky Blue
    accentBar: 'bg-[#0284c7]',
    glowColor: 'rgba(2, 132, 199, 0.25)',
    iconBox: 'bg-sky-500/10 border-sky-500/30 text-sky-600 dark:text-sky-400 group-hover:bg-sky-500 group-hover:text-white group-hover:border-sky-500 group-hover:shadow-[0_0_20px_rgba(2,132,199,0.5)]',
    badge: 'bg-sky-500/10 border-sky-500/30 text-sky-600 dark:text-sky-400 group-hover:bg-sky-500 group-hover:text-white',
    deliverables: [
      'Zero patient advisory charges',
      'End-to-end medical encryption',
      'Case assigned to Senior MD'
    ],
    quoteBadge: 'Free Dossier Setup',
    ctaText: 'Upload Reports for Review',
    intent: 'Medical Records Intake'
  },
  {
    step: '02',
    icon: Stethoscope,
    image: '/images/concierge/step-doctors.jpg',
    title: 'Doctor Panel Review',
    subtitle: '3 Multi-Hospital Quotes',
    description: 'Chief surgeons across 2–3 accredited Indian hospitals (Apollo, Fortis, Max, Medanta) evaluate your case and provide itemized pricing.',
    turnaround: '< 24 hours SLA',
    accentColor: '#059669', // Emerald Green
    accentBar: 'bg-[#059669]',
    glowColor: 'rgba(5, 150, 105, 0.25)',
    iconBox: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white group-hover:border-emerald-500 group-hover:shadow-[0_0_20px_rgba(5,150,105,0.5)]',
    badge: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white',
    deliverables: [
      'Direct surgeon medical opinion',
      'Transparent line-item invoices',
      'Hospital length-of-stay plan'
    ],
    quoteBadge: 'Verified Surgeon Quotes',
    ctaText: 'Request 3 Doctor Opinions',
    intent: 'Doctor Panel Review'
  },
  {
    step: '03',
    icon: PlaneTakeoff,
    image: '/images/concierge/step-travel.jpg',
    title: 'Medical Visa & Travel',
    subtitle: 'Priority Embassy Dispatch',
    description: 'Receive official medical visa invitation letters within 24h, personalized flight booking guidance, and dedicated hotel booking assistance.',
    turnaround: 'Full Concierge',
    accentColor: '#d97706', // Amber / Orange
    accentBar: 'bg-[#d97706]',
    glowColor: 'rgba(217, 119, 6, 0.25)',
    iconBox: 'bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-400 group-hover:bg-amber-500 group-hover:text-white group-hover:border-amber-500 group-hover:shadow-[0_0_20px_rgba(217,119,6,0.5)]',
    badge: 'bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-400 group-hover:bg-amber-500 group-hover:text-white',
    deliverables: [
      'Government visa invite letters',
      'Patient + Attendant assistance',
      'Complimentary airport pickup'
    ],
    quoteBadge: 'Fast-Track Visas',
    ctaText: 'Check Visa Invitation SLA',
    intent: 'Medical Visa & Travel Concierge'
  },
  {
    step: '04',
    icon: HeartHandshake,
    image: '/images/concierge/step-recovery.jpg',
    title: 'VIP Care & Recovery',
    subtitle: 'Dedicated 1-on-1 Liaison',
    description: 'A dedicated bilingual coordinator stays by your side from airport arrival, admission, and surgery through complete post-op telemedicine.',
    turnaround: '24/7 In-Country Care',
    accentColor: '#e11d48', // Rose / Red
    accentBar: 'bg-[#e11d48]',
    glowColor: 'rgba(225, 29, 72, 0.25)',
    iconBox: 'bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-400 group-hover:bg-rose-500 group-hover:text-white group-hover:border-rose-500 group-hover:shadow-[0_0_20px_rgba(225,29,72,0.5)]',
    badge: 'bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-400 group-hover:bg-rose-500 group-hover:text-white',
    deliverables: [
      'Bilingual patient coordinator',
      'Zero markup hospital invoices',
      '12-Month post-op tele-followup'
    ],
    quoteBadge: 'Lifetime Care Support',
    ctaText: 'Meet In-Country Liaisons',
    intent: 'In-Country Patient Concierge'
  },
]

// Day-by-Day Itineraries by Treatment
interface TimelineDay {
  dayRange: string
  title: string
  phase: 'Arrival' | 'Clinical Workup' | 'Surgery & ICU' | 'In-Patient Ward' | 'Rehab & Recovery' | 'Fit-to-Fly'
  description: string
  hospitalStay: string
  coordinatorTask: string
}

interface TreatmentItinerary {
  id: string
  name: string
  specialty: string
  totalDays: string
  hospitalDays: string
  rehabDays: string
  timeline: TimelineDay[]
}

const TREATMENT_ITINERARIES: TreatmentItinerary[] = [
  {
    id: 'ortho-knee',
    name: 'Robotic Knee Replacement',
    specialty: 'Orthopedics & Joint Care',
    totalDays: '10–12 Days',
    hospitalDays: '3–4 Days In-Hospital',
    rehabDays: '6–8 Days Hotel Rehab',
    timeline: [
      {
        dayRange: 'Day 01',
        title: 'Arrival & VIP Transit',
        phase: 'Arrival',
        description: 'Airport reception by personal coordinator in private air-conditioned vehicle. Hotel check-in, local 5G SIM activation, and currency exchange assistance.',
        hospitalStay: 'Hotel Stay (Near Hospital)',
        coordinatorTask: 'Personal liaison hands over welcome dossier & schedule'
      },
      {
        dayRange: 'Day 02',
        title: 'Surgeon Consultation & Pre-Op Workup',
        phase: 'Clinical Workup',
        description: 'Comprehensive 3D CT scan, knee alignment mapping, cardiology clearance, blood panels, and in-person meeting with the Chief Robotic Joint Surgeon.',
        hospitalStay: 'Outpatient Diagnostics (4 hours)',
        coordinatorTask: 'Fast-track queue pass & instant translation support'
      },
      {
        dayRange: 'Day 03',
        title: 'Robotic Surgery & High-Dependency Monitoring',
        phase: 'Surgery & ICU',
        description: 'Sub-millimeter precise robotic knee resurfacing with US FDA-approved titanium implant. 4 hours in recovery unit with zero-pain protocol.',
        hospitalStay: 'In-Patient Deluxe Room (Day 1)',
        coordinatorTask: 'Attendant bedside assistance & live family updates'
      },
      {
        dayRange: 'Day 04–05',
        title: 'Gait Training & Active Physiotherapy',
        phase: 'In-Patient Ward',
        description: 'Patient stands and walks within 24 hours of surgery with walker assistance. Continuous passive motion (CPM) therapy and wound dressing check.',
        hospitalStay: 'In-Patient Room (Discharge on Day 5)',
        coordinatorTask: 'Hospital billing verification & discharge clearance'
      },
      {
        dayRange: 'Day 06–09',
        title: 'Hotel Recovery & Daily Physiotherapy',
        phase: 'Rehab & Recovery',
        description: 'Daily in-hotel physiotherapy sessions, cold-compression therapy, staircase navigation training, and gentle local sightseeing if desired.',
        hospitalStay: 'Hotel Suite with Wheelchair Support',
        coordinatorTask: 'Daily nursing visit for dressing & medication review'
      },
      {
        dayRange: 'Day 10–12',
        title: 'Final Surgeon Clearance & Journey Home',
        phase: 'Fit-to-Fly',
        description: 'Final X-ray evaluation, surgical staple removal, Fit-to-Fly medical certificate issuance, and airport transfer with airline wheelchair assistance.',
        hospitalStay: 'Departure Transit',
        coordinatorTask: '12-Month digital tele-followup portal activation'
      }
    ]
  },
  {
    id: 'cardiac-cabg',
    name: 'Cardiac Bypass (CABG) / Valve',
    specialty: 'Cardiology & Cardiothoracic',
    totalDays: '12–14 Days',
    hospitalDays: '6–7 Days In-Hospital',
    rehabDays: '6–7 Days Hotel Recovery',
    timeline: [
      {
        dayRange: 'Day 01',
        title: 'Arrival & Hospital Admission Preparation',
        phase: 'Arrival',
        description: 'Private airport transit directly to hospital guest house or suite. Medical coordinator facilitates preliminary document verification.',
        hospitalStay: 'Guest Suite / Hotel',
        coordinatorTask: 'Direct handoff to Chief Cardiac Fellow'
      },
      {
        dayRange: 'Day 02',
        title: 'Coronary Angiogram & Pre-Op Panel',
        phase: 'Clinical Workup',
        description: 'Digital 256-Slice CT Angiography / Echo / Carotid Doppler tests, pulmonary function tests, and surgical planning with Chief Cardiac Surgeon.',
        hospitalStay: 'In-Patient Hospital Admission',
        coordinatorTask: 'Family counseling & multi-lingual surgical briefing'
      },
      {
        dayRange: 'Day 03–04',
        title: 'Cardiovascular Surgery & Cardiac ICU Stay',
        phase: 'Surgery & ICU',
        description: 'Minimally invasive or beating-heart CABG / valve repair in state-of-the-art hybrid cath lab. 48 hours intensive 1:1 cardiac nurse monitoring.',
        hospitalStay: 'Cardiac Critical Care ICU',
        coordinatorTask: 'Hourly bedside status monitoring for accompanying family'
      },
      {
        dayRange: 'Day 05–08',
        title: 'Post-Op Ward & Cardiac Rehabilitation',
        phase: 'In-Patient Ward',
        description: 'Transition to private deluxe room. Supervised pulmonary spirometry, gentle walking, cardiac diet initiation, and telemetry monitoring.',
        hospitalStay: 'Private In-Patient Suite',
        coordinatorTask: 'Itemized hospital account review (Zero surcharge)'
      },
      {
        dayRange: 'Day 09–12',
        title: 'Hotel Rest & Surgeon Follow-Up',
        phase: 'Rehab & Recovery',
        description: 'Discharge to nearby partner hotel. 24/7 on-call doctor support, echocardiogram verification, and blood pressure optimization.',
        hospitalStay: 'Hotel Suite Recovery',
        coordinatorTask: 'Daily vitals log & physician home visit'
      },
      {
        dayRange: 'Day 13–14',
        title: 'Fit-to-Fly Certification & Departure',
        phase: 'Fit-to-Fly',
        description: 'Final clearance from Chief Cardiologist, issuance of international airline oxygen/wheelchair waiver, and VIP airport escort.',
        hospitalStay: 'Departure Transit',
        coordinatorTask: 'Lifetime digital ECG & Holter tele-consult setup'
      }
    ]
  },
  {
    id: 'oncology-care',
    name: 'Precision Oncology / CyberKnife',
    specialty: 'Cancer Care & Proton Beam',
    totalDays: '14–21 Days',
    hospitalDays: 'Outpatient / 3–5 Days Ward',
    rehabDays: '10–14 Days Hotel Stay',
    timeline: [
      {
        dayRange: 'Day 01–02',
        title: 'Arrival & Molecular Tumor Board Intake',
        phase: 'Clinical Workup',
        description: 'Histopathology block re-evaluation, whole-body PET-CT scan, Next-Gen Sequencing (NGS) review by multidisciplinary tumor board.',
        hospitalStay: 'Outpatient Daycare Facility',
        coordinatorTask: 'Expedited pathology block retrieval from customs'
      },
      {
        dayRange: 'Day 03–05',
        title: 'Surgeon / Radiation Oncology Planning',
        phase: 'Clinical Workup',
        description: '4D-CT simulation and personalized sub-millimeter target immobilization mask creation for CyberKnife / Proton Beam Therapy.',
        hospitalStay: 'Daycare Precision Suite',
        coordinatorTask: 'Surgeon panel multi-quote review & decision'
      },
      {
        dayRange: 'Day 06–15',
        title: 'Targeted Radiotherapy / Minimally Invasive Surgery',
        phase: 'Surgery & ICU',
        description: 'Painless robotic tumor ablation or surgical resection with tissue-sparing technology and immunotherapy infusion protocol.',
        hospitalStay: '3 Days In-Patient or Daily Daycare',
        coordinatorTask: 'Nutritional support & attendant translation'
      },
      {
        dayRange: 'Day 16–21',
        title: 'Response PET Scan, Genetic Plan & Departure',
        phase: 'Fit-to-Fly',
        description: 'Post-treatment scan verification, personalized oral targeted therapy dispatch for 6 months, and telemedicine tumor board onboarding.',
        hospitalStay: 'Hotel Stay & Departure',
        coordinatorTask: 'Medical export clearance for international medications'
      }
    ]
  },
  {
    id: 'ivf-fertility',
    name: 'Advanced IVF with ICSI & PGT-A',
    specialty: 'Reproductive Medicine & Genetics',
    totalDays: '14–18 Days',
    hospitalDays: 'Outpatient Care Only',
    rehabDays: '14–18 Days Hotel Stay',
    timeline: [
      {
        dayRange: 'Day 01–02',
        title: 'Arrival & Day-2 Cycle Assessment',
        phase: 'Arrival',
        description: 'Transvaginal baseline ultrasound, hormone profiling (AMH, FSH, Estradiol), and sperm DNA fragmentation analysis at accredited fertility center.',
        hospitalStay: 'Outpatient Fertility Clinic',
        coordinatorTask: 'Personal escort & appointment queue management'
      },
      {
        dayRange: 'Day 03–10',
        title: 'Controlled Ovarian Stimulation & Follicle Monitoring',
        phase: 'Clinical Workup',
        description: 'Daily gonadotropin injections with serial ultrasound monitoring every 48 hours to assess egg maturation without risk of OHSS.',
        hospitalStay: 'Hotel Stay (Clinic visits every 2 days)',
        coordinatorTask: 'Medication administration support & diet advice'
      },
      {
        dayRange: 'Day 11–13',
        title: 'Painless Ovum Pick-Up & Laser ICSI',
        phase: 'Surgery & ICU',
        description: 'Under light sedation, mature oocytes are retrieved. High-magnification ICSI fertilization and culture in time-lapse EmbryoScope incubator.',
        hospitalStay: 'Daycare Ward (2 hours recovery)',
        coordinatorTask: 'Daily embryo grading report from Senior Embryologist'
      },
      {
        dayRange: 'Day 14–18',
        title: 'Blastocyst Embryo Transfer & Rest',
        phase: 'Rehab & Recovery',
        description: 'Laser-assisted hatching and ultrasound-guided blastocyst transfer. 48-hour relaxing hotel rest before comfortable return flight.',
        hospitalStay: 'Hotel Stay & Departure',
        coordinatorTask: 'Post-transfer medication pack & digital Beta-hCG tracking'
      }
    ]
  }
]

export function HowItWorks() {
  const [activeStepIndex, setActiveStepIndex] = useState(1) // Default highlight on Step 02 (Doctor Review)
  const [activeTab, setActiveTab] = useState<'protocol' | 'itinerary'>('protocol')
  const [selectedItineraryId, setSelectedItineraryId] = useState('ortho-knee')
  const { openModal } = useQuoteStore()

  const currentItinerary = TREATMENT_ITINERARIES.find(t => t.id === selectedItineraryId) || TREATMENT_ITINERARIES[0]

  return (
    <SectionWrapper
      id="how-it-works"
      badge="THE CARE CONCIERGE PROTOCOL"
      badgeIcon={<ShieldCheck className="h-3.5 w-3.5" />}
      title="How MediserveIndia Coordinates Your Care"
      description="We eliminate the bureaucratic stress, language barriers, and hospital markups so you and your family can focus entirely on healing."
      variant="white"
    >
      {/* Top Tab Switcher: 4-Step Protocol vs Day-by-Day Timeline */}
      <div className="flex items-center justify-center mb-10">
        <div className="inline-flex p-1 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-inner">
          <button
            type="button"
            onClick={() => setActiveTab('protocol')}
            className={cn(
              'px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center gap-2',
              activeTab === 'protocol'
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            )}
          >
            <Layers className="h-4 w-4 text-sky-500" />
            <span>The 4-Step Care Protocol</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('itinerary')}
            className={cn(
              'px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center gap-2',
              activeTab === 'itinerary'
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            )}
          >
            <Calendar className="h-4 w-4 text-amber-500" />
            <span>Treatment Travel Itineraries</span>
            <span className="hidden sm:inline-block px-1.5 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[10px] font-mono font-bold">
              Day-by-Day
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'protocol' ? (
          <motion.div
            key="protocol-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="space-y-10"
          >
            {/* Interactive Progress Roadmap Tracker (Desktop) */}
            <div className="hidden lg:block relative">
              <div className="flex items-center justify-between relative z-10 px-8">
                {careSteps.map((item, idx) => {
                  const isCurrent = activeStepIndex === idx
                  const isPassed = idx <= activeStepIndex
                  return (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => setActiveStepIndex(idx)}
                      className="flex flex-col items-center gap-2 group cursor-pointer focus:outline-none"
                    >
                      <div
                        className={cn(
                          'w-11 h-11 rounded-full flex items-center justify-center font-mono text-xs font-bold transition-all duration-300 border-2',
                          isCurrent
                            ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white shadow-[0_0_24px_rgba(2,132,199,0.4)] scale-110'
                            : isPassed
                            ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white border-slate-300 dark:border-slate-700'
                            : 'bg-card text-muted-foreground border-border group-hover:border-foreground/40'
                        )}
                      >
                        {item.step}
                      </div>
                      <span
                        className={cn(
                          'text-xs font-semibold tracking-tight transition-colors',
                          isCurrent ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground'
                        )}
                      >
                        {item.title}
                      </span>
                    </button>
                  )
                })}
              </div>

              {/* Background Connecting Line */}
              <div className="absolute top-5.5 left-16 right-16 h-[2px] bg-slate-200 dark:bg-slate-800 z-0" />
              <div
                className="absolute top-5.5 left-16 h-[2px] bg-gradient-to-r from-sky-500 via-emerald-500 to-amber-500 transition-all duration-500 z-0"
                style={{
                  width: `${(activeStepIndex / (careSteps.length - 1)) * 100 * 0.88}%`,
                }}
              />
            </div>

            {/* Step Cards Grid (Double-Bezel Hardware Architecture) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {careSteps.map((item, idx) => {
                const isSelected = activeStepIndex === idx
                return (
                  <div
                    key={item.step}
                    onClick={() => setActiveStepIndex(idx)}
                    className={cn(
                      'group relative p-1.5 rounded-[18px] bg-muted/40 border transition-all duration-300 cursor-pointer flex flex-col justify-between',
                      isSelected
                        ? 'border-foreground/30 shadow-[0_16px_36px_-8px_rgba(0,0,0,0.12)] dark:shadow-[0_16px_36px_-8px_rgba(0,0,0,0.5)] -translate-y-1.5 ring-1 ring-foreground/20'
                        : 'border-border hover:border-foreground/20 hover:shadow-md hover:-translate-y-1'
                    )}
                  >
                    {/* Inner Core Container */}
                    <div className="bg-card rounded-[14px] p-5 sm:p-6 h-full flex flex-col justify-between border border-border/60 relative overflow-hidden">
                      {/* Top hairline accent bar */}
                      <div
                        className={cn(
                          'absolute top-0 left-0 right-0 h-[3px] transition-transform duration-300 origin-left',
                          isSelected ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                          item.accentBar
                        )}
                      />

                      <div>
                        {/* Header Row: Step Badge & Turnaround SLA */}
                        <div className="flex items-center justify-between mb-5">
                          <span
                            className={cn(
                              'font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-[6px] border transition-all duration-200 shadow-2xs',
                              item.badge
                            )}
                          >
                            STEP {item.step}
                          </span>
                          <span className="text-[10px] font-mono font-medium text-muted-foreground flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>{item.turnaround}</span>
                          </span>
                        </div>

                        {/* Authentic Process Step Photo */}
                        <div className="w-full aspect-[16/10] rounded-[10px] overflow-hidden relative mb-4 border border-border/80 shadow-2xs group-hover:scale-[1.02] transition-transform duration-300 bg-muted">
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 25vw"
                          />
                        </div>

                        <div className="space-y-1 mb-3">
                          <h3 className="font-semibold text-foreground text-base tracking-tight group-hover:text-primary transition-colors">
                            {item.title}
                          </h3>
                          <p className="text-[11px] font-mono text-muted-foreground">
                            {item.subtitle}
                          </p>
                        </div>

                        <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                          {item.description}
                        </p>

                        {/* Micro-Deliverables Checkpoints */}
                        <div className="space-y-1.5 pt-3 border-t border-border/60">
                          {item.deliverables.map((del, i) => (
                            <div key={i} className="flex items-start gap-1.5 text-[11px] text-muted-foreground">
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                              <span>{del}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Footer CTA Trigger */}
                      <div className="mt-5 pt-3 border-t border-border/60 flex items-center justify-between text-[11px]">
                        <span className="font-mono text-muted-foreground group-hover:text-foreground transition-colors font-medium">
                          {isSelected ? 'Viewing Details ↓' : 'Click to Inspect'}
                        </span>
                        <ArrowRight className={cn(
                          'h-3.5 w-3.5 text-muted-foreground group-hover:text-foreground transition-transform',
                          isSelected ? 'rotate-90' : 'group-hover:translate-x-1'
                        )} />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Interactive Step Intelligence & Deep-Dive Inspector Panel */}
            <div className="p-1.5 rounded-[20px] bg-gradient-to-b from-slate-100 to-slate-200/60 dark:from-slate-800/80 dark:to-slate-900 border border-slate-300/80 dark:border-slate-700/80 shadow-lg">
              <div className="bg-white dark:bg-[#070d18] rounded-[16px] p-6 sm:p-8 border border-slate-200 dark:border-slate-800 relative overflow-hidden">
                {/* Background Ambient Glow */}
                <div
                  className="absolute -top-24 -right-24 w-72 h-72 rounded-full blur-[100px] pointer-events-none opacity-30"
                  style={{ backgroundColor: careSteps[activeStepIndex].accentColor }}
                />

                <div className="relative z-10">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          'h-10 w-10 rounded-lg flex items-center justify-center font-mono font-bold text-sm border',
                          careSteps[activeStepIndex].iconBox
                        )}
                      >
                        {careSteps[activeStepIndex].step}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                            {careSteps[activeStepIndex].title} — In-Depth Specification
                          </h4>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-mono font-semibold">
                            ACTIVE PROTOCOL
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400">
                          {careSteps[activeStepIndex].subtitle} · Turnaround SLA: {careSteps[activeStepIndex].turnaround}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => openModal(careSteps[activeStepIndex].intent)}
                      className="px-4 py-2 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 font-semibold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs shrink-0"
                    >
                      <span>{careSteps[activeStepIndex].ctaText}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Step-Specific Deep Dive Interactive Artifacts */}
                  {activeStepIndex === 0 && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      <div className="lg:col-span-2 space-y-4">
                        <h5 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                          <Lock className="h-4 w-4 text-sky-500" />
                          <span>256-Bit HIPAA Compliant Medical Intake Protocol</span>
                        </h5>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          Your medical files are protected under international patient confidentiality frameworks. Files are securely transmitted directly to our Chief Medical Officer desk for multi-specialty triage.
                        </p>

                        {/* Interactive Upload Box Mockup */}
                        <div
                          onClick={() => openModal('Medical Records Intake')}
                          className="border-2 border-dashed border-sky-400/40 dark:border-sky-500/30 rounded-xl p-6 bg-sky-50/50 dark:bg-sky-950/20 hover:bg-sky-50 dark:hover:bg-sky-950/40 transition-colors cursor-pointer text-center group"
                        >
                          <FileUp className="h-8 w-8 text-sky-500 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                          <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                            Click to Upload Diagnostic Scans or Medical Reports
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 font-mono">
                            Supported: DICOM, MRI / CT Scans, Biopsy Histopathology (PDF/ZIP, Max 100MB)
                          </p>
                        </div>
                      </div>

                      <div className="rounded-xl bg-slate-50 dark:bg-slate-900/90 p-5 border border-slate-200 dark:border-slate-800 space-y-3">
                        <h6 className="text-xs font-mono font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                          Intake Guarantees
                        </h6>
                        <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                          <li className="flex items-center gap-2">
                            <BadgeCheck className="h-4 w-4 text-sky-500 shrink-0" />
                            <span>Zero registration or intake consulting fees</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <BadgeCheck className="h-4 w-4 text-sky-500 shrink-0" />
                            <span>Encrypted server storage in ISO-27001 data center</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <BadgeCheck className="h-4 w-4 text-sky-500 shrink-0" />
                            <span>MD initial triage completed in &lt; 15 minutes</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  )}

                  {activeStepIndex === 1 && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      <div className="lg:col-span-2 space-y-4">
                        <h5 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                          <Building2 className="h-4 w-4 text-emerald-500" />
                          <span>Multi-Hospital Chief Surgeon Panel Evaluation</span>
                        </h5>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          Rather than locking you into a single hospital, Mediserve independently dispatches your dossier to 2–3 leading tertiary hospital departments (Apollo, Fortis, Max, Medanta) to get competing clinical opinions and upfront itemized estimates.
                        </p>

                        {/* Interactive Comparison Preview Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                          <div className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 space-y-1.5">
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-xs text-slate-900 dark:text-white">Apollo Hospitals</span>
                              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold">JCI</span>
                            </div>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">Chief Surgeon: Dr. S. K. (32 yrs exp)</p>
                            <p className="text-xs font-mono font-bold text-slate-900 dark:text-white">Itemized Quote: ~$4,800</p>
                          </div>
                          <div className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 space-y-1.5">
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-xs text-slate-900 dark:text-white">Fortis Healthcare</span>
                              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold">NABH</span>
                            </div>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">Chief Surgeon: Dr. R. G. (28 yrs exp)</p>
                            <p className="text-xs font-mono font-bold text-slate-900 dark:text-white">Itemized Quote: ~$4,500</p>
                          </div>
                          <div className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 space-y-1.5">
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-xs text-slate-900 dark:text-white">Medanta The Medicity</span>
                              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold">JCI</span>
                            </div>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">Chief Surgeon: Dr. V. T. (30 yrs exp)</p>
                            <p className="text-xs font-mono font-bold text-slate-900 dark:text-white">Itemized Quote: ~$4,950</p>
                          </div>
                        </div>
                      </div>

                      <div className="rounded-xl bg-slate-50 dark:bg-slate-900/90 p-5 border border-slate-200 dark:border-slate-800 space-y-3">
                        <h6 className="text-xs font-mono font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                          Quote Deliverables
                        </h6>
                        <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                          <li className="flex items-center gap-2">
                            <BadgeCheck className="h-4 w-4 text-emerald-500 shrink-0" />
                            <span>Surgeon proposed treatment technique & implant make</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <BadgeCheck className="h-4 w-4 text-emerald-500 shrink-0" />
                            <span>Length of hospital stay + recuperation period</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <BadgeCheck className="h-4 w-4 text-emerald-500 shrink-0" />
                            <span>Zero hidden hospital charges or brokerage fees</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  )}

                  {activeStepIndex === 2 && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      <div className="lg:col-span-2 space-y-4">
                        <h5 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                          <PlaneTakeoff className="h-4 w-4 text-amber-500" />
                          <span>Fast-Track Indian Medical Visa (e-Med Visa) & Travel Setup</span>
                        </h5>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          We secure official Government Medical Visa Invitation Letters from accredited hospital registrars within 24 hours. We assist both the patient and up to 2 medical attendants for expedited embassy clearance.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                          <div className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 space-y-1">
                            <FileText className="h-4 w-4 text-amber-500 mb-1" />
                            <span className="font-bold text-xs text-slate-900 dark:text-white block">Official Visa Letter</span>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">Embassy priority letter with hospital seal & registration code</p>
                          </div>
                          <div className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 space-y-1">
                            <Car className="h-4 w-4 text-amber-500 mb-1" />
                            <span className="font-bold text-xs text-slate-900 dark:text-white block">Airport VIP Pickup</span>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">Chauffeured vehicle with coordinator waiting at arrivals gate</p>
                          </div>
                          <div className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 space-y-1">
                            <Hotel className="h-4 w-4 text-amber-500 mb-1" />
                            <span className="font-bold text-xs text-slate-900 dark:text-white block">Recovery Accommodation</span>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">Pre-negotiated 4-star hotel suites within 1 km of hospital</p>
                          </div>
                        </div>
                      </div>

                      <div className="rounded-xl bg-slate-50 dark:bg-slate-900/90 p-5 border border-slate-200 dark:border-slate-800 space-y-3">
                        <h6 className="text-xs font-mono font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                          Travel Concierge SLA
                        </h6>
                        <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                          <li className="flex items-center gap-2">
                            <BadgeCheck className="h-4 w-4 text-amber-500 shrink-0" />
                            <span>Visa letter generated within 24 hours of decision</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <BadgeCheck className="h-4 w-4 text-amber-500 shrink-0" />
                            <span>Complimentary 5G Local SIM card & currency exchange</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <BadgeCheck className="h-4 w-4 text-amber-500 shrink-0" />
                            <span>Wheelchair transit assistance at airport gates</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  )}

                  {activeStepIndex === 3 && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      <div className="lg:col-span-2 space-y-4">
                        <h5 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                          <HeartHandshake className="h-4 w-4 text-rose-500" />
                          <span>Dedicated 1-on-1 Bedside Care Liaison & Telemedicine</span>
                        </h5>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          Your assigned liaison accompanies you during doctor rounds, facilitates immediate language translation with the nursing team, manages direct hospital billing, and coordinates your 12-month post-op tele-followups once you return home.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                          <div className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 space-y-1">
                            <Globe className="h-4 w-4 text-rose-500 mb-1" />
                            <span className="font-bold text-xs text-slate-900 dark:text-white block">Bilingual Support</span>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">Native Arabic, Russian, French, Swahili & English translators</p>
                          </div>
                          <div className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 space-y-1">
                            <CreditCard className="h-4 w-4 text-rose-500 mb-1" />
                            <span className="font-bold text-xs text-slate-900 dark:text-white block">Direct Hospital Pay</span>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">Pay the hospital directly — no middleman markups or fees</p>
                          </div>
                          <div className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 space-y-1">
                            <Activity className="h-4 w-4 text-rose-500 mb-1" />
                            <span className="font-bold text-xs text-slate-900 dark:text-white block">12-Month Tele-Followup</span>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">Regular video consultations with your treating surgeon</p>
                          </div>
                        </div>
                      </div>

                      <div className="rounded-xl bg-slate-50 dark:bg-slate-900/90 p-5 border border-slate-200 dark:border-slate-800 space-y-3">
                        <h6 className="text-xs font-mono font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                          In-Country Care Guarantee
                        </h6>
                        <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                          <li className="flex items-center gap-2">
                            <BadgeCheck className="h-4 w-4 text-rose-500 shrink-0" />
                            <span>24/7 dedicated WhatsApp & phone hotline</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <BadgeCheck className="h-4 w-4 text-rose-500 shrink-0" />
                            <span>Daily in-person coordinator hospital visits</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <BadgeCheck className="h-4 w-4 text-rose-500 shrink-0" />
                            <span>Fit-to-fly medical clearances & prescription exports</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="itinerary-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="space-y-8"
          >
            {/* Treatment Selector Chips */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {TREATMENT_ITINERARIES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedItineraryId(item.id)}
                  className={cn(
                    'px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer border flex items-center gap-2',
                    selectedItineraryId === item.id
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white shadow-md'
                      : 'bg-card text-muted-foreground border-border hover:border-foreground/40 hover:text-foreground'
                  )}
                >
                  <Activity className="h-3.5 w-3.5 text-sky-500" />
                  <span>{item.name}</span>
                  <span className="text-[11px] font-mono opacity-80">({item.totalDays})</span>
                </button>
              ))}
            </div>

            {/* Selected Treatment Header Card */}
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono text-sky-600 dark:text-sky-400 font-bold uppercase tracking-wider">
                  {currentItinerary.specialty}
                </span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                  {currentItinerary.name} — Typical Patient Journey
                </h3>
              </div>
              <div className="flex items-center gap-3 font-mono text-xs text-slate-600 dark:text-slate-300 shrink-0">
                <span className="px-3 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-2xs font-semibold">
                  ⏱️ {currentItinerary.totalDays} Total
                </span>
                <span className="px-3 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-2xs">
                  🏥 {currentItinerary.hospitalDays}
                </span>
                <span className="px-3 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-2xs hidden md:inline-block">
                  🏨 {currentItinerary.rehabDays}
                </span>
              </div>
            </div>

            {/* Vertical Milestone Timeline */}
            <div className="relative pl-6 sm:pl-8 border-l-2 border-slate-200 dark:border-slate-800 space-y-6 sm:space-y-8 my-4 ml-4 sm:ml-6">
              {currentItinerary.timeline.map((point, index) => (
                <div key={index} className="relative group">
                  {/* Timeline Pulse Node */}
                  <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-6 h-6 rounded-full bg-white dark:bg-slate-950 border-2 border-sky-500 flex items-center justify-center shadow-xs">
                    <div className="w-2 h-2 rounded-full bg-sky-500 group-hover:scale-150 transition-transform" />
                  </div>

                  {/* Milestone Card */}
                  <div className="p-5 sm:p-6 rounded-xl bg-card border border-border/80 shadow-xs hover:shadow-md transition-shadow">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
                          {point.dayRange}
                        </span>
                        <h4 className="font-bold text-slate-900 dark:text-white text-base">
                          {point.title}
                        </h4>
                      </div>
                      <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 w-fit">
                        {point.phase}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                      {point.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3 border-t border-border/60 text-xs">
                      <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                        <Building2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span><strong className="text-slate-700 dark:text-slate-300">Stay:</strong> {point.hospitalStay}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                        <UserCheck className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                        <span><strong className="text-slate-700 dark:text-slate-300">Liaison:</strong> {point.coordinatorTask}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Timeline Action Bar */}
            <div className="text-center pt-4">
              <button
                type="button"
                onClick={() => openModal(currentItinerary.name)}
                className="px-6 py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-all cursor-pointer shadow-md"
              >
                <span>Get Customized Travel Itinerary for {currentItinerary.name}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Clinical Trust & Compliance Strip */}
      <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 text-xs">
            <Lock className="h-4 w-4 text-sky-500 shrink-0" />
            <span className="text-slate-700 dark:text-slate-300 font-medium">256-Bit HIPAA Data Security</span>
          </div>
          <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 text-xs">
            <Building2 className="h-4 w-4 text-emerald-500 shrink-0" />
            <span className="text-slate-700 dark:text-slate-300 font-medium">100% JCI & NABH Accredited</span>
          </div>
          <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 text-xs">
            <Award className="h-4 w-4 text-amber-500 shrink-0" />
            <span className="text-slate-700 dark:text-slate-300 font-medium">NMC Board-Certified Surgeons</span>
          </div>
          <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 text-xs">
            <CreditCard className="h-4 w-4 text-rose-500 shrink-0" />
            <span className="text-slate-700 dark:text-slate-300 font-medium">Direct Hospital Billing (0 Markup)</span>
          </div>
        </div>
      </div>

      {/* Reassurance Dispatch Banner (Double-Bezel Architecture) */}
      <div className="mt-8 p-1.5 rounded-[18px] bg-muted/40 border border-border/80 ring-1 ring-black/5 dark:ring-white/10">
        <div className="bg-card rounded-[14px] p-6 sm:p-8 lg:p-10 border border-border/60 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-mono font-medium">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Guaranteed Patient Data Privacy & Zero Booking Surcharge</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
              Have an urgent diagnosis or complex case?
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Our international medical director desk is active 24/7. Upload scans or chat directly with an accredited surgical coordinator on WhatsApp.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto shrink-0">
            <a
              href="https://wa.me/919810147453?text=Hello%20MediserveIndia%2C%20I%20have%20an%20urgent%20case%20to%20review."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto h-11 px-5 rounded-[8px] bg-background hover:bg-accent text-foreground border border-border font-medium text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <MessageSquare className="h-4 w-4 text-emerald-500" />
              <span>WhatsApp Coordinator</span>
            </a>

            <button
              type="button"
              onClick={() => openModal('Urgent Case Review')}
              className="w-full sm:w-auto h-11 px-6 rounded-[8px] bg-foreground text-background hover:opacity-90 font-medium text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
            >
              <span>Start Free Case Review</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
