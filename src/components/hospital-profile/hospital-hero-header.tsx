import Link from 'next/link'
import {
  Building2,
  MapPin,
  Star,
  ShieldCheck,
  Award,
  Globe,
  FileText,
  ArrowRight,
  CheckCircle2,
  BadgeCheck,
} from 'lucide-react'
import type { Hospital } from '@/lib/types'
import type { HospitalProfileExtra } from '@/lib/hospital-profiles-data'
import { CompareButton } from '@/components/mediserve/compare-hospitals'

interface HospitalHeroHeaderProps {
  hospital: Hospital
  profileExtra: HospitalProfileExtra | null
  doctorCount: number
}

export function HospitalHeroHeader({
  hospital,
  profileExtra,
  doctorCount,
}: HospitalHeroHeaderProps) {
  const mviScore = profileExtra?.mvi?.score
  const subtitle =
    profileExtra?.subtitle ||
    'Accredited Tertiary & Quaternary Care Multispecialty Hospital'

  return (
    <section className="py-10 md:py-14 border-b border-border bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Hospital Main Details */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              {/* Hospital Building Image + Logo Overlay */}
              <div className="relative shrink-0 group/avatar w-full sm:w-56">
                <div className="w-full h-44 sm:h-44 rounded-[12px] overflow-hidden border-2 border-border group-hover/avatar:border-primary shadow-layered bg-muted transition-all duration-300">
                  <img
                    src={hospital.image}
                    alt={hospital.name}
                    className="w-full h-full object-cover group-hover/avatar:scale-105 transition-transform duration-500"
                  />
                </div>
                {hospital.logo && (
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm rounded-[6px] px-2.5 py-1.5 shadow-md border border-black/10 flex items-center justify-center">
                    <img
                      src={hospital.logo}
                      alt={`${hospital.name} logo`}
                      className="h-8 w-auto max-w-[120px] object-contain"
                    />
                  </div>
                )}
                {mviScore !== null && mviScore !== undefined && (
                  <div className="absolute -bottom-2.5 -right-2 bg-[#0891b2] text-white text-xs font-bold px-3 py-1 rounded-[6px] shadow-md flex items-center gap-1.5 border-2 border-card font-mono">
                    <Award className="h-3.5 w-3.5" />
                    <span>MVI {mviScore.toFixed(1)}/100</span>
                  </div>
                )}
              </div>

              {/* Hospital Primary Info */}
              <div className="space-y-2.5 flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  {hospital.accredited && (
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[4px] bg-primary/10 border border-primary/20 text-xs font-mono font-medium text-primary">
                      <BadgeCheck className="h-3.5 w-3.5" />
                      <span>JCI &amp; NABH ACCREDITED</span>
                    </div>
                  )}
                  {profileExtra?.code && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-[4px] bg-muted border border-border text-[11px] font-mono text-muted-foreground">
                      {profileExtra.code}
                    </span>
                  )}
                </div>

                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground leading-tight">
                  {hospital.name}
                </h1>

                <p className="text-xs sm:text-sm font-medium text-muted-foreground">
                  {subtitle}
                </p>

                {/* Location & Specialities Count */}
                <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-foreground pt-1">
                  <div className="flex items-center gap-1.5 font-medium">
                    <MapPin className="h-4 w-4 text-[#0891b2] shrink-0" />
                    <span>{hospital.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Building2 className="h-4 w-4 shrink-0" />
                    <span>{hospital.specialities.length}+ Core Specialities</span>
                  </div>
                </div>

                {/* Rating & Reviews Bar */}
                <div className="flex flex-wrap items-center gap-3 pt-1.5 text-xs">
                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 font-semibold font-mono">
                    <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                    <span>{hospital.rating.toFixed(1)} / 5.0</span>
                  </div>
                  <span className="text-muted-foreground">
                    Based on <strong className="text-foreground">{hospital.reviews.toLocaleString()}</strong> verified patient cases
                  </span>
                  {doctorCount > 0 && (
                    <span className="text-muted-foreground">
                      · <strong className="text-foreground">{doctorCount}</strong> profiled specialists
                    </span>
                  )}
                </div>
              </div>
            </div>

            {profileExtra?.intro && (
              <div className="px-4 py-2.5 rounded-[6px] bg-muted/40 border border-border text-xs font-mono text-foreground/90">
                {profileExtra.intro}
              </div>
            )}

            {/* Trust Badges Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-border">
              <div className="p-3 rounded-[6px] bg-muted/50 border border-border flex items-start gap-2.5">
                <ShieldCheck className="h-4 w-4 text-[#0891b2] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-foreground">Quality Accredited</div>
                  <div className="text-xs text-muted-foreground">
                    {hospital.accredited ? 'JCI / NABH clinical standards' : 'Verified partner facility'}
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-[6px] bg-muted/50 border border-border flex items-start gap-2.5">
                <Globe className="h-4 w-4 text-[#0891b2] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-foreground">International Desk</div>
                  <div className="text-xs text-muted-foreground">Visa, airport transfer &amp; interpreters</div>
                </div>
              </div>

              <div className="p-3 rounded-[6px] bg-muted/50 border border-border col-span-2 sm:col-span-1 flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#0891b2] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-foreground">Direct Billing Estimates</div>
                  <div className="text-xs text-muted-foreground">Itemized pre-travel hospital quotes</div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Callout Box */}
          <div className="lg:col-span-4 p-6 sm:p-7 rounded-[12px] border border-border bg-background shadow-layered space-y-4 relative overflow-hidden group/cta">
            <div className="absolute top-0 left-0 right-0 h-1 bg-[#0891b2]" />

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs font-mono font-bold text-[#0891b2] dark:text-[#22d3ee] uppercase tracking-wider">
                  Free Hospital Quote
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  International Desk Open
                </span>
              </div>
              <h2 className="text-lg font-bold text-foreground leading-snug">
                Request Treatment Estimate
              </h2>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Share your medical reports for an official treatment plan, specialist match, and itemized cost estimate from {hospital.name}.
              </p>
            </div>

            <div className="space-y-2.5 pt-2">
              <a
                href="#request-hospital-quote"
                className="group/btn w-full min-h-[44px] rounded-[6px] bg-[#0891b2] hover:bg-[#0e7490] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg cursor-pointer active:scale-[0.98]"
              >
                <FileText className="h-4 w-4" />
                <span>Request Hospital Estimate</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover/btn:translate-x-1 transition-transform" />
              </a>

              <div className="flex items-center gap-2">
                <Link
                  href={`/medical-inquiry?hospital=${encodeURIComponent(hospital.name)}`}
                  className="flex-1 min-h-[40px] rounded-[6px] bg-secondary hover:bg-accent text-secondary-foreground font-medium text-xs flex items-center justify-center gap-2 border border-border transition-colors cursor-pointer"
                >
                  <span>Open Guided Inquiry</span>
                </Link>
                <CompareButton hospital={hospital} />
              </div>
            </div>

            <div className="pt-2 border-t border-border text-[11px] text-muted-foreground space-y-1">
              <div className="flex items-center justify-between">
                <span>Response Time</span>
                <span className="font-mono font-semibold text-foreground">24–48 Hours</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Hospital Markup</span>
                <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">Zero (Direct Billing)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
