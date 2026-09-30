import { Stethoscope } from 'lucide-react'
import type { Doctor } from '@/lib/types'

interface DoctorBioSectionProps {
  doctor: Doctor
}

export function DoctorBioSection({ doctor }: DoctorBioSectionProps) {
  return (
    <section className="p-6 sm:p-8 rounded-[8px] border border-border bg-card space-y-4">
      <div className="flex items-center gap-2 border-b border-border pb-3">
        <Stethoscope className="h-4 w-4 text-primary" />
        <h2 className="text-lg font-bold tracking-tight text-foreground">
          Biography &amp; Clinical Background
        </h2>
      </div>

      <div className="text-xs sm:text-sm text-muted-foreground leading-relaxed space-y-4">
        <p>{doctor.about}</p>
        <p>
          With over <strong>{doctor.experience} years</strong> of clinical and surgical expertise, {doctor.name} is recognized internationally for exceptional clinical outcomes, pioneering minimally invasive protocols, and contributing to worldwide medical research.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-border">
        <div className="space-y-1">
          <div className="text-xs font-mono text-muted-foreground">Department &amp; Speciality</div>
          <div className="text-sm font-semibold text-foreground">{doctor.speciality}</div>
        </div>
        <div className="space-y-1">
          <div className="text-xs font-mono text-muted-foreground">Qualifications</div>
          <div className="text-sm font-semibold text-foreground">{doctor.qualifications}</div>
        </div>
        <div className="space-y-1">
          <div className="text-xs font-mono text-muted-foreground">Affiliated Hospital</div>
          <div className="text-sm font-semibold text-foreground">{doctor.hospital}</div>
        </div>
        <div className="space-y-1">
          <div className="text-xs font-mono text-muted-foreground">Location &amp; City</div>
          <div className="text-sm font-semibold text-foreground">{doctor.location}</div>
        </div>
      </div>
    </section>
  )
}
