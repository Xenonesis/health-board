'use client'

import { FileUp, Stethoscope, PlaneTakeoff, HeartHandshake, ArrowRight, ShieldCheck, MessageSquare } from 'lucide-react'
import Link from 'next/link'
import { SectionWrapper } from '@/components/mediserve/section-wrapper'
import { cn } from '@/lib/utils'

const careSteps = [
  {
    step: '01',
    icon: FileUp,
    title: 'Secure Report Intake',
    description: 'Submit your scans and medical diagnosis through our encrypted intake portal. Zero patient fees.',
    turnaround: 'Immediate intake',
    accentColor: '#0284c7', // Sky Blue
    accentBar: 'bg-[#0284c7]',
    iconBox: 'bg-sky-50 dark:bg-sky-950/60 border-sky-200 dark:border-sky-800/60 text-sky-600 dark:text-sky-400 group-hover:bg-sky-600 group-hover:text-white group-hover:border-sky-600 group-hover:shadow-[0_0_18px_rgba(2,132,199,0.4)]',
    badge: 'bg-sky-50 dark:bg-sky-950/50 border-sky-200 dark:border-sky-800/50 text-sky-700 dark:text-sky-300 group-hover:bg-sky-600 group-hover:text-white group-hover:border-sky-600',
    hoverBorder: 'hover:border-sky-500/40',
    hoverText: 'group-hover:text-sky-600 dark:group-hover:text-sky-400',
  },
  {
    step: '02',
    icon: Stethoscope,
    title: 'Doctor Panel Review',
    description: 'Specialists at 2–3 accredited Indian hospitals evaluate your case and provide itemized cost quotes.',
    turnaround: '< 24 hours SLA',
    accentColor: '#059669', // Emerald Green
    accentBar: 'bg-[#059669]',
    iconBox: 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800/60 text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600 group-hover:shadow-[0_0_18px_rgba(5,150,105,0.4)]',
    badge: 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800/50 text-emerald-700 dark:text-emerald-300 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600',
    hoverBorder: 'hover:border-emerald-500/40',
    hoverText: 'group-hover:text-emerald-600 dark:group-hover:text-emerald-400',
  },
  {
    step: '03',
    icon: PlaneTakeoff,
    title: 'Medical Visa & Logistics',
    description: 'Receive official medical visa invitation letters, free airport pickup, and dedicated hotel liaison.',
    turnaround: 'Full coordination',
    accentColor: '#d97706', // Amber / Orange
    accentBar: 'bg-[#d97706]',
    iconBox: 'bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800/60 text-amber-600 dark:text-amber-400 group-hover:bg-amber-600 group-hover:text-white group-hover:border-amber-600 group-hover:shadow-[0_0_18px_rgba(217,119,6,0.4)]',
    badge: 'bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800/50 text-amber-700 dark:text-amber-300 group-hover:bg-amber-600 group-hover:text-white group-hover:border-amber-600',
    hoverBorder: 'hover:border-amber-500/40',
    hoverText: 'group-hover:text-amber-600 dark:group-hover:text-amber-400',
  },
  {
    step: '04',
    icon: HeartHandshake,
    title: 'Bedside Care & Recovery',
    description: 'Personal patient coordinator by your side in India, followed by remote teleconsultations at home.',
    turnaround: 'End-to-end care',
    accentColor: '#e11d48', // Rose Red
    accentBar: 'bg-[#e11d48]',
    iconBox: 'bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800/60 text-rose-600 dark:text-rose-400 group-hover:bg-rose-600 group-hover:text-white group-hover:border-rose-600 group-hover:shadow-[0_0_18px_rgba(225,29,72,0.4)]',
    badge: 'bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800/50 text-rose-700 dark:text-rose-300 group-hover:bg-rose-600 group-hover:text-white group-hover:border-rose-600',
    hoverBorder: 'hover:border-rose-500/40',
    hoverText: 'group-hover:text-rose-600 dark:group-hover:text-rose-400',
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
            className={cn(
              "group relative bg-card rounded-[8px] p-8 border border-border transition-all duration-300 ease-out flex flex-col justify-between overflow-hidden",
              item.hoverBorder,
              "hover:shadow-[0_16px_36px_-8px_rgba(0,0,0,0.14)] dark:hover:shadow-[0_16px_36px_-8px_rgba(0,0,0,0.6)] hover:-translate-y-2.5"
            )}
          >
            {/* Top hairline accent sweep on hover (3px matching step accent color) */}
            <div className={cn("absolute top-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left", item.accentBar)} />

            <div>
              <div className="flex items-center justify-between mb-6">
                <span className={cn("font-mono text-xs font-semibold px-2.5 py-1 rounded-[4px] border transition-all duration-200 shadow-2xs", item.badge)}>
                  STEP {item.step}
                </span>
                <span className="text-[11px] font-mono font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                  {item.turnaround}
                </span>
              </div>

              {/* Colorful Step Icon Container */}
              <div className={cn("h-12 w-12 rounded-[6px] border flex items-center justify-center mb-5 transition-all duration-300 shadow-2xs group-hover:scale-115", item.iconBox)}>
                <item.icon className="h-6 w-6 transition-transform duration-300 group-hover:rotate-6" />
              </div>

              <h3 className={cn("font-semibold text-foreground mb-2 text-base transition-colors", item.hoverText)}>
                {item.title}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className={cn("mt-6 pt-4 border-t border-border flex items-center gap-1.5 text-xs text-foreground font-medium transition-colors", item.hoverText)}>
              <span>Direct Hospital Invoices</span>
              <ArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-current group-hover:translate-x-1.5 transition-all duration-200" />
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
