import Link from 'next/link'
import { MapPin, Star, Building2, Phone, Award, MessageSquareQuote } from 'lucide-react'
import type { Hospital, Review } from '@/lib/types'
import type { HospitalProfileExtra } from '@/lib/hospital-profiles-data'

interface HospitalSidebarProps {
  hospital: Hospital
  profileExtra: HospitalProfileExtra | null
  reviews: Review[]
  relatedHospitals: Hospital[]
}

export function HospitalSidebar({
  hospital,
  profileExtra,
  reviews,
  relatedHospitals,
}: HospitalSidebarProps) {
  const fullAddress = profileExtra?.address || hospital.location
  const phone = profileExtra?.phone

  return (
    <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28 lg:self-start">
      {/* Location & Campus Address */}
      <div className="p-6 rounded-[10px] border border-border/80 bg-card hover:border-primary/40 hover:shadow-md transition-all duration-300 space-y-4">
        <div className="flex items-center gap-2 border-b border-border pb-3">
          <MapPin className="h-4 w-4 text-[#0891b2]" />
          <h3 className="text-sm font-bold text-foreground">Campus Location &amp; Access</h3>
        </div>

        <div className="space-y-2.5">
          <div className="text-xs sm:text-sm font-semibold text-foreground whitespace-pre-line leading-relaxed">
            {fullAddress}
          </div>
          {phone && (
            <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground pt-1">
              <Phone className="h-3.5 w-3.5 text-[#0891b2]" />
              <span>{phone}</span>
            </div>
          )}
          <p className="text-xs text-muted-foreground leading-relaxed pt-1">
            Dedicated airport pick-up, patient guest houses, and international concierge support arranged by Mediserve India.
          </p>
        </div>
      </div>

      {/* Patient Satisfaction & MVI Summary */}
      <div className="p-6 rounded-[10px] border border-border/80 bg-card hover:border-primary/40 hover:shadow-md transition-all duration-300 space-y-4">
        <div className="flex items-center gap-2 border-b border-border pb-3">
          <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
          <h3 className="text-sm font-bold text-foreground">Patient Satisfaction</h3>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-3xl font-bold font-mono text-foreground">
            {hospital.rating.toFixed(1)}
          </div>
          <div>
            <div className="flex items-center gap-0.5 text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-3.5 w-3.5 ${
                    i < Math.floor(hospital.rating) ? 'fill-amber-500 text-amber-500' : 'fill-border text-border'
                  }`}
                />
              ))}
            </div>
            <div className="text-xs text-muted-foreground mt-0.5 font-medium">
              {hospital.reviews.toLocaleString()} Verified Cases
            </div>
          </div>
        </div>

        {profileExtra?.mvi?.score && (
          <div className="pt-3 border-t border-border flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
              <Award className="h-3.5 w-3.5 text-[#0891b2]" />
              <span>Mediserve MVI Score</span>
            </span>
            <span className="font-mono font-bold text-[#0891b2] dark:text-[#22d3ee]">
              {profileExtra.mvi.score.toFixed(1)} / 100
            </span>
          </div>
        )}
      </div>

      {/* Verified Patient Reviews (if available) */}
      {reviews.length > 0 && (
        <div className="p-6 rounded-[10px] border border-border/80 bg-card space-y-4">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <MessageSquareQuote className="h-4 w-4 text-primary" />
            <h3 className="text-sm font-bold text-foreground">Recent Patient Feedback</h3>
          </div>
          <div className="space-y-3">
            {reviews.slice(0, 2).map((rev) => (
              <div key={rev.id} className="p-3 rounded-[6px] bg-muted/40 border border-border/70 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-foreground">{rev.patientName}</span>
                  <span className="font-mono text-amber-500">★ {rev.rating}</span>
                </div>
                <div className="text-[11px] font-medium text-[#0891b2] dark:text-[#22d3ee]">
                  {rev.treatment} · {rev.country}
                </div>
                <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                  &ldquo;{rev.content}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Related Accredited Hospitals */}
      {relatedHospitals.length > 0 && (
        <div className="p-6 rounded-[10px] border border-border/80 bg-card hover:border-primary/40 hover:shadow-md transition-all duration-300 space-y-4">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <Building2 className="h-4 w-4 text-primary" />
            <h3 className="text-sm font-bold text-foreground">Comparable Partner Hospitals</h3>
          </div>

          <div className="space-y-3">
            {relatedHospitals.map((rel) => (
              <Link
                key={rel.id}
                href={`/hospitals/${rel.id}`}
                className="flex items-center gap-3 group p-2 rounded-[8px] hover:bg-accent/70 border border-transparent hover:border-border transition-all"
              >
                <img
                  src={rel.image}
                  alt={rel.name}
                  className="w-12 h-12 rounded-[6px] object-cover border border-border shrink-0 group-hover:scale-105 transition-transform"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-foreground group-hover:text-primary transition-colors truncate">
                    {rel.name}
                  </div>
                  <div className="text-[11px] text-muted-foreground truncate">
                    {rel.location}
                  </div>
                  <div className="text-[10px] font-mono text-muted-foreground">
                    ★ {rel.rating.toFixed(1)} · {rel.reviews.toLocaleString()} cases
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
