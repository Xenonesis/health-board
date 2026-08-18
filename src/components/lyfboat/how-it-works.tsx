'use client'

import { FileUp, Stethoscope, PlaneTakeoff, HeartHandshake, ArrowRight, ShieldCheck, MessageSquare } from 'lucide-react'
import Link from 'next/link'
import { SectionWrapper } from '@/components/lyfboat/section-wrapper'

const careSteps = [
  {
    step: '01',
    icon: FileUp,
    title: 'Secure Report Intake',
    description: 'Submit your scans and diagnosis through our encrypted intake portal. Zero patient fees.',
    turnaround: 'Immediate intake',
  },
  {
    step: '02',
    icon: Stethoscope,
    title: 'Doctor Panel Review',
    description: 'Specialists at 2–3 accredited Indian hospitals evaluate your case and provide itemized cost quotes.',
    turnaround: '< 24 hours SLA',
  },
  {
    step: '03',
    icon: PlaneTakeoff,
    title: 'Medical Visa & Logistics',
    description: 'Receive official medical visa invitation letters, free airport pickup, and dedicated hotel liaison.',
    turnaround: 'Full coordination',
  },
  {
    step: '04',
    icon: HeartHandshake,
    title: 'Bedside Care & Recovery',
    description: 'Personal patient coordinator by your side in India, followed by remote teleconsultations at home.',
    turnaround: 'End-to-end care',
  },
]

export function HowItWorks() {
  return (
    <SectionWrapper
      id="how-it-works"
      badge="THE CARE CONCIERGE PROTOCOL"
      badgeIcon={<ShieldCheck className="h-3.5 w-3.5" />}
      title="How MediserveIndia Coordinates Your Care"
      description="We eliminate the bureaucratic stress and language barriers so you and your family can focus entirely on healing."
      variant="slate"
    >
      <div className="relative">
        {/* Step Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {careSteps.map((item) => (
            <div
              key={item.step}
              className="bg-card rounded-2xl p-6 border border-border shadow-warm-card hover:shadow-warm-hover transition-[box-shadow,border-color] duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-full bg-secondary text-primary border border-border">
                    STEP {item.step}
                  </span>
                  <span className="text-[11px] font-mono font-medium text-emerald-700 dark:text-emerald-400">
                    {item.turnaround}
                  </span>
                </div>

                <div className="h-12 w-12 rounded-xl bg-accent text-primary flex items-center justify-center mb-4 shadow-subtle">
                  <item.icon className="h-6 w-6" />
                </div>

                <h3 className="font-bold text-foreground mb-2 text-base font-display">
                  {item.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-border flex items-center gap-1.5 text-[11px] text-primary font-semibold">
                <span>Direct Hospital Invoices</span>
                <ArrowRight className="h-3 w-3" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reassurance Dispatch Banner */}
      <div className="mt-12 bg-card rounded-3xl p-8 lg:p-10 border border-border shadow-warm-card flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center lg:text-left max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-mono text-[11px] font-bold uppercase tracking-wider border border-emerald-200 dark:border-emerald-800/40">
            <ShieldCheck className="h-3 w-3" />
            <span>Guaranteed Patient Data Privacy</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-foreground font-display">
            Have a complicated diagnosis or urgent inquiry?
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Our medical director desk is available 24/7. Upload documents or speak directly with an international patient coordinator.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto shrink-0">
          <a
            href="https://wa.me/919810147453?text=Hello%20MediserveIndia%2C%20I%20have%20an%20urgent%20case%20to%20review."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto h-11 px-5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-semibold text-xs flex items-center justify-center gap-2 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 transition-colors"
          >
            <MessageSquare className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
            <span>WhatsApp Coordinator</span>
          </a>

          <Link
            href="/medical-inquiry"
            className="w-full sm:w-auto h-11 px-7 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs shadow-coral flex items-center justify-center gap-2 transition-colors active:translate-y-[1px]"
          >
            <span>Start Free Case Review</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </SectionWrapper>
  )
}
