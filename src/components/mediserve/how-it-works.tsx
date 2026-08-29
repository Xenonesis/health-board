'use client'

import { FileUp, Stethoscope, PlaneTakeoff, HeartHandshake, ArrowRight, ShieldCheck, MessageSquare } from 'lucide-react'
import Link from 'next/link'
import { SectionWrapper } from '@/components/mediserve/section-wrapper'

const careSteps = [
  {
    step: '01',
    icon: FileUp,
    title: 'Secure Report Intake',
    description: 'Submit your scans and medical diagnosis through our encrypted intake portal. Zero patient fees.',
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
      variant="white"
    >
      {/* Step Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {careSteps.map((item) => (
          <div
            key={item.step}
            className="group relative bg-card rounded-[8px] p-8 border border-border hover:border-foreground/30 hover:shadow-layered hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden"
          >
            {/* Subtle top hairline accent sweep on hover */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-foreground scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs font-medium px-2.5 py-1 rounded-[2px] bg-muted border border-border text-foreground group-hover:border-foreground/20 transition-colors">
                  STEP {item.step}
                </span>
                <span className="text-[11px] font-mono font-medium text-muted-foreground">
                  {item.turnaround}
                </span>
              </div>

              <div className="h-10 w-10 rounded-[4px] bg-background border border-border text-foreground flex items-center justify-center mb-5 group-hover:scale-110 group-hover:border-foreground/40 transition-all shadow-2xs">
                <item.icon className="h-5 w-5 transition-transform group-hover:rotate-3" />
              </div>

              <h3 className="font-semibold text-foreground mb-2 text-base group-hover:text-primary transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-border flex items-center gap-1.5 text-xs text-foreground font-medium group-hover:text-primary transition-colors">
              <span>Direct Hospital Invoices</span>
              <ArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>

      {/* Reassurance Dispatch Banner */}
      <div className="mt-12 bg-card rounded-[8px] p-8 lg:p-10 border border-border flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center lg:text-left max-w-xl">
          <div className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-foreground" />
            <span className="eyebrow-uppercase-sm text-muted-foreground">Guaranteed Patient Data Privacy</span>
          </div>
          <h3 className="font-display-sm text-foreground">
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
            className="w-full sm:w-auto h-11 px-5 rounded-[4px] bg-background hover:bg-accent text-foreground border border-border font-medium text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <MessageSquare className="h-4 w-4 text-foreground" />
            <span>WhatsApp Coordinator</span>
          </a>

          <Link
            href="/medical-inquiry"
            className="w-full sm:w-auto h-11 px-6 rounded-[4px] bg-primary hover:bg-[#222222] text-primary-foreground font-medium text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <span>Start Free Case Review</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </SectionWrapper>
  )
}
