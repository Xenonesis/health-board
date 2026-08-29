'use client'

import { ShieldCheck, Clock, Compass, HeartHandshake, CheckCircle2, MessageSquare, ArrowRight, Activity, Award } from 'lucide-react'
import Link from 'next/link'
import { SectionWrapper } from '@/components/mediserve/section-wrapper'

export function WhyUseMediserve() {
  return (
    <SectionWrapper
      id="about"
      align="left"
      badge="CLINICAL STANDARDS & PATIENT GUARANTEE"
      badgeIcon={<ShieldCheck className="h-3.5 w-3.5" />}
      title="Why International Patients Trust MediserveIndia"
      description="We bridge international patients directly with accredited Indian tertiary hospitals — eliminating confusing paperwork, inflated prices, and administrative barriers."
      variant="white"
    >
      {/* Asymmetric Clinical Bento Grid with Signature 5-Stop Chromatic Accents (DESIGN.md) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
        {/* Card 1: Purple Accent (#7a3dff) - Clinical Excellence & JCI Network */}
        <div className="group lg:col-span-7 bg-[#7a3dff] text-white rounded-[8px] p-8 flex flex-col justify-between space-y-6 shadow-layered hover:shadow-[0_24px_48px_-10px_rgba(122,61,255,0.4)] hover:-translate-y-2.5 hover:scale-[1.01] transition-all duration-300 ease-out cursor-default">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="h-11 w-11 rounded-[6px] bg-white/10 border border-white/20 flex items-center justify-center group-hover:scale-120 group-hover:rotate-6 group-hover:bg-white/20 transition-all duration-300 shadow-sm">
                <ShieldCheck className="h-6 w-6 text-white" />
              </div>
              <span className="font-mono text-xs font-semibold px-3 py-1 rounded-[4px] bg-white/10 border border-white/20 group-hover:bg-white/20 transition-colors">
                TOP 1% HOSPITALS
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-semibold leading-tight text-white">
              NABH &amp; JCI Accredited Medical Centers Only
            </h3>
            <p className="text-sm text-white/85 leading-relaxed">
              We partner strictly with hospitals meeting rigorous international patient safety benchmarks — including Fortis, Medanta, Apollo, and Max Healthcare.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6 border-t border-white/20">
            <div className="flex items-center gap-2 text-xs font-medium">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-white group-hover:scale-110 transition-transform" />
              <span>US &amp; UK Board Certified Doctors</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-white group-hover:scale-110 transition-transform" />
              <span>Dedicated International Wings</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-white group-hover:scale-110 transition-transform" />
              <span>Robotic &amp; CyberKnife Infrastructure</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-white group-hover:scale-110 transition-transform" />
              <span>Zero Patient Waiting Lists</span>
            </div>
          </div>
        </div>

        {/* Card 2: Blue Accent (#3b89ff) - 24-Hour Review Turnaround */}
        <div className="group lg:col-span-5 bg-[#3b89ff] text-white rounded-[8px] p-8 flex flex-col justify-between space-y-6 shadow-layered hover:shadow-[0_24px_48px_-10px_rgba(59,137,255,0.4)] hover:-translate-y-2.5 hover:scale-[1.01] transition-all duration-300 ease-out cursor-default">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="h-11 w-11 rounded-[6px] bg-white/10 border border-white/20 flex items-center justify-center group-hover:scale-120 group-hover:rotate-12 group-hover:bg-white/20 transition-all duration-300 shadow-sm">
                <Clock className="h-6 w-6 text-white" />
              </div>
              <span className="font-mono text-xs font-semibold px-3 py-1 rounded-[4px] bg-white/10 border border-white/20 group-hover:bg-white/20 transition-colors">
                &lt; 24H SLA
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-semibold leading-tight text-white">
              Rapid Surgeon Opinions &amp; Itemized Estimates
            </h3>
            <p className="text-sm text-white/85 leading-relaxed">
              Upload your medical reports once. Our medical board triages them across 2–3 hospital departments and delivers verified doctor opinions within 24 hours.
            </p>
          </div>

          <div className="p-4 rounded-[6px] bg-white/10 border border-white/20 group-hover:bg-white/15 transition-colors">
            <div className="text-xs font-mono font-medium text-white/90">
              ✓ 100% Free · No Commitment Required
            </div>
          </div>
        </div>

        {/* Card 3: Orange Accent (#ff6b00) - Logistics & Visa */}
        <div className="group lg:col-span-4 bg-[#ff6b00] text-white rounded-[8px] p-8 space-y-4 shadow-layered hover:shadow-[0_24px_48px_-10px_rgba(255,107,0,0.4)] hover:-translate-y-2.5 hover:scale-[1.01] transition-all duration-300 ease-out cursor-default">
          <div className="h-11 w-11 rounded-[6px] bg-white/10 border border-white/20 flex items-center justify-center group-hover:scale-120 group-hover:rotate-6 group-hover:bg-white/20 transition-all duration-300 shadow-sm">
            <Compass className="h-6 w-6 text-white" />
          </div>
          <h3 className="text-lg font-semibold text-white">
            End-to-End Travel Concierge
          </h3>
          <p className="text-xs text-white/85 leading-relaxed">
            Official medical visa assistance letters, airport reception, language interpreters, and accommodation coordination.
          </p>
        </div>

        {/* Card 4: Pink Accent (#ed52cb) - 24/7 Human Case Manager */}
        <div className="group lg:col-span-4 bg-[#ed52cb] text-white rounded-[8px] p-8 space-y-4 shadow-layered hover:shadow-[0_24px_48px_-10px_rgba(237,82,203,0.4)] hover:-translate-y-2.5 hover:scale-[1.01] transition-all duration-300 ease-out cursor-default">
          <div className="h-11 w-11 rounded-[6px] bg-white/10 border border-white/20 flex items-center justify-center group-hover:scale-120 group-hover:-rotate-6 group-hover:bg-white/20 transition-all duration-300 shadow-sm">
            <HeartHandshake className="h-6 w-6 text-white" />
          </div>
          <h3 className="text-lg font-semibold text-white">
            Dedicated Bedside Liaison
          </h3>
          <p className="text-xs text-white/85 leading-relaxed">
            A dedicated patient care executive assists you on-ground during hospital admissions, doctor visits, and discharge.
          </p>
        </div>

        {/* Card 5: Green Accent (#00d722) - Direct Billing / Zero Markup (Ink #080808 Text per DESIGN.md) */}
        <div className="group lg:col-span-4 bg-[#00d722] text-[#080808] rounded-[8px] p-8 space-y-4 shadow-layered hover:shadow-[0_24px_48px_-10px_rgba(0,215,34,0.4)] hover:-translate-y-2.5 hover:scale-[1.01] transition-all duration-300 ease-out cursor-default">
          <div className="h-11 w-11 rounded-[6px] bg-black/10 border border-black/20 flex items-center justify-center group-hover:scale-120 group-hover:rotate-12 group-hover:bg-black/15 transition-all duration-300 shadow-sm">
            <Award className="h-6 w-6 text-[#080808]" />
          </div>
          <h3 className="text-lg font-semibold text-[#080808]">
            Direct Hospital Billing
          </h3>
          <p className="text-xs text-[#080808]/85 leading-relaxed">
            Zero hidden fees or middleman markups. Patients settle all treatment invoices directly with the hospital.
          </p>
        </div>
      </div>
    </SectionWrapper>
  )
}
