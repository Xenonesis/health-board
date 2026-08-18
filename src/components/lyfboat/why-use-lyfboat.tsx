'use client'

import { ShieldCheck, Clock, Compass, HeartHandshake, CheckCircle2, MessageSquare, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { SectionWrapper } from '@/components/lyfboat/section-wrapper'

export function WhyUseLyfboat() {
  return (
    <SectionWrapper
      id="about"
      align="left"
      badge="CLINICAL STANDARDS & PATIENT GUARANTEE"
      badgeIcon={<ShieldCheck className="h-3.5 w-3.5" />}
      title="Why International Patients Trust MediserveIndia"
      description="We bridge international patients directly with accredited Indian tertiary hospitals — eliminating confusing paperwork, inflated prices, and administrative barriers."
      variant="paper"
    >
      {/* Asymmetric Clinical Bento Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Large Feature 1 (7 cols): JCI & NABH Accreditation Standards */}
        <div className="lg:col-span-7 bg-card rounded-3xl p-8 border border-border shadow-warm-card flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-mono text-xs font-bold border border-emerald-200 dark:border-emerald-800/40">
              <ShieldCheck className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
              <span>Strict Accreditation Standard</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-foreground font-display">
              Exclusive Network of JCI &amp; NABH Accredited Hospitals
            </h3>

            <p className="text-sm text-muted-foreground leading-relaxed max-w-xl">
              We do not list unverified clinics. Every partner hospital in New Delhi, Mumbai, Chennai, and Bengaluru meets stringent international clinical safety, infection control, and surgical outcome standards.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-border">
            <div className="flex items-center gap-2 text-xs font-medium text-foreground">
              <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
              <span>NABH Tertiary Hospital Verification</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-foreground">
              <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
              <span>Direct Surgeon Panel Evaluation</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-foreground">
              <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
              <span>Transparent Itemized Billing</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-foreground">
              <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
              <span>Multilingual On-Ground Coordinators</span>
            </div>
          </div>
        </div>

        {/* Medium Feature 2 (5 cols): 24-Hour Review Turnaround */}
        <div className="lg:col-span-5 bg-card rounded-3xl p-8 border border-border shadow-warm-card flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="h-12 w-12 rounded-2xl bg-accent text-primary flex items-center justify-center shadow-subtle">
              <Clock className="h-6 w-6" />
            </div>

            <h3 className="text-xl font-bold text-foreground font-display">
              Guaranteed &lt; 24h Doctor Panel Review
            </h3>

            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              When facing critical diagnoses, delays are unacceptable. Senior specialist panels review your scans and deliver formal treatment plans with price estimates in hours.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-secondary border border-border">
            <div className="text-xs font-mono font-bold text-primary mb-1">FREE FOR PATIENTS</div>
            <div className="text-xs text-muted-foreground">
              Zero charges for report triage, hospital quotes, or doctor second opinions.
            </div>
          </div>
        </div>

        {/* Feature 3 (6 cols): Travel & Visa Assistance */}
        <div className="lg:col-span-6 bg-card rounded-3xl p-7 border border-border shadow-warm-card space-y-4">
          <div className="h-11 w-11 rounded-xl bg-secondary text-primary flex items-center justify-center">
            <Compass className="h-5 w-5" />
          </div>
          <h3 className="text-lg font-bold text-foreground font-display">
            Medical Visa &amp; Logistics Protocol
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            We issue official hospital visa invitation letters for patients and attendants, arrange complimentary airport pickups in private ambulances or cars, and manage local accommodation.
          </p>
        </div>

        {/* Feature 4 (6 cols): Direct WhatsApp Concierge */}
        <div className="lg:col-span-6 bg-card rounded-3xl p-7 border border-border shadow-warm-card space-y-4">
          <div className="h-11 w-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center">
            <MessageSquare className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
          </div>
          <h3 className="text-lg font-bold text-foreground font-display">
            Dedicated 24/7 Human Case Manager
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            No automated bots. You are paired with a dedicated medical coordinator who stays with you via WhatsApp from your first inquiry through post-discharge recovery.
          </p>
        </div>
      </div>
    </SectionWrapper>
  )
}
