import { Building2, CheckCircle2, Compass } from 'lucide-react'
import type { Hospital } from '@/lib/types'
import type { HospitalProfileExtra } from '@/lib/hospital-profiles-data'

interface HospitalOverviewSectionProps {
  hospital: Hospital
  profileExtra: HospitalProfileExtra | null
}

export function HospitalOverviewSection({
  hospital,
  profileExtra,
}: HospitalOverviewSectionProps) {
  const overviewParagraphs =
    profileExtra?.overview && profileExtra.overview.length > 0
      ? profileExtra.overview
      : [hospital.description]

  const highlightPairs = profileExtra?.highlightPairs ?? []
  const highlights = profileExtra?.highlights ?? []
  const whyConsider = profileExtra?.whyConsider ?? []
  const rightForYou = profileExtra?.rightForYou ?? ''

  return (
    <section className="p-6 sm:p-8 rounded-[8px] border border-border bg-card space-y-6">
      <div className="flex items-center gap-2 border-b border-border pb-3">
        <Building2 className="h-4 w-4 text-primary" />
        <h2 className="text-lg font-bold tracking-tight text-foreground">
          Hospital Overview &amp; Highlights
        </h2>
      </div>

      {/* Narrative Overview */}
      <div className="text-xs sm:text-sm text-muted-foreground leading-relaxed space-y-3">
        {overviewParagraphs.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </div>

      {/* At-a-Glance Structured Pairs */}
      {highlightPairs.length > 0 && (
        <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-border">
          {highlightPairs.map((pair, idx) => (
            <div key={idx} className="p-3.5 rounded-[6px] bg-muted/40 border border-border/80 space-y-1">
              <div className="text-[11px] font-mono text-muted-foreground uppercase tracking-wider">
                {pair.label}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-foreground leading-snug">
                {pair.value}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Bullet Highlights */}
      {highlights.length > 0 && (
        <div className="pt-4 border-t border-border space-y-3">
          <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
            At a Glance
          </div>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2 p-3 rounded-[6px] bg-muted/40 border border-border/70 text-xs text-foreground"
              >
                <CheckCircle2 className="h-4 w-4 text-[#0891b2] shrink-0 mt-0.5" />
                <span className="leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Why Consider */}
      {whyConsider.length > 0 && (
        <div className="pt-4 border-t border-border space-y-3">
          <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
            Why Consider {hospital.name}
          </div>
          <ul className="space-y-2">
            {whyConsider.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-muted-foreground">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Is This Hospital Right For You */}
      {rightForYou && (
        <div className="p-4 rounded-[8px] bg-[#0891b2]/5 border border-[#0891b2]/25 space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-bold text-[#0891b2] dark:text-[#22d3ee]">
            <Compass className="h-4 w-4" />
            <span>Who Is This Hospital Best Suited For?</span>
          </div>
          <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
            {rightForYou}
          </p>
        </div>
      )}
    </section>
  )
}
