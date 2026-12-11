import Link from 'next/link'
import { Sparkles, CheckCircle2, ArrowUpRight } from 'lucide-react'
import type { Hospital } from '@/lib/types'
import type { HospitalProfileExtra } from '@/lib/hospital-profiles-data'

interface HospitalSpecialtiesSectionProps {
  hospital: Hospital
  profileExtra: HospitalProfileExtra | null
}

export function HospitalSpecialtiesSection({
  hospital,
  profileExtra,
}: HospitalSpecialtiesSectionProps) {
  const groups = profileExtra?.specialtyGroups ?? []
  const clinicalExperience = profileExtra?.clinicalExperience ?? []

  return (
    <section className="p-6 sm:p-8 rounded-[8px] border border-border bg-card space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-2 border-b border-border pb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <h2 className="text-lg font-bold tracking-tight text-foreground">
            Centres of Excellence &amp; Key Treatments
          </h2>
        </div>
        <span className="text-xs font-mono text-muted-foreground">
          {hospital.specialities.length} Core Departments
        </span>
      </div>

      {/* Primary DB Speciality Pills */}
      <div className="flex flex-wrap gap-2">
        {hospital.specialities.map((spec) => (
          <Link
            key={spec}
            href={`/medical-inquiry?hospital=${encodeURIComponent(hospital.name)}&speciality=${encodeURIComponent(spec)}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] bg-primary/10 hover:bg-primary/20 border border-primary/25 text-xs font-semibold text-primary transition-colors"
          >
            <span>{spec}</span>
            <ArrowUpRight className="h-3 w-3 opacity-75" />
          </Link>
        ))}
      </div>

      {/* Detailed Specialty Groups from Mediserve Hospital Profile */}
      {groups.length > 0 && (
        <div className="grid sm:grid-cols-2 gap-4 pt-2">
          {groups.map((grp, idx) => (
            <div
              key={idx}
              className="p-4 rounded-[8px] bg-muted/35 border border-border/80 space-y-2.5"
            >
              {grp.category && (
                <h3 className="text-xs font-bold uppercase tracking-wider text-foreground border-b border-border/70 pb-1.5">
                  {grp.category}
                </h3>
              )}
              <div className="flex flex-wrap gap-1.5">
                {grp.items.map((item, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-[4px] bg-background border border-border text-muted-foreground"
                  >
                    <CheckCircle2 className="h-3 w-3 text-[#0891b2] shrink-0" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Clinical Experience & Expertise */}
      {clinicalExperience.length > 0 && (
        <div className="pt-4 border-t border-border space-y-2.5">
          <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
            Clinical Experience &amp; Programs
          </div>
          <ul className="grid sm:grid-cols-2 gap-2">
            {clinicalExperience.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-xs text-muted-foreground leading-relaxed"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
