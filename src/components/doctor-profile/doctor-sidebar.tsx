import Link from 'next/link'
import { Building2, MapPin, ArrowRight, Star, Users, ListOrdered } from 'lucide-react'
import type { Doctor } from '@/lib/types'
import type { DoctorProfileExtra } from '@/lib/doctor-profiles-data'

interface DoctorSidebarProps {
  doctor: Doctor
  profileExtra?: DoctorProfileExtra | null
  relatedDoctors: Doctor[]
  hospitalId?: string
}

export function DoctorSidebar({ doctor, profileExtra, relatedDoctors, hospitalId }: DoctorSidebarProps) {
  const ratingDisplay = profileExtra?.patientRatingValue || doctor.rating.toFixed(1)
  const ratingNote =
    profileExtra?.patientRatingNote || `${doctor.reviews} Verified Patient Reviews`

  return (
    <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28 lg:self-start" aria-label="Doctor sidebar details">
      {/* Quick Section Jump Navigation */}
      <nav className="p-5 rounded-[12px] border border-border/80 bg-card shadow-sm space-y-3" aria-label="Profile sections">
        <div className="flex items-center gap-2 border-b border-border pb-2.5">
          <ListOrdered className="h-4 w-4 text-[#0891b2]" aria-hidden="true" />
          <h3 className="text-sm font-bold text-foreground">On This Profile</h3>
        </div>
        <ul className="space-y-1 text-xs">
          <li>
            <a href="#mediserve-view" className="block px-2.5 py-1.5 rounded-[6px] text-muted-foreground hover:text-foreground hover:bg-muted/70 transition-colors cursor-pointer">
              Mediserve View &amp; Overview
            </a>
          </li>
          {profileExtra?.whyStandsOut && profileExtra.whyStandsOut.length > 0 && (
            <li>
              <a href="#why-stands-out" className="block px-2.5 py-1.5 rounded-[6px] text-muted-foreground hover:text-foreground hover:bg-muted/70 transition-colors cursor-pointer">
                Why This Doctor Stands Out
              </a>
            </li>
          )}
          <li>
            <a href="#clinical-expertise" className="block px-2.5 py-1.5 rounded-[6px] text-muted-foreground hover:text-foreground hover:bg-muted/70 transition-colors cursor-pointer">
              Special Interest &amp; Best Suited For
            </a>
          </li>
          <li>
            <a href="#credentials-experience" className="block px-2.5 py-1.5 rounded-[6px] text-muted-foreground hover:text-foreground hover:bg-muted/70 transition-colors cursor-pointer">
              Experience &amp; Qualifications
            </a>
          </li>
          <li>
            <a href="#mssm-score" className="block px-2.5 py-1.5 rounded-[6px] text-muted-foreground hover:text-foreground hover:bg-muted/70 transition-colors cursor-pointer">
              MSSM Doctor Score &amp; Suitability
            </a>
          </li>
          <li>
            <a href="#request-review" className="block px-2.5 py-1.5 rounded-[6px] font-semibold text-[#0891b2] hover:bg-[#0891b2]/10 transition-colors cursor-pointer">
              Request Free Case Review →
            </a>
          </li>
        </ul>
      </nav>

      {/* Hospital Affiliation Card */}
      <div className="p-6 rounded-[12px] border border-border/80 bg-card hover:border-[#0891b2]/40 hover:shadow-md transition-all duration-300 space-y-4">
        <div className="flex items-center gap-2 border-b border-border pb-3">
          <Building2 className="h-4 w-4 text-[#0891b2]" aria-hidden="true" />
          <h3 className="text-sm font-bold text-foreground">Operating Hospital</h3>
        </div>

        <div className="space-y-2">
          <div className="text-sm font-bold text-foreground">{profileExtra?.hospitalLine || doctor.hospital}</div>
          <div className="text-xs text-muted-foreground flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#0891b2] shrink-0" aria-hidden="true" />
            <span className="font-medium text-foreground/80">{doctor.location}</span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed pt-1">
            Accredited multi-specialty hospital with dedicated international patient support, visa assistance, and transparent billing.
          </p>
        </div>

        <div className="pt-2">
          <Link
            href={hospitalId ? `/hospitals/${hospitalId}` : `/hospitals?search=${encodeURIComponent(doctor.hospital)}`}
            className="group/link text-xs text-[#0891b2] dark:text-[#22d3ee] font-semibold hover:underline flex items-center gap-1.5 cursor-pointer"
          >
            <span>View Hospital Profile &amp; Facilities</span>
            <ArrowRight className="h-3.5 w-3.5 group-hover/link:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Patient Rating Summary (from DOCX PATIENT RATING) */}
      <div className="p-6 rounded-[12px] border border-border/80 bg-card hover:border-[#0891b2]/40 hover:shadow-md transition-all duration-300 space-y-4">
        <div className="flex items-center gap-2 border-b border-border pb-3">
          <Star className="h-4 w-4 text-amber-500 fill-amber-500" aria-hidden="true" />
          <h3 className="text-sm font-bold text-foreground">Patient Rating</h3>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-2xl sm:text-3xl font-bold font-mono text-foreground">{ratingDisplay}</div>
          <div>
            <div className="flex items-center gap-0.5 text-amber-500" aria-hidden="true">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-amber-500" />
              ))}
            </div>
            <div className="text-xs text-muted-foreground mt-0.5 font-medium leading-snug">
              {ratingNote}
            </div>
          </div>
        </div>
      </div>

      {/* Related Specialists */}
      {relatedDoctors.length > 0 && (
        <div className="p-6 rounded-[12px] border border-border/80 bg-card hover:border-[#0891b2]/40 hover:shadow-md transition-all duration-300 space-y-4">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <Users className="h-4 w-4 text-[#0891b2]" aria-hidden="true" />
            <h3 className="text-sm font-bold text-foreground">Other {doctor.speciality} Specialists</h3>
          </div>

          <div className="space-y-3">
            {relatedDoctors.map((relDoc) => (
              <Link
                key={relDoc.id}
                href={`/doctors/${relDoc.id}`}
                className="flex items-center gap-3 group p-2 rounded-[8px] hover:bg-accent/70 border border-transparent hover:border-border transition-all cursor-pointer"
              >
                <img
                  src={relDoc.image}
                  alt={relDoc.name}
                  className="w-11 h-11 rounded-full object-cover border border-border shrink-0 group-hover:scale-105 transition-transform"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-foreground group-hover:text-[#0891b2] transition-colors truncate">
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
    </aside>
  )
}
