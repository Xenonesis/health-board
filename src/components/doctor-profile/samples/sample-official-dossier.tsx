import Link from 'next/link'
import {
  CheckCircle2,
  Building2,
  MapPin,
  Star,
  AlertCircle,
  ArrowRight,
  FileText,
} from 'lucide-react'
import type { Doctor } from '@/lib/types'
import type { DoctorProfileExtra } from '@/lib/doctor-profiles-data'
import { DoctorReviewForm } from '@/app/doctors/[id]/doctor-review-form'

interface SampleProps {
  doctor: Doctor
  profileExtra: DoctorProfileExtra | null
  hospitalId?: string
}

/**
 * Sample 3: Official Mediserve Dossier
 * Single-column centered clinical document modeled directly on the DOCX report structure.
 */
export function SampleOfficialDossier({ doctor, profileExtra, hospitalId }: SampleProps) {
  return (
    <div className="bg-[#f1f5f9] dark:bg-background py-10 pb-16 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl space-y-8">
        {/* PAPER DOSSIER CONTAINER */}
        <article className="bg-card border border-border rounded-[16px] shadow-layered overflow-hidden">
          {/* Institutional Letterhead Strip */}
          <div className="bg-[#0891b2] text-white px-6 sm:px-10 py-3 flex flex-wrap items-center justify-between gap-2 text-xs font-mono tracking-wider">
            <span>MEDISERVE INDIA  |  DOCTORS WE RECOMMEND</span>
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              {profileExtra?.recommendedBadge || 'MEDISERVE RECOMMENDED'}
            </span>
          </div>

          <div className="p-6 sm:p-10 space-y-8">
            {/* 1. HEADER */}
            <header className="space-y-6 border-b border-border pb-8">
              <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
                <img
                  src={doctor.image}
                  alt={profileExtra?.title || doctor.name}
                  className="w-28 h-28 sm:w-32 sm:h-32 rounded-[12px] object-cover border border-border shrink-0"
                />
                <div className="space-y-2 flex-1">
                  <h1 className="text-2xl sm:text-4xl font-bold text-foreground tracking-tight">
                    {profileExtra?.title || doctor.name}
                  </h1>
                  <p className="text-xs sm:text-sm font-medium text-[#0891b2]">
                    {profileExtra?.focusLine || doctor.speciality}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-muted-foreground pt-1">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
                      <Building2 className="h-4 w-4 text-[#0891b2]" aria-hidden="true" />
                      {hospitalId ? (
                        <Link href={`/hospitals/${hospitalId}`} className="hover:underline">
                          {profileExtra?.hospitalLine || doctor.hospital}
                        </Link>
                      ) : (
                        profileExtra?.hospitalLine || doctor.hospital
                      )}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                      {doctor.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* DOCX KPI Table */}
              {profileExtra?.heroMetrics && profileExtra.heroMetrics.length > 0 && (
                <div className="grid sm:grid-cols-3 border border-border rounded-[10px] overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-border">
                  {profileExtra.heroMetrics.map((m, i) => (
                    <div key={i} className="p-4 bg-[#ecfeff]/40 dark:bg-muted/20">
                      <div className="text-base font-bold text-foreground">{m.value}</div>
                      <div className="text-xs font-medium text-[#0891b2] mt-0.5">{m.label}</div>
                      {m.sublabel && <div className="text-[11px] text-muted-foreground mt-0.5">{m.sublabel}</div>}
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                <a
                  href="#request-review"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[8px] bg-[#0891b2] hover:bg-[#0e7490] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Request Doctor Review
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <Link
                  href={`/medical-inquiry?speciality=${encodeURIComponent(doctor.speciality)}&doctor=${encodeURIComponent(doctor.name)}&hospital=${encodeURIComponent(doctor.hospital)}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[8px] border border-border bg-secondary hover:bg-accent text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                >
                  Guided Inquiry Form
                </Link>
              </div>
            </header>

            {/* 2. MEDISERVE VIEW */}
            <section className="space-y-2.5 border-l-4 border-[#0891b2] pl-4">
              <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-[#0891b2]">
                01. Mediserve View
              </h2>
              {(profileExtra?.mediserveView || [doctor.about]).map((p, i) => (
                <p key={i} className="text-sm sm:text-base text-foreground/90 leading-relaxed">{p}</p>
              ))}
            </section>

            {/* 3. WHY THIS DOCTOR STANDS OUT */}
            {profileExtra?.whyStandsOut && profileExtra.whyStandsOut.length > 0 && (
              <section className="space-y-3 border-l-4 border-[#059669] pl-4">
                <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-[#059669]">
                  02. Why This Doctor Stands Out
                </h2>
                <div className="space-y-3">
                  {profileExtra.whyStandsOut.map((w, i) => (
                    <div key={i} className="space-y-1">
                      {w.title && <h3 className="text-xs sm:text-sm font-bold uppercase text-foreground">{w.title}</h3>}
                      <p className="text-sm text-muted-foreground leading-relaxed">{w.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 4. AREAS OF SPECIAL INTEREST */}
            {profileExtra?.areasOfSpecialInterest && profileExtra.areasOfSpecialInterest.length > 0 && (
              <section className="space-y-2.5">
                <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-[#0891b2] border-b border-border pb-1.5">
                  03. Areas of Special Interest
                </h2>
                <ul className="grid sm:grid-cols-2 gap-2 text-sm text-foreground/90 pt-1">
                  {profileExtra.areasOfSpecialInterest.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#0891b2] font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* 5. KEY CLINICAL & PROFESSIONAL EXPERIENCE */}
            {profileExtra?.clinicalExperience && profileExtra.clinicalExperience.length > 0 && (
              <section className="space-y-2.5">
                <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-[#0891b2] border-b border-border pb-1.5">
                  04. Key Clinical &amp; Professional Experience
                </h2>
                <ul className="space-y-1.5 text-sm text-foreground/90 pt-1">
                  {profileExtra.clinicalExperience.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#0891b2] font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* 6. AWARDS & ACHIEVEMENTS */}
            {profileExtra?.awardsAndAchievements && profileExtra.awardsAndAchievements.length > 0 && (
              <section className="space-y-2.5">
                <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-[#0891b2] border-b border-border pb-1.5">
                  05. Awards &amp; Achievements
                </h2>
                <ul className="space-y-1.5 text-sm text-foreground/90 pt-1">
                  {profileExtra.awardsAndAchievements.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-amber-500 font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* 7. QUALIFICATIONS & INTERNATIONAL TRAINING */}
            {profileExtra?.qualificationsAndTraining && profileExtra.qualificationsAndTraining.length > 0 && (
              <section className="space-y-2.5">
                <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-[#0891b2] border-b border-border pb-1.5">
                  06. Qualifications &amp; International Training
                </h2>
                <ul className="grid sm:grid-cols-2 gap-1.5 text-sm text-foreground/90 pt-1">
                  {profileExtra.qualificationsAndTraining.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#0891b2] font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* 8. RESEARCH, ACADEMICS & INNOVATION */}
            {profileExtra?.researchAcademicsInnovation && profileExtra.researchAcademicsInnovation.length > 0 && (
              <section className="space-y-2.5">
                <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-[#0891b2] border-b border-border pb-1.5">
                  07. Research, Academics &amp; Innovation
                </h2>
                {profileExtra.researchAcademicsInnovation.map((item, i) => (
                  <p key={i} className="text-sm text-foreground/85 leading-relaxed pt-1">{item}</p>
                ))}
              </section>
            )}

            {/* 9. BEST SUITED FOR */}
            {profileExtra?.bestSuitedFor && profileExtra.bestSuitedFor.length > 0 && (
              <section className="space-y-2.5">
                <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-[#0891b2] border-b border-border pb-1.5">
                  08. Best Suited For
                </h2>
                {profileExtra.bestSuitedForIntro && (
                  <p className="text-sm text-muted-foreground pt-1">{profileExtra.bestSuitedForIntro}</p>
                )}
                <ul className="grid sm:grid-cols-2 gap-1.5 text-sm text-foreground/90">
                  {profileExtra.bestSuitedFor.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#059669] font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* 10. INTERNATIONAL PATIENT SUITABILITY */}
            {profileExtra?.internationalSuitability && profileExtra.internationalSuitability.length > 0 && (
              <section className="space-y-2.5">
                <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-[#0891b2] border-b border-border pb-1.5">
                  09. International Patient Suitability
                </h2>
                {profileExtra.internationalSuitability.map((item, i) => (
                  <p key={i} className="text-sm text-foreground/85 leading-relaxed pt-1">{item}</p>
                ))}
              </section>
            )}

            {/* 11. PATIENT RATING */}
            <section className="space-y-2.5">
              <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-[#0891b2] border-b border-border pb-1.5">
                10. Patient Rating
              </h2>
              <div className="flex items-center gap-3 pt-1">
                <Star className="h-5 w-5 text-amber-500 fill-amber-500" aria-hidden="true" />
                <span className="text-2xl font-bold font-mono">{profileExtra?.patientRatingValue || `${doctor.rating.toFixed(1)}/5`}</span>
                <span className="text-sm text-muted-foreground">— {profileExtra?.patientRatingNote || `${doctor.reviews} verified reviews`}</span>
              </div>
            </section>

            {/* 12. MEDISERVE DOCTOR SCORE - MSSM */}
            {profileExtra?.mssmScore !== null && profileExtra?.mssmScore !== undefined && (
              <section className="space-y-3 bg-muted/30 p-5 rounded-[12px] border border-border">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-[#0891b2]">
                    11. Mediserve Doctor Score — MSSM
                  </h2>
                  <div className="text-lg font-bold font-mono text-foreground">
                    {profileExtra.mssmScore} / 100{' '}
                    {profileExtra.mssmTier && (
                      <span className="ml-2 text-xs font-sans px-2.5 py-0.5 rounded bg-[#059669]/10 text-[#047857] dark:text-[#34d399] border border-[#059669]/25">
                        {profileExtra.mssmTier}
                      </span>
                    )}
                  </div>
                </div>
                {profileExtra.mssmDisclaimer && (
                  <p className="text-xs text-muted-foreground">{profileExtra.mssmDisclaimer}</p>
                )}
                {profileExtra.mssmBreakdown.length > 0 && (
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs border-collapse border border-border bg-card">
                      <thead>
                        <tr className="bg-muted/60">
                          {profileExtra.mssmBreakdown.map((b, i) => (
                            <th key={i} className="border border-border px-3 py-2 text-left font-semibold">{b.dimension}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          {profileExtra.mssmBreakdown.map((b, i) => (
                            <td key={i} className="border border-border px-3 py-2 font-medium text-[#0891b2]">{b.rating}</td>
                          ))}
                        </tr>
                      </tbody>
                    </table>
                  </div>
                )}
                {profileExtra.scoreScale.length > 0 && (
                  <div className="pt-2 space-y-1.5">
                    <div className="text-xs font-bold uppercase text-foreground">What Does the Mediserve Score Mean?</div>
                    {profileExtra.scoreMeaningIntro && <p className="text-xs text-muted-foreground">{profileExtra.scoreMeaningIntro}</p>}
                    <div className="flex flex-wrap gap-2">
                      {profileExtra.scoreScale.map((sc, i) => (
                        <span key={i} className="text-xs px-2.5 py-1 rounded border border-border bg-card">
                          <strong>{sc.range}</strong> {sc.label}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* 13. IMPORTANT NOTE FOR PATIENTS */}
            {profileExtra?.importantNote && profileExtra.importantNote.length > 0 && (
              <section className="p-4 rounded-[10px] border border-amber-500/30 bg-amber-500/5 space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-amber-700 dark:text-amber-400">
                  <AlertCircle className="h-4 w-4" aria-hidden="true" />
                  <span>12. Important Note for Patients</span>
                </div>
                {profileExtra.importantNote.map((n, i) => (
                  <p key={i} className="text-xs sm:text-sm text-muted-foreground">{n}</p>
                ))}
              </section>
            )}
          </div>
        </article>

        <div id="request-review">
          <DoctorReviewForm doctor={doctor} />
        </div>
      </div>
    </div>
  )
}
