import Link from 'next/link'
import {
  Building2,
  MapPin,
  Star,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Award,
  Stethoscope,
  Globe2,
  Cpu,
  BadgeCheck,
  FileText,
  ArrowRight,
  ListOrdered,
  Quote,
  CreditCard,
  HeartHandshake,
  AlertCircle,
  ExternalLink,
  Phone,
  Users,
} from 'lucide-react'
import type { Doctor, Hospital, Review } from '@/lib/types'
import type { HospitalProfileExtra } from '@/lib/hospital-profiles-data'
import { CompareButton } from '@/components/mediserve/compare-hospitals'
import { HospitalInquiryForm } from '@/app/hospitals/[id]/hospital-inquiry-form'
import { PATIENT_FEEDBACK_NOTE } from '@/lib/feedback'

interface HospitalExecutiveBentoProps {
  hospital: Hospital
  profileExtra: HospitalProfileExtra | null
  doctors: Doctor[]
  reviews: Review[]
  relatedHospitals: Hospital[]
  cityLabel: string
}

const ANCHOR_OFFSET = 'scroll-mt-[200px]'

function parseScorePercent(scoreStr: string): number {
  const m = scoreStr.match(/([\d.]+)\s*\/\s*([\d.]+)/)
  if (!m) return 90
  const value = parseFloat(m[1])
  const max = parseFloat(m[2])
  if (!max) return 90
  return Math.min(100, Math.max(0, Math.round((value / max) * 100)))
}

/**
 * Executive Bento & Trust Dashboard for hospitals — the same visual system as
 * the doctor profile: dark teal hero, sticky section chips, bento cards, and a
 * graceful fallback for thin records.
 */
export function HospitalExecutiveBento({
  hospital,
  profileExtra,
  doctors,
  reviews,
  relatedHospitals,
  cityLabel,
}: HospitalExecutiveBentoProps) {
  const mvi = profileExtra?.mvi ?? null
  const subtitle = profileExtra?.subtitle || 'Accredited Tertiary & Quaternary Care Hospital'
  const mediserveView =
    profileExtra?.mediserveView && profileExtra.mediserveView.length > 0
      ? profileExtra.mediserveView
      : profileExtra?.recommendation
        ? [profileExtra.recommendation]
        : []

  const overviewParagraphs =
    profileExtra?.overview && profileExtra.overview.length > 0
      ? profileExtra.overview
      : hospital.description
        ? [hospital.description]
        : []

  const highlights = profileExtra?.highlights ?? []
  const hasHighlights = highlights.length > 0
  const highlightPairs = profileExtra?.highlightPairs ?? []
  const specialtyGroups =
    profileExtra?.specialtyGroups && profileExtra.specialtyGroups.length > 0
      ? profileExtra.specialtyGroups
      : hospital.specialities.length > 0
        ? [{ items: hospital.specialities }]
        : []
  const whyConsider = profileExtra?.whyConsider ?? []
  const clinicalExperience = profileExtra?.clinicalExperience ?? []
  const infrastructure = profileExtra?.infrastructure ?? []
  const technology = profileExtra?.technology ?? []
  const accreditation = profileExtra?.accreditation ?? []
  const internationalServices = profileExtra?.internationalServices ?? []
  const pricing = profileExtra?.pricing ?? []
  const insurance = profileExtra?.insurance ?? []
  const rehab = profileExtra?.rehab ?? []
  const sources = profileExtra?.sources ?? []

  const heroMetrics =
    highlightPairs.length > 0
      ? highlightPairs.slice(0, 3)
      : [
          { label: 'Core Specialities', value: `${hospital.specialities.length}+` },
          { label: 'Profiled Specialists', value: doctors.length > 0 ? String(doctors.length) : 'On request' },
          { label: 'Verified Patient Cases', value: hospital.reviews.toLocaleString() },
        ]

  const jumpLinks: { href: string; label: string }[] = [{ href: '#overview', label: 'Overview' }]
  if (whyConsider.length > 0) jumpLinks.push({ href: '#why-consider', label: 'Why This Hospital' })
  if (specialtyGroups.length > 0) {
    jumpLinks.push({ href: '#centres-of-excellence', label: 'Centres of Excellence' })
  }
  if (infrastructure.length > 0 || technology.length > 0 || accreditation.length > 0) {
    jumpLinks.push({ href: '#facilities', label: 'Facilities' })
  }
  if (mvi) jumpLinks.push({ href: '#assessment', label: 'MVI Assessment' })
  jumpLinks.push({ href: '#specialists', label: 'Specialists' })
  jumpLinks.push({ href: '#request-hospital-quote', label: 'Free Estimate' })

  return (
    <div className="bg-background min-h-screen pb-16">
      {/* 1. DARK EXECUTIVE HERO BANNER */}
      <section className="bg-gradient-to-br from-[#0f172a] via-[#164e63] to-[#0e7490] text-white py-12 border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
              <div className="relative shrink-0 w-full sm:w-44">
                <img
                  src={hospital.image}
                  alt={hospital.name}
                  loading="eager"
                  decoding="async"
                  className="w-full sm:w-44 h-44 rounded-[20px] object-cover border-2 border-[#22d3ee]/60 shadow-2xl"
                />
                {hospital.logo && (
                  <div className="absolute top-2.5 left-2.5 bg-white/95 backdrop-blur-sm rounded-[8px] px-2 py-1.5 shadow-md border border-black/10">
                    <img
                      src={hospital.logo}
                      alt={`${hospital.name} logo`}
                      loading="lazy"
                      className="h-7 w-auto max-w-[100px] object-contain"
                    />
                  </div>
                )}
              </div>

              <div className="space-y-3 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  {hospital.accredited && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#059669]/25 border border-[#34d399]/40 text-xs font-semibold text-[#6ee7b7]">
                      <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      JCI &amp; NABH ACCREDITED
                    </span>
                  )}
                  {profileExtra?.code && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-mono text-cyan-200">
                      {profileExtra.code}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-mono text-cyan-200">
                    {cityLabel}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                  {hospital.name}
                </h1>
                <p className="text-sm text-cyan-100/85 max-w-2xl">{subtitle}</p>

                <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-cyan-100/90 pt-1">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
                    {hospital.location}
                  </span>
                  {highlightPairs.length === 0 && (
                    <span className="inline-flex items-center gap-1.5">
                      <Building2 className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
                      {hospital.specialities.length}+ specialities
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5">
                    <Star className="h-4 w-4 text-[#fbbf24] fill-[#fbbf24]" aria-hidden="true" />
                    {hospital.rating.toFixed(1)} / 5
                    <span className="text-cyan-100/60">({hospital.reviews.toLocaleString()} reviews)</span>
                  </span>
                  {doctors.length > 0 && (
                    <span className="inline-flex items-center gap-1.5">
                      <Stethoscope className="h-4 w-4 text-[#22d3ee]" aria-hidden="true" />
                      {doctors.length} profiled specialists
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-cyan-100/60">{PATIENT_FEEDBACK_NOTE}</p>
              </div>
            </div>

            {/* Floating MVI Score + CTA */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-[16px] p-6 lg:w-80 shrink-0 space-y-4">
              {mvi?.score !== null && mvi?.score !== undefined && (
                <div className="flex items-center justify-between border-b border-white/15 pb-3">
                  <div>
                    <div className="text-[11px] font-mono uppercase text-cyan-200">MVI Score</div>
                    <div className="text-3xl font-bold font-mono">
                      {mvi.score.toFixed(1)}
                      <span className="text-sm font-normal text-cyan-200"> / 100</span>
                    </div>
                  </div>
                  {mvi.label && (
                    <span className="px-2.5 py-1 rounded-[8px] bg-[#059669] text-white text-[11px] font-bold">
                      {mvi.label}
                    </span>
                  )}
                </div>
              )}
              <a
                href="#request-hospital-quote"
                className="w-full min-h-[44px] rounded-[10px] bg-[#22d3ee] hover:bg-[#06b6d4] text-[#0f172a] font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#164e63]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Request Free Estimate</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <div className="flex items-center gap-2">
                <Link
                  href={`/medical-inquiry?hospital=${encodeURIComponent(hospital.name)}`}
                  className="flex-1 min-h-[40px] rounded-[10px] bg-white/10 hover:bg-white/15 border border-white/20 text-white font-medium text-xs flex items-center justify-center transition-colors cursor-pointer"
                >
                  Guided Inquiry
                </Link>
                <CompareButton hospital={hospital} />
              </div>
              <p className="text-[11px] text-cyan-100/75 leading-relaxed">
                Itemized treatment plan from the hospital&apos;s international desk, usually within 24–48 hours.
              </p>
            </div>
          </div>

          {profileExtra?.intro && (
            <div className="rounded-[12px] bg-white/10 border border-white/15 px-4 py-3 text-xs font-mono text-cyan-100/90">
              {profileExtra.intro}
            </div>
          )}

          <div className="grid sm:grid-cols-3 gap-4">
            {heroMetrics.map((m, i) => (
              <div key={i} className="rounded-[12px] bg-white/10 border border-white/15 px-4 py-3.5">
                <div className="text-[11px] font-mono uppercase text-cyan-200">{m.label}</div>
                <div className="text-base font-bold text-white mt-0.5 break-words">{m.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STICKY ANCHOR CHIPS */}
      <nav
        aria-label="Hospital sections"
        className="sticky top-[65px] lg:top-[152px] z-30 border-b border-border bg-background/95 backdrop-blur-md transition-colors"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex items-center gap-1.5 overflow-x-auto py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <ListOrdered
              className="h-3.5 w-3.5 text-[#0891b2] dark:text-[#22d3ee] shrink-0"
              aria-hidden="true"
            />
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
        </div>
      </nav>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl mt-10 space-y-8">
        {/* 2. MEDISERVE VIEW */}
        {mediserveView.length > 0 && (
          <section
            id="mediserve-view"
            className={`${ANCHOR_OFFSET} p-6 sm:p-8 rounded-[16px] border border-[#a5f3fc] dark:border-border bg-gradient-to-r from-[#ecfeff]/60 to-card dark:from-[#083344]/20 dark:to-card space-y-3`}
          >
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#0891b2] dark:text-[#22d3ee]">
              Mediserve View
            </div>
            {mediserveView.map((p, i) => (
              <p key={i} className="text-sm sm:text-base text-foreground/90 leading-relaxed">
                {p}
              </p>
            ))}
          </section>
        )}

        {/* 3. OVERVIEW & HIGHLIGHTS */}
        <section
          id="overview"
          className={`${ANCHOR_OFFSET} grid lg:grid-cols-12 gap-6 items-start`}
        >
          <div
            className={`${hasHighlights ? 'lg:col-span-7' : 'lg:col-span-12'} p-6 rounded-[16px] border border-border bg-card space-y-3`}
          >
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
              <h2 className="text-lg font-bold text-foreground">Hospital Overview</h2>
            </div>
            {overviewParagraphs.map((p, i) => (
              <p key={i} className="text-sm text-foreground/90 leading-relaxed">
                {p}
              </p>
            ))}
          </div>

          {hasHighlights && (
            <div className="lg:col-span-5 p-6 rounded-[16px] border border-border bg-card space-y-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-[#059669]" aria-hidden="true" />
                <h2 className="text-lg font-bold text-foreground">Key Highlights</h2>
              </div>
              <ul className="space-y-2">
                {highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-foreground/90 leading-relaxed">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* 4. WHY CONSIDER */}
        {whyConsider.length > 0 && (
          <section id="why-consider" className={`${ANCHOR_OFFSET} space-y-4`}>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[#059669]" aria-hidden="true" />
              <h2 className="text-xl font-bold text-foreground">Why Consider This Hospital</h2>
            </div>
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
              {whyConsider.map((item, i) => (
                <div
                  key={i}
                  className="p-6 rounded-[16px] border border-border bg-card hover:border-[#0891b2]/40 hover:shadow-md transition-all duration-300 space-y-2"
                >
                  <span className="inline-flex h-7 w-7 rounded-[8px] bg-[#0891b2]/10 text-[#0891b2] dark:text-[#22d3ee] text-xs font-mono font-bold items-center justify-center">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 5. CENTRES OF EXCELLENCE */}
        {specialtyGroups.length > 0 && (
          <section id="centres-of-excellence" className={`${ANCHOR_OFFSET} space-y-4`}>
            <div className="flex items-center gap-2">
              <Stethoscope className="h-5 w-5 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
              <h2 className="text-xl font-bold text-foreground">Centres of Excellence &amp; Key Treatments</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              {specialtyGroups.map((group, i) => (
                <div key={i} className="p-6 rounded-[16px] border border-border bg-card space-y-3">
                  {group.category && (
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#0891b2] dark:text-[#22d3ee]">
                      {group.category}
                    </h3>
                  )}
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item, j) => (
                      <span
                        key={j}
                        className="px-3 py-1.5 rounded-[10px] bg-muted/50 border border-border text-xs font-medium text-foreground hover:bg-accent/60 transition-colors"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 6. CLINICAL EXPERIENCE */}
        {clinicalExperience.length > 0 && (
          <section className={`${ANCHOR_OFFSET} p-6 sm:p-8 rounded-[16px] border border-border bg-card space-y-4`}>
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
              <h2 className="text-lg font-bold text-foreground">Key Clinical &amp; Professional Experience</h2>
            </div>
            <div className="space-y-3 border-l-2 border-[#0891b2]/30 pl-4">
              {clinicalExperience.map((item, i) => (
                <div key={i} className="relative text-xs sm:text-sm text-foreground/85 leading-relaxed">
                  <span className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#0891b2] ring-4 ring-card" />
                  {item}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 7. FACILITIES, TECHNOLOGY, ACCREDITATION */}
        {(infrastructure.length > 0 || technology.length > 0 || accreditation.length > 0) && (
          <section id="facilities" className={`${ANCHOR_OFFSET} grid lg:grid-cols-12 gap-6`}>
            {infrastructure.length > 0 && (
              <div className="lg:col-span-4 p-6 rounded-[16px] border border-border bg-card space-y-3">
                <div className="flex items-center gap-2">
                  <Cpu className="h-5 w-5 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
                  <h2 className="text-base font-bold text-foreground">Clinical Infrastructure</h2>
                </div>
                <ul className="space-y-2">
                  {infrastructure.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-foreground/90 leading-relaxed">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#0891b2] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {technology.length > 0 && (
              <div className="lg:col-span-4 p-6 rounded-[16px] border border-border bg-card space-y-3">
                <div className="flex items-center gap-2">
                  <Cpu className="h-5 w-5 text-[#059669]" aria-hidden="true" />
                  <h2 className="text-base font-bold text-foreground">Advanced Technology</h2>
                </div>
                <ul className="space-y-2">
                  {technology.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-foreground/90 leading-relaxed">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div
              className={`${infrastructure.length > 0 && technology.length > 0 ? 'lg:col-span-4' : 'lg:col-span-8'} p-6 rounded-[16px] border border-border bg-card space-y-4`}
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-[#059669]" aria-hidden="true" />
                <h2 className="text-base font-bold text-foreground">Accreditation &amp; Quality</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {(accreditation.length > 0
                  ? accreditation
                  : hospital.accredited
                    ? ['JCI Accredited', 'NABH Accredited']
                    : ['Verified Partner Facility']
                ).map((item, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-[10px] bg-[#059669]/10 border border-[#059669]/25 text-xs font-semibold text-[#047857] dark:text-[#34d399]"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <div className="pt-3 border-t border-border space-y-2 text-xs text-muted-foreground">
                <div className="flex items-start gap-2">
                  <MapPin className="h-3.5 w-3.5 text-[#0891b2] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="whitespace-pre-line">{profileExtra?.address || hospital.location}</span>
                </div>
                {profileExtra?.phone && (
                  <div className="flex items-center gap-2 font-mono">
                    <Phone className="h-3.5 w-3.5 text-[#0891b2]" aria-hidden="true" />
                    <span>{profileExtra.phone}</span>
                  </div>
                )}
                <p className="leading-relaxed">
                  Airport pick-up, patient guest houses, and international concierge support arranged by Mediserve
                  India.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* 8. INTERNATIONAL PATIENT SERVICES */}
        <section className={`${ANCHOR_OFFSET} p-6 rounded-[16px] border border-border bg-card space-y-3`}>
          <div className="flex items-center gap-2">
            <Globe2 className="h-5 w-5 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
            <h2 className="text-lg font-bold text-foreground">International Patient Services</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {(internationalServices.length > 0
              ? internationalServices
              : [
                  'Dedicated international case coordination',
                  'Pre-travel specialist consultation',
                  'Medical visa assistance',
                  'Airport transfers and guest housing',
                  'Language interpreters',
                ]
            ).map((item, i) => (
              <span
                key={i}
                className="px-3 py-1.5 rounded-[10px] bg-muted/50 border border-border text-xs font-medium text-foreground"
              >
                {item}
              </span>
            ))}
          </div>
        </section>

        {/* 9. PRICING / INSURANCE / REHAB */}
        {(pricing.length > 0 || insurance.length > 0 || rehab.length > 0) && (
          <div className="grid md:grid-cols-3 gap-6">
            {pricing.length > 0 && (
              <section className="p-6 rounded-[16px] border border-border bg-card space-y-3">
                <div className="flex items-center gap-2 text-[#0891b2] dark:text-[#22d3ee]">
                  <CreditCard className="h-5 w-5" aria-hidden="true" />
                  <h2 className="text-base font-bold text-foreground">Pricing &amp; Billing</h2>
                </div>
                <ul className="space-y-2 text-xs text-foreground/90 leading-relaxed">
                  {pricing.map((item, i) => (
                    <li key={i} className="flex gap-2">
                      <span aria-hidden="true" className="text-[#0891b2]">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {insurance.length > 0 && (
              <section className="p-6 rounded-[16px] border border-border bg-card space-y-3">
                <div className="flex items-center gap-2 text-[#059669]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  <h2 className="text-base font-bold text-foreground">Insurance Support</h2>
                </div>
                <ul className="space-y-2 text-xs text-foreground/90 leading-relaxed">
                  {insurance.map((item, i) => (
                    <li key={i} className="flex gap-2">
                      <span aria-hidden="true" className="text-[#059669]">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {rehab.length > 0 && (
              <section className="p-6 rounded-[16px] border border-border bg-card space-y-3">
                <div className="flex items-center gap-2 text-[#0891b2] dark:text-[#22d3ee]">
                  <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                  <h2 className="text-base font-bold text-foreground">Rehabilitation &amp; Recovery</h2>
                </div>
                <ul className="space-y-2 text-xs text-foreground/90 leading-relaxed">
                  {rehab.map((item, i) => (
                    <li key={i} className="flex gap-2">
                      <span aria-hidden="true" className="text-[#0891b2]">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        )}

        {/* 10. MVI ASSESSMENT */}
        {mvi && (
          <section
            id="assessment"
            className={`${ANCHOR_OFFSET} p-6 sm:p-8 rounded-[16px] border border-[#a5f3fc] dark:border-border bg-card space-y-5`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
                <h2 className="text-lg font-bold text-foreground">
                  Mediserve Verified Index — MVI
                  {mvi.score !== null ? ` (${mvi.score.toFixed(1)}/100)` : ''}
                </h2>
              </div>
              {mvi.label && (
                <span className="px-3 py-1 rounded-full bg-[#059669]/10 text-[#047857] dark:text-[#34d399] text-xs font-bold border border-[#059669]/25">
                  {mvi.label}
                </span>
              )}
            </div>

            {mvi.breakdown.length > 0 && (
              <div className="grid sm:grid-cols-2 gap-3.5">
                {mvi.breakdown.map((row, i) => {
                  const pct = parseScorePercent(row.score)
                  return (
                    <div key={i} className="p-3.5 rounded-[10px] bg-muted/40 border border-border space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-foreground truncate" title={row.category}>
                          {row.category}
                        </span>
                        <div className="flex items-center gap-2 shrink-0 font-mono">
                          {row.weight && <span className="text-[11px] text-muted-foreground">({row.weight})</span>}
                          <span className="font-bold text-[#0891b2] dark:text-[#22d3ee]">{row.score}</span>
                        </div>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                        <div className="h-full rounded-full bg-[#0891b2]" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            {mvi.notes.length > 0 && (
              <div className="space-y-2 pt-3 border-t border-border text-[11px] text-muted-foreground">
                {mvi.notes.map((note, i) => (
                  <p key={i} className="leading-relaxed">
                    {note}
                  </p>
                ))}
              </div>
            )}

            {sources.length > 0 && (
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <span className="font-mono uppercase text-[10px] text-muted-foreground">Verified Sources:</span>
                {sources.map((url, i) => {
                  let host = url
                  try {
                    host = new URL(url).hostname.replace(/^www\./, '')
                  } catch {
                    host = url
                  }
                  return (
                    <a
                      key={i}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[#0891b2] dark:text-[#22d3ee] hover:underline"
                    >
                      <span>{host}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )
                })}
              </div>
            )}
          </section>
        )}

        {/* 11. RIGHT FOR YOU NOTE */}
        {(profileExtra?.rightForYou || profileExtra?.recommendation) && (
          <section className="p-5 rounded-[12px] border border-amber-500/30 bg-amber-500/5 flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <h2 className="text-xs font-bold uppercase text-amber-700 dark:text-amber-400">
                Is This Hospital Right For You?
              </h2>
              {profileExtra?.rightForYou && (
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{profileExtra.rightForYou}</p>
              )}
              {profileExtra?.recommendation && (
                <p className="text-xs sm:text-sm text-foreground/85 leading-relaxed font-medium">
                  {profileExtra.recommendation}
                </p>
              )}
            </div>
          </section>
        )}

        {/* 12. LEADING SPECIALISTS */}
        <section id="specialists" className={`${ANCHOR_OFFSET} space-y-4`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Stethoscope className="h-5 w-5 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
              <h2 className="text-xl font-bold text-foreground">Leading Specialists</h2>
            </div>
            <Link
              href="/doctors"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0891b2] dark:text-[#22d3ee] hover:underline"
            >
              <span>Browse All Specialists</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {doctors.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {doctors.slice(0, 9).map((doc) => (
                <Link
                  key={doc.id}
                  href={`/doctors/${doc.id}`}
                  className="group flex items-center gap-4 p-5 rounded-[16px] border border-border bg-card hover:border-[#0891b2]/50 hover:shadow-md transition-all duration-300 cursor-pointer"
                >
                  <img
                    src={doc.image}
                    alt={doc.name}
                    loading="lazy"
                    decoding="async"
                    className="w-14 h-14 rounded-[12px] object-cover border border-border shrink-0 group-hover:scale-105 transition-transform"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold text-foreground group-hover:text-[#0891b2] dark:group-hover:text-[#22d3ee] transition-colors truncate">
                      {doc.name}
                    </div>
                    <div className="text-xs text-muted-foreground truncate">{doc.speciality}</div>
                    <div className="text-[11px] font-mono text-muted-foreground mt-0.5">
                      {doc.experience}+ yrs · {doc.rating.toFixed(1)} / 5
                    </div>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 text-muted-foreground group-hover:text-[#0891b2] group-hover:translate-x-0.5 transition-all shrink-0"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          ) : (
            <div className="p-6 rounded-[16px] border border-border bg-card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <Users className="h-5 w-5 text-[#0891b2] dark:text-[#22d3ee] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="text-sm font-bold text-foreground">
                    Specialist panel at this campus is being expanded
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed mt-1 max-w-xl">
                    Share your diagnosis and a Mediserve care manager will match you with an appropriate
                    specialist at {hospital.name} and confirm current availability.
                  </p>
                </div>
              </div>
              <a
                href="#request-hospital-quote"
                className="min-h-[40px] px-4 rounded-[10px] bg-[#0891b2] hover:bg-[#0e7490] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0"
              >
                <span>Request Specialist Match</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          )}
        </section>

        {/* 13. PATIENT REVIEWS */}
        {reviews.length > 0 && (
          <section className={`${ANCHOR_OFFSET} space-y-4`}>
            <div className="flex items-center gap-2">
              <Quote className="h-5 w-5 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
              <h2 className="text-xl font-bold text-foreground">What Patients Say</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-5">
              {reviews.slice(0, 3).map((review) => (
                <div key={review.id} className="p-6 rounded-[16px] border border-border bg-card space-y-3">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3.5 w-3.5 ${
                          i < Math.round(review.rating)
                            ? 'text-amber-500 fill-amber-500'
                            : 'text-border fill-border'
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  {review.title && <div className="text-sm font-bold text-foreground">{review.title}</div>}
                  <p className="text-xs text-muted-foreground leading-relaxed">{review.content}</p>
                  <div className="text-[11px] font-mono text-muted-foreground pt-1 border-t border-border">
                    {review.patientName} · {review.country}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 14. REQUEST QUOTE FORM */}
        <div id="request-hospital-quote" className={ANCHOR_OFFSET}>
          <HospitalInquiryForm hospital={hospital} />
        </div>

        {/* 15. RELATED HOSPITALS */}
        {relatedHospitals.length > 0 && (
          <section className="space-y-4" aria-label="Related hospitals">
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
              <h2 className="text-xl font-bold text-foreground">Other Hospitals Worth Comparing</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedHospitals.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/hospitals/${rel.id}`}
                  className="group rounded-[16px] border border-border bg-card overflow-hidden hover:border-[#0891b2]/50 hover:shadow-md transition-all duration-300 cursor-pointer"
                >
                  <img
                    src={rel.image}
                    alt={rel.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-32 object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="p-4 space-y-1">
                    <div className="text-sm font-bold text-foreground group-hover:text-[#0891b2] dark:group-hover:text-[#22d3ee] transition-colors line-clamp-2">
                      {rel.name}
                    </div>
                    <div className="text-xs text-muted-foreground truncate">{rel.location}</div>
                    <div className="text-[11px] font-mono text-muted-foreground flex items-center gap-1 pt-0.5">
                      <Star className="h-3 w-3 text-amber-500 fill-amber-500" aria-hidden="true" />
                      {rel.rating.toFixed(1)} / 5
                      {rel.accredited && <span className="ml-1 text-[#059669]">· Accredited</span>}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
