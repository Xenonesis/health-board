import Link from 'next/link'
import {
  Award,
  Stethoscope,
  Building2,
  MapPin,
  Star,
  ShieldCheck,
  Clock,
  FileText,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from 'lucide-react'
import type { Doctor } from '@/lib/types'
import type { DoctorProfileExtra } from '@/lib/doctor-profiles-data'

interface DoctorHeroHeaderProps {
  doctor: Doctor
  profileExtra?: DoctorProfileExtra | null
  hospitalId?: string
}

export function DoctorHeroHeader({ doctor, profileExtra, hospitalId }: DoctorHeroHeaderProps) {
  const focusTags = (profileExtra?.focusLine || '')
    .split(/[|•]/)
    .map((s) => s.trim())
    .filter(Boolean)

  const heroMetrics =
    profileExtra?.heroMetrics && profileExtra.heroMetrics.length > 0
      ? profileExtra.heroMetrics
      : [
          {
            value: `${doctor.experience}+ Yrs`,
            label: 'Clinical Experience',
            sublabel: 'Verified practice history',
          },
          {
            value: doctor.speciality,
            label: 'Primary Speciality',
            sublabel: 'Board-certified specialist',
          },
          {
            value: `${doctor.rating.toFixed(1)} / 5`,
            label: 'Patient Rating',
            sublabel: `${doctor.reviews} verified reviews`,
          },
        ]

  return (
    <section className="relative py-8 md:py-12 border-b border-border bg-gradient-to-b from-[#ecfeff]/70 via-card to-card dark:from-[#083344]/25 dark:via-card dark:to-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Doctor Main Details */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              {/* Doctor Avatar */}
              <div className="relative shrink-0 group/avatar">
                <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-[16px] overflow-hidden border-2 border-[#a5f3fc] dark:border-border group-hover/avatar:border-[#0891b2] shadow-layered bg-muted transition-all duration-300">
                  <img
                    src={doctor.image}
                    alt={`${doctor.name}, ${doctor.speciality} specialist`}
                    className="w-full h-full object-cover group-hover/avatar:scale-105 transition-transform duration-500 motion-reduce:transform-none"
                  />
                </div>
                <div className="absolute -bottom-2.5 -right-2 bg-[#0891b2] text-white text-xs font-bold px-3 py-1 rounded-[8px] shadow-md flex items-center gap-1.5 border-2 border-card">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{doctor.experience}+ Yrs Exp</span>
                </div>
              </div>

              {/* Doctor Primary Info */}
              <div className="space-y-3 flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-[#059669]/10 border border-[#059669]/25 text-xs font-semibold text-[#047857] dark:text-[#34d399]">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{profileExtra?.recommendedBadge || 'MEDISERVE RECOMMENDED'}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-[#0891b2]/10 border border-[#0891b2]/20 text-xs font-mono font-medium text-[#0e7490] dark:text-[#22d3ee]">
                    <Stethoscope className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{doctor.speciality.toUpperCase()}</span>
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground">
                  {profileExtra?.title || doctor.name}
                </h1>

                {focusTags.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5" aria-label="Clinical focus areas">
                    {focusTags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted/80 text-foreground/85 border border-border"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs sm:text-sm font-medium text-muted-foreground font-mono">
                    {doctor.qualifications}
                  </p>
                )}

                {/* Hospital & Location */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-foreground pt-1">
                  <div className="flex items-center gap-1.5 font-semibold">
                    <Building2 className="h-4 w-4 text-[#0891b2] shrink-0" aria-hidden="true" />
                    {hospitalId ? (
                      <Link
                        href={`/hospitals/${hospitalId}`}
                        className="hover:text-[#0891b2] underline-offset-4 hover:underline transition-colors cursor-pointer"
                      >
                        {profileExtra?.hospitalLine || doctor.hospital}
                      </Link>
                    ) : (
                      <span>{profileExtra?.hospitalLine || doctor.hospital}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{doctor.location}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Metrics Strip (from DOCX KPI table) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-border/80">
              {heroMetrics.slice(0, 3).map((metric, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-[12px] bg-background/90 border border-border shadow-sm flex flex-col justify-between gap-1"
                >
                  <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                    {metric.label || 'Verified Metric'}
                  </div>
                  <div className="text-sm sm:text-base font-bold text-foreground flex items-center gap-1.5">
                    {metric.label.toLowerCase().includes('rating') && (
                      <Star className="h-4 w-4 fill-amber-500 text-amber-500 shrink-0" aria-hidden="true" />
                    )}
                    {metric.label.toLowerCase().includes('score') && (
                      <Sparkles className="h-4 w-4 text-[#0891b2] shrink-0" aria-hidden="true" />
                    )}
                    {metric.label.toLowerCase().includes('source') && (
                      <ShieldCheck className="h-4 w-4 text-[#059669] shrink-0" aria-hidden="true" />
                    )}
                    <span className="truncate">{metric.value}</span>
                  </div>
                  {metric.sublabel && (
                    <div className="text-[11px] text-muted-foreground truncate">
                      {metric.sublabel}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Action Callout Box */}
          <div className="lg:col-span-4 p-6 sm:p-7 rounded-[14px] border border-[#a5f3fc] dark:border-border bg-card shadow-layered space-y-4 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0891b2] to-[#059669]" />

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold text-[#0891b2] dark:text-[#22d3ee] uppercase tracking-wider">
                  Free Case Review
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse motion-reduce:animate-none" />
                  Accepting Patients
                </span>
              </div>
              <h2 className="text-lg font-bold text-foreground leading-snug">
                Request Case Review
              </h2>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Submit your medical history and test reports for a free doctor opinion and hospital cost estimate.
              </p>
            </div>

            <div className="space-y-2.5 pt-1">
              <a
                href="#request-review"
                className="group/btn w-full min-h-[44px] rounded-[8px] bg-[#0891b2] hover:bg-[#0e7490] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all duration-200 shadow-md hover:shadow-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891b2] focus-visible:ring-offset-2 active:scale-[0.98]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Request Doctor Review</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover/btn:translate-x-1 transition-transform" aria-hidden="true" />
              </a>

              <Link
                href={`/medical-inquiry?speciality=${encodeURIComponent(doctor.speciality)}&doctor=${encodeURIComponent(doctor.name)}&hospital=${encodeURIComponent(doctor.hospital)}`}
                className="w-full min-h-[44px] rounded-[8px] bg-secondary hover:bg-accent text-secondary-foreground font-medium text-xs flex items-center justify-center gap-2 border border-border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891b2] focus-visible:ring-offset-2"
              >
                <span>Open Guided Inquiry Form</span>
              </Link>
            </div>

            <div className="pt-3 border-t border-border grid grid-cols-2 gap-2 text-[11px] text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#0891b2] shrink-0" aria-hidden="true" />
                <span>48h Clinical Opinion</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#059669] shrink-0" aria-hidden="true" />
                <span>No Coordinator Fee</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
