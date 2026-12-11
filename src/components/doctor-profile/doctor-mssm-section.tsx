import {
  ShieldCheck,
  Globe2,
  AlertCircle,
  Info,
  Award,
} from 'lucide-react'
import type { Doctor } from '@/lib/types'
import type { DoctorProfileExtra } from '@/lib/doctor-profiles-data'

interface DoctorMssmSectionProps {
  doctor: Doctor
  profileExtra?: DoctorProfileExtra | null
}

function getRatingTone(rating: string): string {
  const r = rating.toLowerCase()
  if (r.includes('exceptional') || r.includes('excellent') || r.includes('strong') || r.includes('positive')) {
    return 'bg-[#059669]/10 text-[#047857] dark:text-[#34d399] border-[#059669]/25'
  }
  if (r.includes('documented') || r.includes('high')) {
    return 'bg-[#0891b2]/10 text-[#0e7490] dark:text-[#22d3ee] border-[#0891b2]/25'
  }
  return 'bg-muted text-muted-foreground border-border'
}

export function DoctorMssmSection({ doctor, profileExtra }: DoctorMssmSectionProps) {
  const mssmScore = profileExtra?.mssmScore
  const mssmTier = profileExtra?.mssmTier
  const mssmBreakdown = profileExtra?.mssmBreakdown || []
  const scoreScale = profileExtra?.scoreScale || []
  const intlSuitability = profileExtra?.internationalSuitability || []
  const importantNote = profileExtra?.importantNote || []

  if (
    !mssmScore &&
    mssmBreakdown.length === 0 &&
    intlSuitability.length === 0 &&
    importantNote.length === 0
  ) {
    return null
  }

  return (
    <div className="space-y-8">
      {/* MEDISERVE DOCTOR SCORE - MSSM */}
      {(mssmScore !== null && mssmScore !== undefined) || mssmBreakdown.length > 0 ? (
        <section
          id="mssm-score"
          className="p-6 sm:p-8 rounded-[12px] border border-[#a5f3fc] dark:border-border bg-gradient-to-br from-[#ecfeff]/60 via-card to-card dark:from-[#083344]/20 dark:via-card dark:to-card shadow-sm space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-4">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-[10px] bg-[#0891b2] text-white flex items-center justify-center shrink-0">
                <Award className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                  Mediserve Specialist Selection Matrix
                </div>
                <h2 className="text-lg font-bold tracking-tight text-foreground">
                  Mediserve Doctor Score — MSSM
                </h2>
              </div>
            </div>

            {mssmScore !== null && mssmScore !== undefined && (
              <div className="flex items-center gap-3 bg-card border border-border rounded-[10px] px-4 py-2.5 shadow-sm shrink-0">
                <div className="text-2xl sm:text-3xl font-bold font-mono text-[#0891b2]">
                  {mssmScore}
                  <span className="text-sm font-normal text-muted-foreground"> / 100</span>
                </div>
                {mssmTier && (
                  <span className="px-2.5 py-1 rounded-[6px] bg-[#059669]/10 border border-[#059669]/25 text-xs font-bold text-[#047857] dark:text-[#34d399]">
                    {mssmTier}
                  </span>
                )}
              </div>
            )}
          </div>

          {profileExtra?.mssmDisclaimer && (
            <p className="text-xs text-muted-foreground leading-relaxed">
              {profileExtra.mssmDisclaimer}
            </p>
          )}

          {mssmBreakdown.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {mssmBreakdown.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-[10px] border border-border bg-card flex flex-col justify-between gap-2.5"
                >
                  <div className="text-xs font-medium text-muted-foreground leading-snug">
                    {item.dimension}
                  </div>
                  <div>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getRatingTone(
                        item.rating
                      )}`}
                    >
                      {item.rating}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* WHAT DOES THE MEDISERVE SCORE MEAN? */}
          {(profileExtra?.scoreMeaningIntro || scoreScale.length > 0) && (
            <div className="pt-4 border-t border-border space-y-3">
              <div className="flex items-center gap-2">
                <Info className="h-4 w-4 text-[#0891b2]" aria-hidden="true" />
                <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wide text-foreground">
                  What Does the Mediserve Score Mean?
                </h3>
              </div>
              {profileExtra?.scoreMeaningIntro && (
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {profileExtra.scoreMeaningIntro}
                </p>
              )}
              {scoreScale.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                  {scoreScale.map((sc, idx) => (
                    <div
                      key={idx}
                      className="px-3 py-2 rounded-[8px] border border-border bg-background/80 text-xs"
                    >
                      <div className="font-mono font-bold text-foreground">{sc.range}</div>
                      {sc.label && <div className="text-[11px] text-muted-foreground">{sc.label}</div>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      ) : null}

      {/* INTERNATIONAL PATIENT SUITABILITY */}
      {intlSuitability.length > 0 && (
        <section className="p-6 sm:p-8 rounded-[12px] border border-border bg-card shadow-sm space-y-3.5">
          <div className="flex items-center gap-2.5 border-b border-border pb-3">
            <div className="h-8 w-8 rounded-[8px] bg-[#0891b2]/10 border border-[#0891b2]/20 flex items-center justify-center shrink-0">
              <Globe2 className="h-4 w-4 text-[#0891b2]" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-bold tracking-tight text-foreground">
              International Patient Suitability
            </h2>
          </div>
          <div className="space-y-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {intlSuitability.map((txt, idx) => (
              <p key={idx}>{txt}</p>
            ))}
          </div>
          <div className="pt-2 flex flex-wrap gap-3 text-xs text-foreground/85">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-muted border border-border">
              <ShieldCheck className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
              Medical Records Coordination
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-muted border border-border">
              <ShieldCheck className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
              Appointment &amp; Visa Logistics
            </span>
          </div>
        </section>
      )}

      {/* IMPORTANT NOTE FOR PATIENTS */}
      {importantNote.length > 0 && (
        <section className="p-5 sm:p-6 rounded-[12px] border border-amber-500/30 bg-amber-500/5 space-y-2">
          <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider">
              Important Note for Patients
            </h2>
          </div>
          <div className="space-y-1.5 text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {importantNote.map((txt, idx) => (
              <p key={idx}>{txt}</p>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
