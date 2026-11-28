import Link from 'next/link'
import { Building2, MapPin, ArrowRight, Star, Users } from 'lucide-react'
import type { Doctor } from '@/lib/types'

interface DoctorSidebarProps {
  doctor: Doctor
  relatedDoctors: Doctor[]
}

export function DoctorSidebar({ doctor, relatedDoctors }: DoctorSidebarProps) {
  return (
    <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28 lg:self-start">
      {/* Hospital Affiliation Card */}
      <div className="p-6 rounded-[10px] border border-border/80 bg-card hover:border-primary/40 hover:shadow-md transition-all duration-300 space-y-4">
        <div className="flex items-center gap-2 border-b border-border pb-3">
          <Building2 className="h-4 w-4 text-[#0891b2]" />
          <h3 className="text-sm font-bold text-foreground">Operating Hospital</h3>
        </div>

        <div className="space-y-2">
          <div className="text-sm font-bold text-foreground">{doctor.hospital}</div>
          <div className="text-xs text-muted-foreground flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#0891b2]" />
            <span className="font-medium text-foreground/80">{doctor.location}</span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed pt-1">
            Accredited multi-specialty hospital with dedicated international patient support, visa assistance, and transparent billing.
          </p>
        </div>

        <div className="pt-2">
          <Link
            href={`/hospitals?search=${encodeURIComponent(doctor.hospital)}`}
            className="group/link text-xs text-[#22d3ee] font-semibold hover:underline flex items-center gap-1.5"
          >
            <span>View Hospital Profile &amp; Facilities</span>
            <ArrowRight className="h-3.5 w-3.5 group-hover/link:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Patient Reviews Summary */}
      <div className="p-6 rounded-[10px] border border-border/80 bg-card hover:border-primary/40 hover:shadow-md transition-all duration-300 space-y-4">
        <div className="flex items-center gap-2 border-b border-border pb-3">
          <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
          <h3 className="text-sm font-bold text-foreground">Patient Satisfaction</h3>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-3xl font-bold font-mono text-foreground">{doctor.rating.toFixed(1)}</div>
          <div>
            <div className="flex items-center gap-0.5 text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-amber-500" />
              ))}
            </div>
            <div className="text-xs text-muted-foreground mt-0.5 font-medium">
              {doctor.reviews} Patient Reviews
            </div>
          </div>
        </div>
      </div>

      {/* Related Specialists */}
      {relatedDoctors.length > 0 && (
        <div className="p-6 rounded-[10px] border border-border/80 bg-card hover:border-primary/40 hover:shadow-md transition-all duration-300 space-y-4">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <Users className="h-4 w-4 text-primary" />
            <h3 className="text-sm font-bold text-foreground">Other {doctor.speciality} Specialists</h3>
          </div>

          <div className="space-y-3">
            {relatedDoctors.map((relDoc) => (
              <Link
                key={relDoc.id}
                href={`/doctors/${relDoc.id}`}
                className="flex items-center gap-3 group p-2 rounded-[8px] hover:bg-accent/70 border border-transparent hover:border-border transition-all"
              >
                <img
                  src={relDoc.image}
                  alt={relDoc.name}
                  className="w-11 h-11 rounded-full object-cover border border-border shrink-0 group-hover:scale-108 transition-transform"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-foreground group-hover:text-primary transition-colors truncate">
                    {relDoc.name}
                  </div>
                  <div className="text-[11px] text-muted-foreground truncate">
                    {relDoc.hospital}
                  </div>
                  <div className="text-[10px] font-mono text-muted-foreground">
                    {relDoc.experience}+ yrs exp · ★ {relDoc.rating}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
