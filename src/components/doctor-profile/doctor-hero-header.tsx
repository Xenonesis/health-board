import Link from 'next/link'
import {
  Award,
  Stethoscope,
  Building2,
  MapPin,
  Star,
  ShieldCheck,
  HeartPulse,
  Clock,
  FileText,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react'
import type { Doctor } from '@/lib/types'

interface DoctorHeroHeaderProps {
  doctor: Doctor
}

export function DoctorHeroHeader({ doctor }: DoctorHeroHeaderProps) {
  return (
    <section className="py-10 md:py-14 border-b border-border bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Doctor Main Details */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              {/* Doctor Avatar with Glowing Double-Bezel */}
              <div className="relative shrink-0 group/avatar">
                <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-[12px] overflow-hidden border-2 border-border group-hover/avatar:border-primary shadow-layered bg-muted transition-all duration-300">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full h-full object-cover group-hover/avatar:scale-108 transition-transform duration-500"
                  />
                </div>
                <div className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground text-[11px] font-bold px-3 py-1 rounded-[6px] shadow-md flex items-center gap-1.5 border-2 border-card">
                  <Award className="h-3.5 w-3.5" />
                  <span>{doctor.experience}+ Yrs Exp</span>
                </div>
              </div>
              {/* Doctor Primary Info */}
              <div className="space-y-2 flex-1">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[4px] bg-primary/10 border border-primary/20 text-xs font-mono font-medium text-primary">
                  <Stethoscope className="h-3.5 w-3.5" />
                  <span>{doctor.speciality.toUpperCase()} SPECIALIST</span>
                </div>

                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground">
                  {doctor.name}
                </h1>

                <p className="text-xs sm:text-sm font-medium text-muted-foreground font-mono">
                  {doctor.qualifications}
                </p>

                {/* Hospital & Location */}
                <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-foreground pt-1">
                  <div className="flex items-center gap-1.5 font-medium">
                    <Building2 className="h-4 w-4 text-muted-foreground shrink-0" />
                    <span>{doctor.hospital}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <MapPin className="h-4 w-4 shrink-0" />
                    <span>{doctor.location}</span>
                  </div>
                </div>

                {/* Rating & Reviews Bar */}
                <div className="flex flex-wrap items-center gap-3 pt-2 text-xs">
                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 font-semibold font-mono">
                    <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                    <span>{doctor.rating.toFixed(1)} / 5.0</span>
                  </div>
                  <span className="text-muted-foreground">
                    Based on <strong className="text-foreground">{doctor.reviews}</strong> verified international patient reviews
                  </span>
                </div>
              </div>
            </div>

            {/* Trust Badges Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-border">
              <div className="p-3 rounded-[6px] bg-muted/50 border border-border flex items-start gap-2.5">
                <ShieldCheck className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-foreground">JCI / NABH Facility</div>
                  <div className="text-[11px] text-muted-foreground">Affiliated with India's top hospital</div>
                </div>
              </div>

              <div className="p-3 rounded-[6px] bg-muted/50 border border-border flex items-start gap-2.5">
                <HeartPulse className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-foreground">High Success Rate</div>
                  <div className="text-[11px] text-muted-foreground">Fellowship-trained surgical lead</div>
                </div>
              </div>

              <div className="p-3 rounded-[6px] bg-muted/50 border border-border col-span-2 sm:col-span-1 flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-foreground">48h Doctor Opinion</div>
                  <div className="text-[11px] text-muted-foreground">Rapid case evaluation guarantee</div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Callout Box with Glowing Double Bezel */}
          <div className="lg:col-span-4 p-6 sm:p-7 rounded-[12px] border border-border bg-background shadow-layered space-y-4 relative overflow-hidden group/cta">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#0084d1] via-[#10b981] to-[#0084d1] animate-pulse" />
            
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <div className="text-[10px] font-mono font-bold text-primary uppercase tracking-wider">
                  Official Case Assessment
                </div>
                <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Accepting Patients
                </span>
              </div>
              <h2 className="text-lg font-bold text-foreground leading-snug">
                Request Review by {doctor.name.split(' ')[1] || doctor.name}
              </h2>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Submit your medical history and test reports for a zero-cost clinical opinion and hospital cost estimate.
              </p>
            </div>

            <div className="space-y-2.5 pt-2">
              <a
                href="#request-review"
                className="group/btn w-full h-11 rounded-[6px] bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg cursor-pointer"
              >
                <FileText className="h-4 w-4" />
                <span>Request Doctor Review</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover/btn:translate-x-1 transition-transform" />
              </a>

              <Link
                href={`/medical-inquiry?speciality=${encodeURIComponent(doctor.speciality)}&doctor=${encodeURIComponent(doctor.name)}&hospital=${encodeURIComponent(doctor.hospital)}`}
                className="w-full h-10 rounded-[6px] bg-secondary hover:bg-accent text-secondary-foreground font-medium text-xs flex items-center justify-center gap-2 border border-border transition-colors cursor-pointer"
              >
                <span>Open Multi-Step Intake Wizard</span>
              </Link>
            </div>

            <div className="pt-3 border-t border-border flex items-center justify-between text-[11px] text-muted-foreground font-mono">
              <span className="flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                100% Free &amp; Confidential
              </span>
              <span>24/7 Care Desk</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
