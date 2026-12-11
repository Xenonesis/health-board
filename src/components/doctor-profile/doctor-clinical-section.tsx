import {
  Stethoscope,
  CheckCircle2,
  Briefcase,
  GraduationCap,
  Trophy,
  BookOpen,
  UserCheck,
} from 'lucide-react'
import type { Doctor } from '@/lib/types'
import type { DoctorProfileExtra } from '@/lib/doctor-profiles-data'
import { getSpecialityProcedures } from './doctor-procedures-section'

interface DoctorClinicalSectionProps {
  doctor: Doctor
  profileExtra?: DoctorProfileExtra | null
}

export function DoctorClinicalSection({ doctor, profileExtra }: DoctorClinicalSectionProps) {
  const areasOfInterest =
    profileExtra?.areasOfSpecialInterest && profileExtra.areasOfSpecialInterest.length > 0
      ? profileExtra.areasOfSpecialInterest
      : getSpecialityProcedures(doctor.speciality)

  const clinicalExperience = profileExtra?.clinicalExperience || []
  const awards = profileExtra?.awardsAndAchievements || []
  const qualifications =
    profileExtra?.qualificationsAndTraining && profileExtra.qualificationsAndTraining.length > 0
      ? profileExtra.qualificationsAndTraining
      : doctor.qualifications
          .split(',')
          .map((q) => q.trim())
          .filter(Boolean)
  const research = profileExtra?.researchAcademicsInnovation || []
  const bestSuitedFor = profileExtra?.bestSuitedFor || []

  return (
    <div className="space-y-8">
      {/* AREAS OF SPECIAL INTEREST & BEST SUITED FOR */}
      <section
        id="clinical-expertise"
        className="p-6 sm:p-8 rounded-[12px] border border-border bg-card shadow-sm space-y-6"
      >
        <div className="flex items-center gap-2.5 border-b border-border pb-3.5">
          <div className="h-8 w-8 rounded-[8px] bg-[#0891b2]/10 border border-[#0891b2]/20 flex items-center justify-center shrink-0">
            <Stethoscope className="h-4 w-4 text-[#0891b2]" aria-hidden="true" />
          </div>
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
              Clinical Scope
            </div>
            <h2 className="text-lg font-bold tracking-tight text-foreground">
              Areas of Special Interest
            </h2>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          {areasOfInterest.map((item, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-[8px] border border-border bg-muted/30 flex items-start gap-2.5"
            >
              <CheckCircle2 className="h-4 w-4 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-medium text-foreground">{item}</span>
            </div>
          ))}
        </div>

        {bestSuitedFor.length > 0 && (
          <div className="pt-5 border-t border-border space-y-3">
            <div className="flex items-center gap-2">
              <UserCheck className="h-4 w-4 text-[#0891b2]" aria-hidden="true" />
              <h3 className="text-sm font-bold uppercase tracking-wide text-foreground">
                Best Suited For
              </h3>
            </div>
            {profileExtra?.bestSuitedForIntro && (
              <p className="text-xs sm:text-sm text-muted-foreground">
                {profileExtra.bestSuitedForIntro}
              </p>
            )}
            <ul className="grid sm:grid-cols-2 gap-2.5">
              {bestSuitedFor.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs sm:text-sm text-foreground/90 bg-[#ecfeff]/60 dark:bg-[#083344]/20 border border-[#a5f3fc]/70 dark:border-border rounded-[8px] px-3.5 py-2.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0891b2] shrink-0 mt-2" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* KEY CLINICAL & PROFESSIONAL EXPERIENCE + QUALIFICATIONS */}
      <section
        id="credentials-experience"
        className="p-6 sm:p-8 rounded-[12px] border border-border bg-card shadow-sm space-y-6"
      >
        {clinicalExperience.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 border-b border-border pb-3.5">
              <div className="h-8 w-8 rounded-[8px] bg-[#0891b2]/10 border border-[#0891b2]/20 flex items-center justify-center shrink-0">
                <Briefcase className="h-4 w-4 text-[#0891b2]" aria-hidden="true" />
              </div>
              <h2 className="text-lg font-bold tracking-tight text-foreground">
                Key Clinical &amp; Professional Experience
              </h2>
            </div>

            <ul className="space-y-2.5">
              {clinicalExperience.map((exp, idx) => (
                <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-foreground/90">
                  <span className="h-5 w-5 rounded-full bg-[#0891b2]/15 text-[#0891b2] text-[11px] font-bold font-mono flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{exp}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {qualifications.length > 0 && (
          <div className={clinicalExperience.length > 0 ? 'pt-5 border-t border-border space-y-4' : 'space-y-4'}>
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-[8px] bg-[#0891b2]/10 border border-[#0891b2]/20 flex items-center justify-center shrink-0">
                <GraduationCap className="h-4 w-4 text-[#0891b2]" aria-hidden="true" />
              </div>
              <h2 className="text-lg font-bold tracking-tight text-foreground">
                Qualifications &amp; International Training
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-2.5">
              {qualifications.map((qual, idx) => (
                <div
                  key={idx}
                  className="px-3.5 py-2.5 rounded-[8px] border border-border bg-muted/35 text-xs sm:text-sm font-medium text-foreground flex items-start gap-2"
                >
                  <GraduationCap className="h-4 w-4 text-[#0891b2] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{qual}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* AWARDS & RESEARCH */}
      {(awards.length > 0 || research.length > 0) && (
        <div className="grid md:grid-cols-2 gap-6">
          {awards.length > 0 && (
            <section className="p-6 rounded-[12px] border border-border bg-card shadow-sm space-y-3.5">
              <div className="flex items-center gap-2 border-b border-border pb-3">
                <Trophy className="h-4 w-4 text-amber-500" aria-hidden="true" />
                <h2 className="text-base font-bold text-foreground">
                  Awards &amp; Achievements
                </h2>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {awards.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-2" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {research.length > 0 && (
            <section className="p-6 rounded-[12px] border border-border bg-card shadow-sm space-y-3.5">
              <div className="flex items-center gap-2 border-b border-border pb-3">
                <BookOpen className="h-4 w-4 text-[#0891b2]" aria-hidden="true" />
                <h2 className="text-base font-bold text-foreground">
                  Research, Academics &amp; Innovation
                </h2>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {research.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0891b2] shrink-0 mt-2" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}
    </div>
  )
}
