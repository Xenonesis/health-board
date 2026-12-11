import Link from 'next/link'
import { Stethoscope, Star, Award, ArrowRight } from 'lucide-react'
import type { Doctor, Hospital } from '@/lib/types'

interface HospitalDoctorsSectionProps {
  hospital: Hospital
  doctors: Doctor[]
}

export function HospitalDoctorsSection({
  hospital,
  doctors,
}: HospitalDoctorsSectionProps) {
  return (
    <section className="p-6 sm:p-8 rounded-[8px] border border-border bg-card space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2 border-b border-border pb-3">
        <div className="flex items-center gap-2">
          <Stethoscope className="h-4 w-4 text-primary" />
          <h2 className="text-lg font-bold tracking-tight text-foreground">
            Leading Specialists at {hospital.name}
          </h2>
        </div>
        <Link
          href="/doctors"
          className="text-xs font-semibold text-[#0891b2] dark:text-[#22d3ee] hover:underline flex items-center gap-1"
        >
          <span>Browse All Specialists</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {doctors.length > 0 ? (
        <div className="grid sm:grid-cols-2 gap-4">
          {doctors.slice(0, 8).map((doc) => (
            <Link
              key={doc.id}
              href={`/doctors/${doc.id}`}
              className="group p-4 rounded-[8px] border border-border bg-background hover:border-primary/40 hover:shadow-md transition-all flex items-start gap-3.5"
            >
              <img
                src={doc.image}
                alt={doc.name}
                className="w-14 h-14 rounded-[8px] object-cover border border-border shrink-0 group-hover:scale-105 transition-transform"
              />
              <div className="min-w-0 flex-1 space-y-1">
                <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors truncate">
                  {doc.name}
                </h3>
                <div className="text-xs font-medium text-[#0891b2] dark:text-[#22d3ee] truncate">
                  {doc.speciality}
                </div>
                <div className="text-[11px] text-muted-foreground truncate">
                  {doc.qualifications}
                </div>
                <div className="flex items-center gap-3 pt-1 text-[11px] font-mono text-muted-foreground">
                  <span className="inline-flex items-center gap-1 text-foreground font-semibold">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    {doc.rating.toFixed(1)}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Award className="h-3 w-3 text-[#0891b2]" />
                    {doc.experience}+ yrs
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="p-5 rounded-[8px] bg-muted/40 border border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-sm font-semibold text-foreground">
              Specialist Matching via Mediserve Clinical Desk
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Submit your medical reports below and our team will assign the most experienced department chair at {hospital.name} for your diagnosis.
            </p>
          </div>
          <Link
            href={`/medical-inquiry?hospital=${encodeURIComponent(hospital.name)}`}
            className="shrink-0 h-9 px-4 rounded-[6px] bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <span>Match a Specialist</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}
    </section>
  )
}
