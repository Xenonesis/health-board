import Link from 'next/link'
import {
  Award,
  Building2,
  MapPin,
  Star,
  CheckCircle2,
  Eye,
  Sparkles,
  Stethoscope,
  Briefcase,
  Trophy,
  GraduationCap,
  BookOpen,
  UserCheck,
  Globe2,
  AlertCircle,
  FileText,
  ArrowRight,
  Info,
} from 'lucide-react'
import type { Doctor } from '@/lib/types'
import type { DoctorProfileExtra } from '@/lib/doctor-profiles-data'
import { DoctorReviewForm } from '@/app/doctors/[id]/doctor-review-form'

interface SampleProps {
  doctor: Doctor
  profileExtra: DoctorProfileExtra | null
  hospitalId?: string
  relatedDoctors: Doctor[]
}

/**
 * Sample 1: Clinical Editorial (Clean Light Medical / 8-4 Split)
 * Follows exact DOCX section sequence 1 through 13.
 */
export function SampleClinicalEditorial({
  doctor,
  profileExtra,
  hospitalId,
  relatedDoctors,
}: SampleProps) {
  const focusTags = (profileExtra?.focusLine || '')
    .split(/[|•]/)
    .map((s) => s.trim())
    .filter(Boolean)

  return (
    <div className="bg-[#f8fafc] dark:bg-background min-h-screen pb-16">
      {/* 1. HEADER */}
      <section className="bg-card border-b border-border py-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-col sm:flex-row gap-6 items-start">
                <img
                  src={doctor.image}
                  alt={profileExtra?.title || doctor.name}
                  className="w-32 h-32 sm:w-36 sm:h-36 rounded-[14px] object-cover border-2 border-[#a5f3fc] shadow-md shrink-0"
                />
                <div className="space-y-2.5 flex-1">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-[#059669]/10 border border-[#059669]/25 text-xs font-semibold text-[#047857] dark:text-[#34d399]">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{profileExtra?.recommendedBadge || 'MEDISERVE RECOMMENDED'}</span>
                  </div>

                  <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
                    {profileExtra?.title || doctor.name}
                  </h1>

                  <p className="text-xs sm:text-sm text-muted-foreground font-medium leading-relaxed">
                    {focusTags.length > 0 ? focusTags.join('  •  ') : doctor.speciality}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm pt-1">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
                      <Building2 className="h-4 w-4 text-[#0891b2]" aria-hidden="true" />
                      {hospitalId ? (
                        <Link href={`/hospitals/${hospitalId}`} className="hover:text-[#0891b2] hover:underline">
                          {profileExtra?.hospitalLine || doctor.hospital}
                        </Link>
                      ) : (
                        profileExtra?.hospitalLine || doctor.hospital
                      )}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                      {doctor.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* DOCX Top KPI Table */}
              {profileExtra?.heroMetrics && profileExtra.heroMetrics.length > 0 && (
                <div className="grid sm:grid-cols-3 gap-3 pt-4 border-t border-border">
                  {profileExtra.heroMetrics.map((m, idx) => (
                    <div key={idx} className="p-3.5 rounded-[10px] bg-[#ecfeff]/60 dark:bg-muted/40 border border-[#a5f3fc]/70 dark:border-border">
                      <div className="text-[11px] font-mono uppercase text-muted-foreground">{m.label || 'Metric'}</div>
                      <div className="text-sm sm:text-base font-bold text-foreground mt-0.5">{m.value}</div>
                      {m.sublabel && <div className="text-[11px] text-muted-foreground mt-0.5">{m.sublabel}</div>}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right CTA Card */}
            <div className="lg:col-span-4 p-6 rounded-[12px] border border-[#0891b2]/30 bg-background shadow-layered space-y-4">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#0891b2]">
                Free Medical Opinion
              </div>
              <h2 className="text-lg font-bold text-foreground">Request Case Review</h2>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Share medical reports for a direct clinical assessment and transparent treatment quote.
              </p>
              <a
                href="#request-review"
                className="w-full min-h-[44px] rounded-[8px] bg-[#0891b2] hover:bg-[#0e7490] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Request Doctor Review</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* BODY: EXACT DOCX SEQUENCE */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl mt-10">
        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-6">
            {/* 2. MEDISERVE VIEW */}
            <section className="p-6 sm:p-7 rounded-[12px] border border-border bg-card space-y-3">
              <div className="flex items-center gap-2 border-b border-border pb-3">
                <Eye className="h-4 w-4 text-[#0891b2]" aria-hidden="true" />
                <h2 className="text-base font-bold uppercase tracking-wide text-foreground">Mediserve View</h2>
              </div>
              {(profileExtra?.mediserveView || [doctor.about]).map((p, i) => (
                <p key={i} className="text-sm text-foreground/85 leading-relaxed">{p}</p>
              ))}
            </section>

            {/* 3. WHY THIS DOCTOR STANDS OUT */}
            {profileExtra?.whyStandsOut && profileExtra.whyStandsOut.length > 0 && (
              <section className="p-6 sm:p-7 rounded-[12px] border border-border bg-card space-y-4">
                <div className="flex items-center gap-2 border-b border-border pb-3">
                  <Sparkles className="h-4 w-4 text-[#059669]" aria-hidden="true" />
                  <h2 className="text-base font-bold uppercase tracking-wide text-foreground">Why This Doctor Stands Out</h2>
                </div>
                <div className="space-y-3">
                  {profileExtra.whyStandsOut.map((w, i) => (
                    <div key={i} className="p-4 rounded-[8px] bg-muted/35 border border-border space-y-1">
                      {w.title && <h3 className="text-xs font-bold uppercase text-[#0891b2]">{w.title}</h3>}
                      <p className="text-sm text-foreground/85 leading-relaxed">{w.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 4. AREAS OF SPECIAL INTEREST */}
            {profileExtra?.areasOfSpecialInterest && profileExtra.areasOfSpecialInterest.length > 0 && (
              <section className="p-6 sm:p-7 rounded-[12px] border border-border bg-card space-y-4">
                <div className="flex items-center gap-2 border-b border-border pb-3">
                  <Stethoscope className="h-4 w-4 text-[#0891b2]" aria-hidden="true" />
                  <h2 className="text-base font-bold uppercase tracking-wide text-foreground">Areas of Special Interest</h2>
                </div>
                <ul className="grid sm:grid-cols-2 gap-2.5">
                  {profileExtra.areasOfSpecialInterest.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-foreground/90">
                      <CheckCircle2 className="h-4 w-4 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* 5. KEY CLINICAL & PROFESSIONAL EXPERIENCE */}
            {profileExtra?.clinicalExperience && profileExtra.clinicalExperience.length > 0 && (
              <section className="p-6 sm:p-7 rounded-[12px] border border-border bg-card space-y-4">
                <div className="flex items-center gap-2 border-b border-border pb-3">
                  <Briefcase className="h-4 w-4 text-[#0891b2]" aria-hidden="true" />
                  <h2 className="text-base font-bold uppercase tracking-wide text-foreground">Key Clinical &amp; Professional Experience</h2>
                </div>
                <ul className="space-y-2.5">
                  {profileExtra.clinicalExperience.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-foreground/85">
                      <span className="h-5 w-5 rounded-full bg-[#0891b2]/15 text-[#0891b2] text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* 6. AWARDS & ACHIEVEMENTS */}
            {profileExtra?.awardsAndAchievements && profileExtra.awardsAndAchievements.length > 0 && (
              <section className="p-6 sm:p-7 rounded-[12px] border border-border bg-card space-y-3">
                <div className="flex items-center gap-2 border-b border-border pb-3">
                  <Trophy className="h-4 w-4 text-amber-500" aria-hidden="true" />
                  <h2 className="text-base font-bold uppercase tracking-wide text-foreground">Awards &amp; Achievements</h2>
                </div>
                <ul className="space-y-2 text-sm text-foreground/85">
                  {profileExtra.awardsAndAchievements.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-2" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* 7. QUALIFICATIONS & INTERNATIONAL TRAINING */}
            {profileExtra?.qualificationsAndTraining && profileExtra.qualificationsAndTraining.length > 0 && (
              <section className="p-6 sm:p-7 rounded-[12px] border border-border bg-card space-y-3">
                <div className="flex items-center gap-2 border-b border-border pb-3">
                  <GraduationCap className="h-4 w-4 text-[#0891b2]" aria-hidden="true" />
                  <h2 className="text-base font-bold uppercase tracking-wide text-foreground">Qualifications &amp; International Training</h2>
                </div>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {profileExtra.qualificationsAndTraining.map((item, i) => (
                    <div key={i} className="px-3.5 py-2.5 rounded-[8px] bg-muted/40 border border-border text-sm font-medium text-foreground">
                      {item}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 8. RESEARCH, ACADEMICS & INNOVATION */}
            {profileExtra?.researchAcademicsInnovation && profileExtra.researchAcademicsInnovation.length > 0 && (
              <section className="p-6 sm:p-7 rounded-[12px] border border-border bg-card space-y-3">
                <div className="flex items-center gap-2 border-b border-border pb-3">
                  <BookOpen className="h-4 w-4 text-[#0891b2]" aria-hidden="true" />
                  <h2 className="text-base font-bold uppercase tracking-wide text-foreground">Research, Academics &amp; Innovation</h2>
                </div>
                {profileExtra.researchAcademicsInnovation.map((item, i) => (
                  <p key={i} className="text-sm text-foreground/85 leading-relaxed">{item}</p>
                ))}
              </section>
            )}

            {/* 9. BEST SUITED FOR */}
            {profileExtra?.bestSuitedFor && profileExtra.bestSuitedFor.length > 0 && (
              <section className="p-6 sm:p-7 rounded-[12px] border border-border bg-card space-y-3">
                <div className="flex items-center gap-2 border-b border-border pb-3">
                  <UserCheck className="h-4 w-4 text-[#059669]" aria-hidden="true" />
                  <h2 className="text-base font-bold uppercase tracking-wide text-foreground">Best Suited For</h2>
                </div>
                {profileExtra.bestSuitedForIntro && (
                  <p className="text-sm text-muted-foreground">{profileExtra.bestSuitedForIntro}</p>
                )}
                <ul className="grid sm:grid-cols-2 gap-2">
                  {profileExtra.bestSuitedFor.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-foreground/90 bg-[#ecfeff]/60 dark:bg-muted/40 px-3 py-2 rounded-[6px] border border-[#a5f3fc]/60 dark:border-border">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0891b2] shrink-0 mt-2" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* 10. INTERNATIONAL PATIENT SUITABILITY */}
            {profileExtra?.internationalSuitability && profileExtra.internationalSuitability.length > 0 && (
              <section className="p-6 sm:p-7 rounded-[12px] border border-border bg-card space-y-3">
                <div className="flex items-center gap-2 border-b border-border pb-3">
                  <Globe2 className="h-4 w-4 text-[#0891b2]" aria-hidden="true" />
                  <h2 className="text-base font-bold uppercase tracking-wide text-foreground">International Patient Suitability</h2>
                </div>
                {profileExtra.internationalSuitability.map((item, i) => (
                  <p key={i} className="text-sm text-foreground/85 leading-relaxed">{item}</p>
                ))}
              </section>
            )}

            {/* 11. PATIENT RATING */}
            <section className="p-6 sm:p-7 rounded-[12px] border border-border bg-card space-y-3">
              <div className="flex items-center gap-2 border-b border-border pb-3">
                <Star className="h-4 w-4 text-amber-500 fill-amber-500" aria-hidden="true" />
                <h2 className="text-base font-bold uppercase tracking-wide text-foreground">Patient Rating</h2>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-3xl font-bold font-mono text-foreground">
                  {profileExtra?.patientRatingValue || `${doctor.rating.toFixed(1)}/5`}
                </div>
                <div className="text-sm text-muted-foreground">
                  {profileExtra?.patientRatingNote || `${doctor.reviews} verified patient reviews`}
                </div>
              </div>
            </section>

            {/* 12. MEDISERVE DOCTOR SCORE - MSSM */}
            {profileExtra?.mssmScore !== null && profileExtra?.mssmScore !== undefined && (
              <section className="p-6 sm:p-7 rounded-[12px] border border-[#a5f3fc] dark:border-border bg-card space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
                  <div className="flex items-center gap-2">
                    <Award className="h-5 w-5 text-[#0891b2]" aria-hidden="true" />
                    <h2 className="text-base font-bold uppercase tracking-wide text-foreground">Mediserve Doctor Score — MSSM</h2>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold font-mono text-[#0891b2]">{profileExtra.mssmScore} / 100</span>
                    {profileExtra.mssmTier && (
                      <span className="px-2.5 py-0.5 rounded-[6px] bg-[#059669]/10 text-[#047857] dark:text-[#34d399] text-xs font-bold border border-[#059669]/25">
                        {profileExtra.mssmTier}
                      </span>
                    )}
                  </div>
                </div>
                {profileExtra.mssmDisclaimer && (
                  <p className="text-xs text-muted-foreground leading-relaxed">{profileExtra.mssmDisclaimer}</p>
                )}
                {profileExtra.mssmBreakdown.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                    {profileExtra.mssmBreakdown.map((b, i) => (
                      <div key={i} className="p-3 rounded-[8px] border border-border bg-muted/30">
                        <div className="text-[11px] text-muted-foreground">{b.dimension}</div>
                        <div className="text-xs font-bold text-foreground mt-1">{b.rating}</div>
                      </div>
                    ))}
                  </div>
                )}
                {(profileExtra.scoreMeaningIntro || profileExtra.scoreScale.length > 0) && (
                  <div className="pt-3 border-t border-border space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase text-foreground">
                      <Info className="h-3.5 w-3.5 text-[#0891b2]" aria-hidden="true" />
                      <span>What Does the Mediserve Score Mean?</span>
                    </div>
                    {profileExtra.scoreMeaningIntro && (
                      <p className="text-xs text-muted-foreground">{profileExtra.scoreMeaningIntro}</p>
                    )}
                    {profileExtra.scoreScale.length > 0 && (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {profileExtra.scoreScale.map((sc, i) => (
                          <div key={i} className="p-2 rounded-[6px] bg-muted/40 border border-border text-xs">
                            <span className="font-mono font-bold">{sc.range}</span>{' '}
                            <span className="text-muted-foreground">{sc.label}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </section>
            )}

            {/* 13. IMPORTANT NOTE FOR PATIENTS */}
            {profileExtra?.importantNote && profileExtra.importantNote.length > 0 && (
              <section className="p-5 rounded-[12px] border border-amber-500/30 bg-amber-500/5 space-y-2">
                <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 text-xs font-bold uppercase">
                  <AlertCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Important Note for Patients</span>
                </div>
                {profileExtra.importantNote.map((n, i) => (
                  <p key={i} className="text-xs sm:text-sm text-muted-foreground">{n}</p>
                ))}
              </section>
            )}

            <div id="request-review">
              <DoctorReviewForm doctor={doctor} />
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="p-6 rounded-[12px] border border-border bg-card space-y-3">
              <h3 className="text-sm font-bold text-foreground">Operating Hospital</h3>
              <p className="text-sm font-semibold">{profileExtra?.hospitalLine || doctor.hospital}</p>
              <p className="text-xs text-muted-foreground">{doctor.location}</p>
              <Link
                href={hospitalId ? `/hospitals/${hospitalId}` : `/hospitals?search=${encodeURIComponent(doctor.hospital)}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0891b2] hover:underline"
              >
                View Hospital Profile <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
            {relatedDoctors.length > 0 && (
              <div className="p-6 rounded-[12px] border border-border bg-card space-y-3">
                <h3 className="text-sm font-bold text-foreground">Related Specialists</h3>
                <div className="space-y-2.5">
                  {relatedDoctors.map((r) => (
                    <Link key={r.id} href={`/doctors/${r.id}`} className="flex items-center gap-3 p-2 rounded-[8px] hover:bg-muted/60 transition-colors">
                      <img src={r.image} alt={r.name} className="w-10 h-10 rounded-full object-cover border border-border shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-foreground truncate">{r.name}</div>
                        <div className="text-[11px] text-muted-foreground truncate">{r.hospital}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  )
}
