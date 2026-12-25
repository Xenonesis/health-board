import Link from 'next/link'
import {
  Building2,
  MapPin,
  Star,
  CheckCircle2,
  Sparkles,
  Stethoscope,
  Briefcase,
  Trophy,
  GraduationCap,
  BookOpen,
  UserCheck,
  Globe2,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  Award,
  Users,
  ListOrdered,
} from 'lucide-react'
import type { Doctor } from '@/lib/types'
import type { DoctorProfileExtra } from '@/lib/doctor-profiles-data'
import { DoctorReviewForm } from '@/app/doctors/[id]/doctor-review-form'
import { ShareDoctorButton } from '@/components/doctor-profile/share-doctor-button'
import { PATIENT_FEEDBACK_NOTE } from '@/lib/feedback'

interface DoctorExecutiveBentoProps {
  doctor: Doctor
  profileExtra: DoctorProfileExtra | null
  relatedDoctors?: Doctor[]
  hospitalId?: string
}

const ANCHOR_OFFSET = 'scroll-mt-[200px]'

/**
 * Executive Bento & Trust Dashboard — the final doctor profile design.
 * Dark slate-teal hero + asymmetric bento cards in exact clinical document sequence.
 */
export function DoctorExecutiveBento({
  doctor,
  profileExtra,
  relatedDoctors = [],
  hospitalId,
}: DoctorExecutiveBentoProps) {
  const displayName = profileExtra?.title || doctor.name
  const hospitalName = profileExtra?.hospitalLine || doctor.hospital
  const hospitalHref = hospitalId
    ? `/hospitals/${hospitalId}`
    : `/hospitals?search=${encodeURIComponent(doctor.hospital)}`

  const focusTags = (profileExtra?.focusLine || '')
    .split(/[|•]/)
    .map((s) => s.trim())
    .filter(Boolean)

  const hasScore = profileExtra?.mssmScore !== null && profileExtra?.mssmScore !== undefined

  // Some records are thin (parsed from a stub document); fall back to the
  // verified practice fields so those profiles never render as an empty page.
  const profileSections = profileExtra
    ? [
        profileExtra.whyStandsOut,
        profileExtra.areasOfSpecialInterest,
        profileExtra.clinicalExperience,
        profileExtra.awardsAndAchievements,
        profileExtra.qualificationsAndTraining,
        profileExtra.researchAcademicsInnovation,
        profileExtra.bestSuitedFor,
        profileExtra.internationalSuitability,
      ].filter((list) => list.length > 0).length
    : 0
  const hasRichProfile = profileSections >= 2

  const credentialChips = (doctor.qualifications || '')
    .split(/[,;]/)
    .map((q) => q.trim())
    .filter((q) => q.length > 1 && !/^senior specialist$/i.test(q))

  const rawRating = (profileExtra?.patientRatingValue || `${doctor.rating.toFixed(1)} / 5`).trim()
  const ratingMatch = rawRating.match(/^(\d+(?:\.\d+)?)\s*\/\s*5/)
  const ratingValue = ratingMatch ? `${ratingMatch[1]} / 5` : rawRating
  const ratingSuffix = ratingMatch ? rawRating.slice(ratingMatch[0].length).trim() : ''
  const ratingNote = profileExtra?.patientRatingNote || PATIENT_FEEDBACK_NOTE
  const hasSuitability = Boolean(
    profileExtra?.bestSuitedFor.length || profileExtra?.internationalSuitability.length
  )

  const ratingCard = (
    <section className="lg:col-span-3 p-6 rounded-[16px] border border-amber-500/30 bg-amber-500/5 space-y-2 flex flex-col justify-center">
      <div className="text-xs font-mono uppercase text-amber-700 dark:text-amber-400 font-bold">
        Patient Rating
      </div>
      <div className="flex items-center gap-2">
        <Star className="h-6 w-6 text-amber-500 fill-amber-500 shrink-0" aria-hidden="true" />
        <span
          className={
            ratingMatch
              ? 'text-3xl font-bold font-mono text-foreground'
              : 'text-sm font-semibold text-foreground leading-snug'
          }
        >
          {ratingValue}
        </span>
      </div>
      {ratingSuffix && (
        <div className="text-[11px] font-mono uppercase tracking-wide text-amber-700/80 dark:text-amber-400/80">
          {ratingSuffix}
        </div>
      )}
      <p className="text-xs text-muted-foreground">{ratingNote}</p>
    </section>
  )

  const jumpLinks: { href: string; label: string }[] = [{ href: '#mediserve-view', label: 'Overview' }]
  if (profileExtra?.whyStandsOut.length) jumpLinks.push({ href: '#why-stands-out', label: 'Why This Doctor' })
  if (profileExtra?.areasOfSpecialInterest.length || profileExtra?.clinicalExperience.length) {
    jumpLinks.push({ href: '#clinical-expertise', label: 'Clinical Focus' })
  }
  if (!hasRichProfile) jumpLinks.push({ href: '#credentials', label: 'Credentials' })
  if (hasScore) jumpLinks.push({ href: '#mssm-score', label: 'MSSM Score' })
  jumpLinks.push({ href: '#request-review', label: 'Free Opinion' })

  return (
    <div className="bg-background min-h-screen pb-16">
      {/* 1. DARK EXECUTIVE HERO BANNER */}
      <section className="bg-gradient-to-br from-[#0f172a] via-[#164e63] to-[#0e7490] text-white py-12 border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
              <div className="relative shrink-0">
                <img
                  src={doctor.image}
                  alt={displayName}
                  loading="eager"
                  decoding="async"
                  className="w-32 h-32 sm:w-40 sm:h-40 rounded-[20px] object-cover border-2 border-[#22d3ee]/60 shadow-2xl"
                />
                <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#059669] text-white text-[11px] font-bold px-3 py-0.5 rounded-full shadow">
                  {doctor.experience}+ Years Exp
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#059669]/25 border border-[#34d399]/40 text-xs font-semibold text-[#6ee7b7]">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {profileExtra?.recommendedBadge || 'MEDISERVE RECOMMENDED'}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-mono text-cyan-200">
                    {doctor.speciality}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                  {displayName}
                </h1>
                {displayName !== doctor.name && <span className="sr-only">{doctor.name}</span>}

                {focusTags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {focusTags.map((t, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-0.5 rounded-md bg-white/10 text-xs text-cyan-100 border border-white/10"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-cyan-100/90 pt-1">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                    <Building2 className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
                    <Link href={hospitalHref} className="hover:underline hover:decoration-[#22d3ee] underline-offset-4">
                      {hospitalName}
                    </Link>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
                    {doctor.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Star className="h-4 w-4 text-[#fbbf24] fill-[#fbbf24]" aria-hidden="true" />
                    {doctor.rating.toFixed(1)} / 5
                    <span className="text-cyan-100/60">({doctor.reviews} reviews)</span>
                  </span>
                </div>
                <p className="text-[11px] text-cyan-100/60">{PATIENT_FEEDBACK_NOTE}</p>
              </div>
            </div>

            {/* Floating MSSM Score + CTA */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-[16px] p-6 lg:w-80 shrink-0 space-y-4">
              {hasScore && (
                <div className="flex items-center justify-between border-b border-white/15 pb-3">
                  <div>
                    <div className="text-[11px] font-mono uppercase text-cyan-200">MSSM Score</div>
                    <div className="text-3xl font-bold font-mono">
                      {profileExtra?.mssmScore}
                      <span className="text-sm font-normal text-cyan-200"> / 100</span>
                    </div>
                  </div>
                  {profileExtra?.mssmTier && (
                    <span className="px-2.5 py-1 rounded-[8px] bg-[#059669] text-white text-[11px] font-bold">
                      {profileExtra.mssmTier}
                    </span>
                  )}
                </div>
              )}
              <a
                href="#request-review"
                className="w-full min-h-[44px] rounded-[10px] bg-[#22d3ee] hover:bg-[#06b6d4] text-[#0f172a] font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#164e63]"
              >
                <span>Request Free Opinion</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <ShareDoctorButton
                doctorName={displayName}
                speciality={doctor.speciality}
                hospitalName={hospitalName}
                variant="hero"
              />
              <p className="text-[11px] text-cyan-100/75 leading-relaxed">
                Reviewed by the doctor&apos;s clinical team, usually within 24–48 hours. No obligation.
              </p>
            </div>
          </div>

          {/* DOCX Hero Metrics Bento Row */}
          {profileExtra?.heroMetrics && profileExtra.heroMetrics.length > 0 && (
            <div className="grid sm:grid-cols-3 gap-4">
              {profileExtra.heroMetrics.map((m, i) => (
                <div key={i} className="rounded-[12px] bg-white/10 border border-white/15 px-4 py-3.5">
                  <div className="text-[11px] font-mono uppercase text-cyan-200">
                    {m.label || 'Verified Metric'}
                  </div>
                  <div className="text-base font-bold text-white mt-0.5">{m.value}</div>
                  {m.sublabel && <div className="text-xs text-cyan-100/75 mt-0.5">{m.sublabel}</div>}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* STICKY ANCHOR CHIPS */}
      <nav
        aria-label="Profile sections"
        className="sticky top-[65px] lg:top-[152px] z-30 border-b border-border bg-background/95 backdrop-blur-md transition-colors"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex items-center justify-between gap-3 py-2.5">
            <div className="flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden min-w-0">
              <ListOrdered className="h-3.5 w-3.5 text-[#0891b2] dark:text-[#22d3ee] shrink-0" aria-hidden="true" />
              {jumpLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="whitespace-nowrap px-3 py-1.5 rounded-[8px] text-xs font-medium text-muted-foreground border border-transparent hover:text-foreground hover:bg-muted/60 hover:border-border transition-colors cursor-pointer"
                >
                  {l.label}
                </a>
              ))}
            </div>
            <ShareDoctorButton
              doctorName={displayName}
              speciality={doctor.speciality}
              hospitalName={hospitalName}
              variant="bar"
            />
          </div>
        </div>
      </nav>

      {/* BENTO BODY IN EXACT CLINICAL DOCUMENT ORDER */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl mt-10 space-y-8">
        {/* 2. MEDISERVE VIEW */}
        <section
          id="mediserve-view"
          className={`${ANCHOR_OFFSET} p-6 sm:p-8 rounded-[16px] border border-[#a5f3fc] dark:border-border bg-gradient-to-r from-[#ecfeff]/60 to-card dark:from-[#083344]/20 dark:to-card space-y-3`}
        >
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#0891b2] dark:text-[#22d3ee]">
            Mediserve View
          </div>
          {(profileExtra?.mediserveView?.length ? profileExtra.mediserveView : [doctor.about]).map((p, i) => (
            <p key={i} className="text-sm sm:text-base text-foreground/90 leading-relaxed">
              {p}
            </p>
          ))}
        </section>

        {/* 2b. SPARSE PROFILE FALLBACK: VERIFIED PRACTICE FACTS */}
        {!hasRichProfile && (
          <div id="credentials" className={`${ANCHOR_OFFSET} grid lg:grid-cols-12 gap-6`}>
            {credentialChips.length > 0 && (
              <section className="lg:col-span-5 p-6 rounded-[16px] border border-border bg-card space-y-4">
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
                  <h2 className="text-lg font-bold text-foreground">Clinical Credentials</h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {credentialChips.map((q, i) => (
                    <span
                      key={i}
                      className="px-3.5 py-2 rounded-[10px] bg-muted/50 border border-border text-xs sm:text-sm font-medium text-foreground"
                    >
                      {q}
                    </span>
                  ))}
                  <span className="px-3.5 py-2 rounded-[10px] bg-[#0891b2]/10 border border-[#0891b2]/25 text-xs sm:text-sm font-medium text-[#0e7490] dark:text-[#22d3ee]">
                    {doctor.speciality}
                  </span>
                </div>
              </section>
            )}

            <section
              className={`${credentialChips.length > 0 ? 'lg:col-span-4' : 'lg:col-span-9'} p-6 rounded-[16px] border border-border bg-card space-y-3`}
            >
              <div className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
                <h2 className="text-lg font-bold text-foreground">Practice Details</h2>
              </div>
              <dl className="grid grid-cols-2 gap-3 text-xs sm:text-sm">
                <div>
                  <dt className="text-[11px] font-mono uppercase text-muted-foreground">Hospital</dt>
                  <dd className="font-semibold text-foreground">
                    <Link href={hospitalHref} className="hover:underline underline-offset-4">
                      {hospitalName}
                    </Link>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-mono uppercase text-muted-foreground">Location</dt>
                  <dd className="font-semibold text-foreground">{doctor.location}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-mono uppercase text-muted-foreground">Experience</dt>
                  <dd className="font-semibold text-foreground">{doctor.experience}+ years</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-mono uppercase text-muted-foreground">Patient Rating</dt>
                  <dd className="font-semibold text-foreground">
                    {doctor.rating.toFixed(1)} / 5
                    <span className="text-muted-foreground font-normal"> ({doctor.reviews} reviews)</span>
                  </dd>
                  <p className="text-[10px] text-muted-foreground">{PATIENT_FEEDBACK_NOTE}</p>
                </div>
              </dl>
              <p className="text-xs text-muted-foreground leading-relaxed pt-1">
                A detailed clinical dossier for this doctor is being prepared. The facts above are verified practice
                details, and a Mediserve care manager will confirm current availability before any appointment.
              </p>
            </section>
            {ratingCard}
          </div>
        )}

        {/* 3. WHY THIS DOCTOR STANDS OUT (3-COL BENTO) */}
        {profileExtra?.whyStandsOut && profileExtra.whyStandsOut.length > 0 && (
          <section id="why-stands-out" className={`${ANCHOR_OFFSET} space-y-4`}>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[#059669]" aria-hidden="true" />
              <h2 className="text-xl font-bold text-foreground">Why This Doctor Stands Out</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-5">
              {profileExtra.whyStandsOut.map((w, i) => (
                <div
                  key={i}
                  className="p-6 rounded-[16px] border border-border bg-card shadow-sm hover:shadow-md hover:border-[#0891b2]/40 transition-all duration-300 space-y-3"
                >
                  <div className="space-y-2">
                    <span className="inline-flex h-7 w-7 rounded-[8px] bg-[#0891b2]/10 text-[#0891b2] dark:text-[#22d3ee] text-xs font-mono font-bold items-center justify-center">
                      0{i + 1}
                    </span>
                    {w.title && (
                      <h3 className="text-sm font-bold uppercase text-foreground leading-snug">{w.title}</h3>
                    )}
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{w.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 4. AREAS OF SPECIAL INTEREST & 5. CLINICAL EXPERIENCE */}
        <div id="clinical-expertise" className={`${ANCHOR_OFFSET} grid lg:grid-cols-12 gap-6`}>
          {profileExtra?.areasOfSpecialInterest && profileExtra.areasOfSpecialInterest.length > 0 && (
            <section className="lg:col-span-6 p-6 rounded-[16px] border border-border bg-card space-y-4">
              <div className="flex items-center gap-2">
                <Stethoscope className="h-5 w-5 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
                <h2 className="text-lg font-bold text-foreground">Areas of Special Interest</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {profileExtra.areasOfSpecialInterest.map((item, i) => (
                  <span
                    key={i}
                    className="px-3.5 py-2 rounded-[10px] bg-muted/50 border border-border text-xs sm:text-sm font-medium text-foreground hover:bg-accent/60 transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </section>
          )}

          {profileExtra?.clinicalExperience && profileExtra.clinicalExperience.length > 0 && (
            <section className="lg:col-span-6 p-6 rounded-[16px] border border-border bg-card space-y-4">
              <div className="flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
                <h2 className="text-lg font-bold text-foreground">
                  Key Clinical &amp; Professional Experience
                </h2>
              </div>
              <div className="space-y-3 border-l-2 border-[#0891b2]/30 pl-4">
                {profileExtra.clinicalExperience.map((item, i) => (
                  <div key={i} className="relative text-xs sm:text-sm text-foreground/85 leading-relaxed">
                    <span className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#0891b2] ring-4 ring-card" />
                    {item}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* 6. AWARDS, 7. QUALIFICATIONS, 8. RESEARCH */}
        <div id="credentials" className={`${ANCHOR_OFFSET} grid md:grid-cols-3 gap-6`}>
          {profileExtra?.awardsAndAchievements && profileExtra.awardsAndAchievements.length > 0 && (
            <section className="p-6 rounded-[16px] border border-border bg-card space-y-3">
              <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
                <Trophy className="h-5 w-5" aria-hidden="true" />
                <h2 className="text-base font-bold text-foreground">Awards &amp; Achievements</h2>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                {profileExtra.awardsAndAchievements.map((a, i) => (
                  <li key={i} className="flex gap-2">
                    <span aria-hidden="true" className="text-amber-500">•</span>
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {profileExtra?.qualificationsAndTraining && profileExtra.qualificationsAndTraining.length > 0 && (
            <section className="p-6 rounded-[16px] border border-border bg-card space-y-3">
              <div className="flex items-center gap-2 text-[#0891b2] dark:text-[#22d3ee]">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
                <h2 className="text-base font-bold text-foreground">Qualifications &amp; Training</h2>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-foreground/90 font-medium">
                {profileExtra.qualificationsAndTraining.map((q, i) => (
                  <li key={i} className="flex gap-2">
                    <span aria-hidden="true" className="text-[#0891b2] dark:text-[#22d3ee]">•</span>
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {profileExtra?.researchAcademicsInnovation && profileExtra.researchAcademicsInnovation.length > 0 && (
            <section className="p-6 rounded-[16px] border border-border bg-card space-y-3">
              <div className="flex items-center gap-2 text-[#059669]">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
                <h2 className="text-base font-bold text-foreground">Research &amp; Academics</h2>
              </div>
              <div className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                {profileExtra.researchAcademicsInnovation.map((r, i) => (
                  <p key={i}>{r}</p>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* 9. BEST SUITED FOR, 10. INTERNATIONAL SUITABILITY, 11. PATIENT RATING */}
        {hasSuitability && (
        <div id="suitability" className={`${ANCHOR_OFFSET} grid lg:grid-cols-12 gap-6`}>
          {profileExtra?.bestSuitedFor && profileExtra.bestSuitedFor.length > 0 && (
            <section className="lg:col-span-5 p-6 rounded-[16px] border border-border bg-card space-y-3">
              <div className="flex items-center gap-2">
                <UserCheck className="h-5 w-5 text-[#059669]" aria-hidden="true" />
                <h2 className="text-base font-bold text-foreground">Best Suited For</h2>
              </div>
              {profileExtra.bestSuitedForIntro && (
                <p className="text-xs text-muted-foreground">{profileExtra.bestSuitedForIntro}</p>
              )}
              <ul className="space-y-1.5 text-xs sm:text-sm text-foreground/90">
                {profileExtra.bestSuitedFor.map((b, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#059669] shrink-0" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {profileExtra?.internationalSuitability && profileExtra.internationalSuitability.length > 0 && (
            <section className="lg:col-span-4 p-6 rounded-[16px] border border-border bg-card space-y-3">
              <div className="flex items-center gap-2">
                <Globe2 className="h-5 w-5 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
                <h2 className="text-base font-bold text-foreground">International Patient Suitability</h2>
              </div>
              {profileExtra.internationalSuitability.map((txt, i) => (
                <p key={i} className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {txt}
                </p>
              ))}
            </section>
          )}

          {ratingCard}
        </div>
        )}

        {/* 12. MSSM BREAKDOWN & SCORE MEANING */}
        {hasScore && profileExtra && (
          <section
            id="mssm-score"
            className={`${ANCHOR_OFFSET} p-6 sm:p-8 rounded-[16px] border border-[#a5f3fc] dark:border-border bg-card space-y-5`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
                <h2 className="text-lg font-bold text-foreground">
                  Mediserve Doctor Score — MSSM ({profileExtra.mssmScore}/100)
                </h2>
              </div>
              {profileExtra.mssmTier && (
                <span className="px-3 py-1 rounded-full bg-[#059669]/10 text-[#047857] dark:text-[#34d399] text-xs font-bold border border-[#059669]/25">
                  {profileExtra.mssmTier}
                </span>
              )}
            </div>
            {profileExtra.mssmDisclaimer && (
              <p className="text-xs text-muted-foreground">{profileExtra.mssmDisclaimer}</p>
            )}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {profileExtra.mssmBreakdown.map((b, i) => (
                <div key={i} className="p-3.5 rounded-[10px] bg-muted/40 border border-border">
                  <div className="text-[11px] text-muted-foreground">{b.dimension}</div>
                  <div className="text-xs font-bold text-[#0891b2] dark:text-[#22d3ee] mt-1 flex items-center gap-1">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
                    {b.rating}
                  </div>
                </div>
              ))}
            </div>
            {profileExtra.scoreScale.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-border">
                {profileExtra.scoreScale.map((sc, i) => (
                  <div key={i} className="text-xs p-2 rounded bg-muted/30">
                    <strong className="font-mono">{sc.range}</strong> — {sc.label}
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* 13. IMPORTANT NOTE FOR PATIENTS */}
        {profileExtra?.importantNote && profileExtra.importantNote.length > 0 && (
          <section className="p-5 rounded-[12px] border border-amber-500/30 bg-amber-500/5 flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <h2 className="text-xs font-bold uppercase text-amber-700 dark:text-amber-400">
                Important Note for Patients
              </h2>
              {profileExtra.importantNote.map((n, i) => (
                <p key={i} className="text-xs sm:text-sm text-muted-foreground">
                  {n}
                </p>
              ))}
            </div>
          </section>
        )}

        <div id="request-review" className={ANCHOR_OFFSET}>
          <DoctorReviewForm doctor={doctor} />
        </div>

        {/* RELATED SPECIALISTS */}
        {relatedDoctors.length > 0 && (
          <section className="space-y-4" aria-label="Other specialists">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
              <h2 className="text-xl font-bold text-foreground">Other {doctor.speciality} Specialists</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedDoctors.map((relDoc) => (
                <Link
                  key={relDoc.id}
                  href={`/doctors/${relDoc.id}`}
                  className="group flex items-center gap-4 p-5 rounded-[16px] border border-border bg-card hover:border-[#0891b2]/50 hover:shadow-md transition-all duration-300 cursor-pointer"
                >
                  <img
                    src={relDoc.image}
                    alt={relDoc.name}
                    loading="lazy"
                    decoding="async"
                    className="w-14 h-14 rounded-[12px] object-cover border border-border shrink-0 group-hover:scale-105 transition-transform"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold text-foreground group-hover:text-[#0891b2] dark:group-hover:text-[#22d3ee] transition-colors truncate">
                      {relDoc.name}
                    </div>
                    <div className="text-xs text-muted-foreground truncate">{relDoc.hospital}</div>
                    <div className="text-[11px] font-mono text-muted-foreground mt-0.5">
                      {relDoc.experience}+ yrs · {relDoc.rating.toFixed(1)} / 5
                    </div>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 text-muted-foreground group-hover:text-[#0891b2] group-hover:translate-x-0.5 transition-all shrink-0"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
