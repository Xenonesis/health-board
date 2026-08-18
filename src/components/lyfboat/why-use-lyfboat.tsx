'use client'

import { Search, Clock, Compass, ShieldCheck, Headphones, Gift, Globe2, Building2 } from 'lucide-react'
import { SectionWrapper } from '@/components/lyfboat/section-wrapper'
import { AnimatedCounter } from '@/components/lyfboat/animated-counter'

const reasons = [
  {
    icon: Search,
    title: 'Curated Hospital Selection',
    description: 'Direct access to NABH & JCI accredited hospitals in India with transparent price lists, specialist profiles, and verified clinical histories.',
    isPrimary: true,
  },
  {
    icon: Clock,
    title: 'Rapid 24-Hour Review',
    description: 'Senior medical coordinators and doctor panels evaluate your diagnosis and return doctor opinions within hours.',
    isPrimary: false,
  },
  {
    icon: Compass,
    title: 'Full Travel & Visa Support',
    description: 'We issue official medical visa invitation letters, arrange airport pickup, and coordinate translator support at the hospital.',
    isPrimary: false,
  },
  {
    icon: ShieldCheck,
    title: 'Strict Quality Accreditation',
    description: 'We partner exclusively with top-tier healthcare institutions meeting stringent global clinical safety benchmarks.',
    isPrimary: false,
  },
  {
    icon: Headphones,
    title: 'Dedicated WhatsApp Care Desk',
    description: 'Direct human guidance at every step. Message your personal case manager anytime before, during, and after your trip.',
    isPrimary: false,
  },
  {
    icon: Gift,
    title: '100% Free Advisory for Patients',
    description: 'Zero hidden fees. Patients never pay for inquiry submission, cost comparisons, doctor second opinions, or travel coordination.',
    isPrimary: true,
  },
]

export function WhyUseLyfboat() {
  return (
    <SectionWrapper
      id="about"
      badge="PATIENTS, NOT PAPERWORK"
      badgeIcon={<Globe2 className="h-3.5 w-3.5" />}
      title="Why Choose MediserveIndia"
      description="We simplify cross-border healthcare so you can focus on healing. Humanized guidance with no intermediaries."
      variant="paper"
    >
      {/* Reasons grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {reasons.map((reason) => (
          <div
            key={reason.title}
            className="bg-white dark:bg-[#1F1B16] rounded-3xl p-7 border border-[#EFECE6] dark:border-white/10 hover:shadow-warm-card transition-all duration-300 group"
          >
            <div className={`h-12 w-12 rounded-2xl ${reason.isPrimary ? 'bg-[#FFF5F2] text-[#E85D42]' : 'bg-[#2D5A43]/10 text-[#2D5A43] dark:text-[#366A50]'} flex items-center justify-center mb-5 shadow-subtle group-hover:scale-105 transition-transform`}>
              <reason.icon className="h-6 w-6" strokeWidth={2} />
            </div>
            <h3 className="font-bold text-base text-[#1E1A14] dark:text-[#F4F0E8] mb-2">{reason.title}</h3>
            <p className="text-xs sm:text-sm text-[#6E675F] dark:text-[#A69E94] leading-relaxed">{reason.description}</p>
          </div>
        ))}
      </div>

      {/* Bottom stats banner */}
      <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { end: 150, suffix: '+', label: 'Accredited Hospitals', icon: Building2 },
          { end: 50, suffix: 'K+', label: 'Patients Assisted', icon: Globe2 },
          { end: 85, suffix: '+', label: 'Countries Supported', icon: Compass },
          { end: 99, suffix: '%', label: 'Satisfaction Score', icon: Headphones },
        ].map((stat) => (
          <div key={stat.label} className="bg-white dark:bg-[#1F1B16] rounded-3xl p-6 text-center border border-[#EFECE6] dark:border-white/10 shadow-subtle hover:shadow-warm-card transition-all">
            <div className="h-11 w-11 rounded-2xl bg-[#FAF8F4] dark:bg-white/5 flex items-center justify-center mx-auto mb-3 text-[#E85D42]">
              <stat.icon className="h-5 w-5" />
            </div>
            <div className="text-2xl lg:text-3xl font-bold font-mono text-[#1E1A14] dark:text-[#F4F0E8]">
              <AnimatedCounter end={stat.end} suffix={stat.suffix} />
            </div>
            <div className="text-xs text-[#6E675F] dark:text-[#A69E94] mt-1 font-medium">{stat.label}</div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
