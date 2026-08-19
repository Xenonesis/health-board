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
        <div className="lg:col-span-7 bg-[#7a3dff] text-white rounded-[8px] p-8 flex flex-col justify-between space-y-6 shadow-layered">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] bg-white/20 text-white font-mono text-xs font-medium">
              <ShieldCheck className="h-4 w-4 text-white" />
              <span>Strict Accreditation Benchmark</span>
            </div>

            <h3 className="font-display-md text-white">
              Exclusive Network of JCI &amp; NABH Accredited Hospitals
            </h3>

            <p className="text-sm text-white/90 leading-relaxed max-w-xl">
              We do not list unverified clinics. Every partner hospital in New Delhi, Mumbai, Chennai, and Bengaluru meets stringent international clinical safety, infection control, and surgical outcome standards.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6 border-t border-white/20">
            <div className="flex items-center gap-2 text-xs font-medium text-white">
              <CheckCircle2 className="h-4 w-4 text-white shrink-0" />
              <span>NABH Tertiary Verification</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-white">
              <CheckCircle2 className="h-4 w-4 text-white shrink-0" />
              <span>Direct Surgeon Panel Evaluation</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-white">
              <CheckCircle2 className="h-4 w-4 text-white shrink-0" />
              <span>Transparent Itemized Billing</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-white">
              <CheckCircle2 className="h-4 w-4 text-white shrink-0" />
              <span>Multilingual On-Ground Staff</span>
            </div>
          </div>
        </div>

        {/* Card 2: Blue Accent (#3b89ff) - 24-Hour Review Turnaround */}
        <div className="lg:col-span-5 bg-[#3b89ff] text-white rounded-[8px] p-8 flex flex-col justify-between space-y-6 shadow-layered">
          <div className="space-y-4">
            <div className="h-10 w-10 rounded-[4px] bg-white/20 text-white flex items-center justify-center">
              <Clock className="h-5 w-5" />
            </div>

            <h3 className="font-display-md text-white">
              Guaranteed &lt; 24h Doctor Panel Review
            </h3>

            <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
              When facing critical diagnoses, delays are unacceptable. Senior specialist panels review your scans and deliver formal treatment plans with itemized price estimates within hours.
            </p>
          </div>

          <div className="p-4 rounded-[4px] bg-white/10 border border-white/20">
            <div className="text-xs font-mono font-medium text-white mb-1">FREE PATIENT ADVISORY</div>
            <div className="text-xs text-white/80">
              Zero charges for report triage, hospital quotes, or verified surgeon opinions.
            </div>
          </div>
        </div>

        {/* Card 3: Orange Accent (#ff6b00) - Logistics & Visa */}
        <div className="lg:col-span-4 bg-[#ff6b00] text-white rounded-[8px] p-8 space-y-4 shadow-layered">
          <div className="h-10 w-10 rounded-[4px] bg-white/20 text-white flex items-center justify-center">
            <Compass className="h-5 w-5" />
          </div>
          <h3 className="font-display-sm text-white">
            Medical Visa &amp; Logistics Protocol
          </h3>
          <p className="text-xs text-white/90 leading-relaxed">
            We issue official hospital visa invitation letters, arrange complimentary airport pickups, and manage local accommodation for patients and attendants.
          </p>
        </div>

        {/* Card 4: Pink Accent (#ed52cb) - 24/7 Human Case Manager */}
        <div className="lg:col-span-4 bg-[#ed52cb] text-white rounded-[8px] p-8 space-y-4 shadow-layered">
          <div className="h-10 w-10 rounded-[4px] bg-white/20 text-white flex items-center justify-center">
            <MessageSquare className="h-5 w-5" />
          </div>
          <h3 className="font-display-sm text-white">
            Dedicated 24/7 Case Manager
          </h3>
          <p className="text-xs text-white/90 leading-relaxed">
            No automated bots. You are paired with a dedicated medical coordinator who stays with you via WhatsApp from your first inquiry through post-discharge recovery.
          </p>
        </div>

        {/* Card 5: Green Accent (#00d722) - Direct Billing / Zero Markup (Ink #080808 Text per DESIGN.md) */}
        <div className="lg:col-span-4 bg-[#00d722] text-[#080808] rounded-[8px] p-8 space-y-4 shadow-layered">
          <div className="h-10 w-10 rounded-[4px] bg-black/10 text-[#080808] flex items-center justify-center">
            <Award className="h-5 w-5" />
          </div>
          <h3 className="font-display-sm text-[#080808]">
            Zero Agent Markup Guarantee
          </h3>
          <p className="text-xs text-[#222222] leading-relaxed">
            You pay directly at the hospital cash desk or billing portal with zero agency commissions, hidden fees, or marked-up surgery charges.
          </p>
        </div>
      </div>
    </SectionWrapper>
  )
}
