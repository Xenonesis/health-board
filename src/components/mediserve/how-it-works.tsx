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
  Building2
} from 'lucide-react'
import Link from 'next/link'
import { SectionWrapper } from '@/components/mediserve/section-wrapper'
import { cn } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'

const careSteps = [
  {
    step: '01',
    icon: FileUp,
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
    quoteBadge: 'Free Dossier Setup'
  },
  {
    step: '02',
    icon: Stethoscope,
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
    quoteBadge: 'Verified Surgeon Quotes'
  },
  {
    step: '03',
    icon: PlaneTakeoff,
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
    quoteBadge: 'Fast-Track Visas'
  },
  {
    step: '04',
    icon: HeartHandshake,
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
    quoteBadge: 'Lifetime Care Support'
  },
]

export function HowItWorks() {
  const [activeStepIndex, setActiveStepIndex] = useState(1) // Default highlight on Step 02 (Doctor Review)

  return (
    <SectionWrapper
      id="how-it-works"
      badge="THE CARE CONCIERGE PROTOCOL"
      badgeIcon={<ShieldCheck className="h-3.5 w-3.5" />}
      title="How MediserveIndia Coordinates Your Care"
      description="We eliminate the bureaucratic stress and language barriers so you and your family can focus entirely on healing."
      variant="white"
    >
      {/* Interactive Progress Roadmap Tracker (Desktop) */}
      <div className="hidden lg:block mb-10 relative">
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
                    'w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs font-bold transition-all duration-300 border-2',
                    isCurrent
                      ? 'bg-foreground text-background border-foreground shadow-[0_0_20px_rgba(0,0,0,0.2)] scale-110'
                      : isPassed
                      ? 'bg-accent text-foreground border-border'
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
        <div className="absolute top-5 left-16 right-16 h-[2px] bg-border z-0" />
        <div
          className="absolute top-5 left-16 h-[2px] bg-foreground transition-all duration-500 z-0"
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
                'group relative p-1.5 rounded-[16px] bg-muted/40 border transition-all duration-300 cursor-pointer flex flex-col justify-between',
                isSelected
                  ? 'border-foreground/30 shadow-[0_16px_36px_-8px_rgba(0,0,0,0.12)] dark:shadow-[0_16px_36px_-8px_rgba(0,0,0,0.5)] -translate-y-1.5 ring-1 ring-foreground/20'
                  : 'border-border hover:border-foreground/20 hover:shadow-md hover:-translate-y-1'
              )}
            >
              {/* Inner Core Container */}
              <div className="bg-card rounded-[12px] p-5 sm:p-6 h-full flex flex-col justify-between border border-border/60 relative overflow-hidden">
                {/* Top hairline accent bar on hover */}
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
                        'font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-[4px] border transition-all duration-200 shadow-2xs',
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

                  {/* Colorful Step Icon Container with Kinetic Hover */}
                  <div
                    className={cn(
                      'h-12 w-12 rounded-[8px] border flex items-center justify-center mb-4 transition-all duration-300 shadow-2xs group-hover:scale-110',
                      item.iconBox
                    )}
                  >
                    <item.icon className="h-6 w-6 transition-transform duration-300 group-hover:rotate-6" />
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
                        <CheckCircle2 className="h-3 w-3 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{del}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Tag */}
                <div className="mt-5 pt-3 border-t border-border/60 flex items-center justify-between text-[11px]">
                  <span className="font-mono text-muted-foreground group-hover:text-foreground transition-colors font-medium">
                    {item.quoteBadge}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Reassurance Dispatch Banner (Double-Bezel Architecture) */}
      <div className="mt-12 p-1.5 rounded-[16px] bg-muted/40 border border-border/80 ring-1 ring-black/5 dark:ring-white/10">
        <div className="bg-card rounded-[12px] p-6 sm:p-8 lg:p-10 border border-border/60 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-mono">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Guaranteed Patient Data Privacy & Zero Booking Surcharge</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
              Have an urgent diagnosis or complex case?
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Our international medical director desk is active 24/7. Upload scans or chat directly with an accredited surgical coordinator.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto shrink-0">
            <a
              href="https://wa.me/919810147453?text=Hello%20MediserveIndia%2C%20I%20have%20an%20urgent%20case%20to%20review."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto h-11 px-5 rounded-[6px] bg-background hover:bg-accent text-foreground border border-border font-medium text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <MessageSquare className="h-4 w-4 text-emerald-500" />
              <span>WhatsApp Coordinator</span>
            </a>

            <Link
              href="/medical-inquiry"
              className="w-full sm:w-auto h-11 px-6 rounded-[6px] bg-foreground text-background hover:opacity-90 font-medium text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
            >
              <span>Start Free Case Review</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
