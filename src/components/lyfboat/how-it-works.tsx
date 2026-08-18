'use client'

import { Search, FileText, CheckCircle2, Plane, Home, ArrowRight, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { SectionWrapper } from '@/components/lyfboat/section-wrapper'

const steps = [
  {
    icon: Search,
    title: 'Find & Compare Hospitals',
    description: 'Explore verified hospital profiles, surgeon qualifications, and transparent pricing in ₹.',
  },
  {
    icon: FileText,
    title: 'Get Free Doctor Opinion',
    description: 'Submit your reports through our intake desk to receive direct specialist recommendations.',
  },
  {
    icon: CheckCircle2,
    title: 'Select Your Care Plan',
    description: 'Finalize the right hospital with tailored cost estimates and zero agent markups.',
  },
  {
    icon: Plane,
    title: 'Hassle-free Logistics',
    description: 'Our care coordinators assist with medical visas, complimentary airport transfers, and local stay.',
  },
  {
    icon: Home,
    title: 'Treatment & Recovery',
    description: 'Receive top-quality medical care in India with dedicated patient concierge throughout your stay.',
  },
]

export function HowItWorks() {
  return (
    <SectionWrapper
      id="how-it-works"
      badge="SIMPLE 5-STEP JOURNEY"
      badgeIcon={<ArrowRight className="h-3.5 w-3.5" />}
      title="Patients, Not Paperwork"
      description="We remove the confusion and administrative burden so you can focus entirely on healing."
      variant="slate"
    >
      <div className="relative">
        {/* Connecting line */}
        <div className="hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-[#EFECE6] dark:bg-white/10" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4 relative">
          {steps.map((step, idx) => (
            <div key={step.title} className="relative group">
              {/* Step number */}
              <div className="absolute -top-3 -right-2 z-10 h-8 w-8 rounded-full bg-[#1E1A14] dark:bg-[#F4F0E8] text-white dark:text-[#1E1A14] font-mono text-xs font-bold flex items-center justify-center border-2 border-white dark:border-[#1F1B16] shadow-subtle">
                0{idx + 1}
              </div>

              <div className="bg-white dark:bg-[#1F1B16] rounded-3xl p-6 border border-[#EFECE6] dark:border-white/10 shadow-warm-card hover:shadow-warm-hover hover:-translate-y-1 transition-all duration-300 h-full flex flex-col items-center text-center">
                <div className="h-14 w-14 rounded-2xl bg-[#FFF5F2] dark:bg-white/10 flex items-center justify-center mb-4 group-hover:bg-[#E85D42] text-[#E85D42] group-hover:text-white transition-all shadow-subtle">
                  <step.icon className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-[#1E1A14] dark:text-[#F4F0E8] mb-2 text-sm leading-snug">
                  {step.title}
                </h3>
                <p className="text-xs text-[#6E675F] dark:text-[#A69E94] leading-relaxed">
                  {step.description}
                </p>
              </div>

              {idx < steps.length - 1 && (
                <div className="hidden lg:flex absolute top-12 -right-3 z-10 h-6 w-6 items-center justify-center bg-white dark:bg-[#1F1B16] rounded-full border border-[#EFECE6] dark:border-white/10 shadow-subtle">
                  <ArrowRight className="h-3 w-3 text-[#E85D42]" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* CTA banner */}
      <div className="mt-14 bg-[#1E1A14] dark:bg-[#171512] rounded-3xl p-8 lg:p-12 text-white text-center shadow-warm-card border border-white/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#E85D42]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-white font-mono text-[11px] uppercase tracking-wider mb-4">
            <Sparkles className="h-3 w-3 text-[#FEF08A]" />
            <span>Direct Hospital Opinions</span>
          </div>
          <h3 className="text-2xl lg:text-3xl font-bold tracking-tight mb-3">
            Begin your medical journey with peace of mind.
          </h3>
          <p className="text-[#A69E94] mb-8 text-sm leading-relaxed">
            Submit your case securely. Our medical coordinators evaluate your diagnosis with top accredited hospital specialists within 24 hours.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/medical-inquiry"
              className="inline-flex items-center gap-2 bg-[#E85D42] hover:bg-[#DE5238] active:scale-[0.98] text-white font-semibold px-7 py-3.5 rounded-full text-xs shadow-coral transition-all"
            >
              <span>Submit Medical Inquiry</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="https://wa.me/919810147453"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#2D5A43] hover:bg-[#234734] text-white font-semibold px-6 py-3.5 rounded-full text-xs transition-all"
            >
              <span>WhatsApp Coordinator</span>
            </a>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
