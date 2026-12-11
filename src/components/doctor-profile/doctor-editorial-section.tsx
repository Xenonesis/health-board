import { Eye, Sparkles } from 'lucide-react'
import type { Doctor } from '@/lib/types'
import type { DoctorProfileExtra } from '@/lib/doctor-profiles-data'

interface DoctorEditorialSectionProps {
  doctor: Doctor
  profileExtra?: DoctorProfileExtra | null
}

export function DoctorEditorialSection({ doctor, profileExtra }: DoctorEditorialSectionProps) {
  const overviewParagraphs =
    profileExtra?.mediserveView && profileExtra.mediserveView.length > 0
      ? profileExtra.mediserveView
      : [
          doctor.about,
          `With over ${doctor.experience} years of clinical and surgical expertise, ${doctor.name} practices at ${doctor.hospital} in ${doctor.location}.`,
        ]

  const standouts = profileExtra?.whyStandsOut || []

  return (
    <div className="space-y-8">
      {/* MEDISERVE VIEW */}
      <section
        id="mediserve-view"
        className="p-6 sm:p-8 rounded-[12px] border border-border bg-card shadow-sm space-y-4"
      >
        <div className="flex items-center gap-2.5 border-b border-border pb-3.5">
          <div className="h-8 w-8 rounded-[8px] bg-[#0891b2]/10 border border-[#0891b2]/20 flex items-center justify-center shrink-0">
            <Eye className="h-4 w-4 text-[#0891b2]" aria-hidden="true" />
          </div>
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
              Editorial Profile
            </div>
            <h2 className="text-lg font-bold tracking-tight text-foreground">
              Mediserve View
            </h2>
          </div>
        </div>

        <div className="text-sm text-foreground/85 leading-relaxed space-y-3">
          {overviewParagraphs.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </section>

      {/* WHY THIS DOCTOR STANDS OUT */}
      {standouts.length > 0 && (
        <section
          id="why-stands-out"
          className="p-6 sm:p-8 rounded-[12px] border border-border bg-card shadow-sm space-y-5"
        >
          <div className="flex items-center gap-2.5 border-b border-border pb-3.5">
            <div className="h-8 w-8 rounded-[8px] bg-[#059669]/10 border border-[#059669]/20 flex items-center justify-center shrink-0">
              <Sparkles className="h-4 w-4 text-[#059669]" aria-hidden="true" />
            </div>
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                Key Differentiators
              </div>
              <h2 className="text-lg font-bold tracking-tight text-foreground">
                Why This Doctor Stands Out
              </h2>
            </div>
          </div>

          <div className="grid gap-4">
            {standouts.map((item, idx) => (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-[10px] border border-border bg-muted/35 hover:border-[#0891b2]/40 transition-colors duration-200 flex gap-4 items-start"
              >
                <div className="h-7 w-7 rounded-full bg-[#0891b2] text-white text-xs font-bold font-mono flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </div>
                <div className="space-y-1.5 min-w-0">
                  {item.title && (
                    <h3 className="text-xs sm:text-sm font-bold tracking-wide text-foreground uppercase">
                      {item.title}
                    </h3>
                  )}
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
