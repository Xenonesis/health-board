import {
  Cpu,
  Globe,
  BadgeCheck,
  CreditCard,
  HeartHandshake,
  CheckCircle2,
} from 'lucide-react'
import type { Hospital } from '@/lib/types'
import type { HospitalProfileExtra } from '@/lib/hospital-profiles-data'

interface HospitalFacilitiesSectionProps {
  hospital: Hospital
  profileExtra: HospitalProfileExtra | null
}

export function HospitalFacilitiesSection({
  hospital,
  profileExtra,
}: HospitalFacilitiesSectionProps) {
  const infra = profileExtra?.infrastructure ?? []
  const tech = profileExtra?.technology ?? []
  const intl =
    profileExtra?.internationalServices && profileExtra.internationalServices.length > 0
      ? profileExtra.internationalServices
      : [
          `${hospital.name} supports international patients with dedicated case coordination, pre-travel specialist consultation, medical visa assistance, airport transfers, and multilingual support coordinated alongside Mediserve India.`,
        ]
  const accreditation = profileExtra?.accreditation ?? []
  const pricing = profileExtra?.pricing ?? []
  const insurance = profileExtra?.insurance ?? []
  const rehab = profileExtra?.rehab ?? []

  return (
    <section className="space-y-6">
      {/* Infrastructure & Technology */}
      {(infra.length > 0 || tech.length > 0) && (
        <div className="p-6 sm:p-8 rounded-[8px] border border-border bg-card space-y-5">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <Cpu className="h-4 w-4 text-primary" />
            <h2 className="text-lg font-bold tracking-tight text-foreground">
              Infrastructure &amp; Medical Technology
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {infra.length > 0 && (
              <div className="space-y-2.5">
                <h3 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  Clinical Infrastructure
                </h3>
                <ul className="space-y-2">
                  {infra.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-foreground/90 leading-relaxed">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#0891b2] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {tech.length > 0 && (
              <div className="space-y-2.5">
                <h3 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  Advanced Technology
                </h3>
                <ul className="space-y-2">
                  {tech.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-foreground/90 leading-relaxed">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      {/* International Patient Services */}
      <div className="p-6 sm:p-8 rounded-[8px] border border-border bg-card space-y-4">
        <div className="flex items-center gap-2 border-b border-border pb-3">
          <Globe className="h-4 w-4 text-[#0891b2]" />
          <h2 className="text-lg font-bold tracking-tight text-foreground">
            International Patient Services
          </h2>
        </div>

        <div className="space-y-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          {intl.map((item, idx) => (
            <p key={idx}>{item}</p>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          {[
            'Visa Invitation Letter',
            'Airport Pickup & Drop',
            'Language Interpreters',
            'Dedicated Care Coordinator',
          ].map((service) => (
            <div
              key={service}
              className="p-3 rounded-[6px] bg-muted/40 border border-border text-xs font-medium text-foreground flex items-center gap-2"
            >
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
              <span>{service}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Accreditation, Pricing, Insurance, Rehab Grid (when available) */}
      {(accreditation.length > 0 || pricing.length > 0 || insurance.length > 0 || rehab.length > 0) && (
        <div className="grid sm:grid-cols-2 gap-6">
          {accreditation.length > 0 && (
            <div className="p-6 rounded-[8px] border border-border bg-card space-y-3">
              <div className="flex items-center gap-2 border-b border-border pb-2.5">
                <BadgeCheck className="h-4 w-4 text-emerald-500" />
                <h3 className="text-sm font-bold text-foreground">Accreditation &amp; Recognition</h3>
              </div>
              <ul className="space-y-2 text-xs text-muted-foreground leading-relaxed">
                {accreditation.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {(pricing.length > 0 || insurance.length > 0) && (
            <div className="p-6 rounded-[8px] border border-border bg-card space-y-3">
              <div className="flex items-center gap-2 border-b border-border pb-2.5">
                <CreditCard className="h-4 w-4 text-[#0891b2]" />
                <h3 className="text-sm font-bold text-foreground">Pricing, Billing &amp; Insurance</h3>
              </div>
              <div className="space-y-2 text-xs text-muted-foreground leading-relaxed">
                {pricing.slice(0, 4).map((item, idx) => (
                  <p key={`p-${idx}`}>{item}</p>
                ))}
                {insurance.slice(0, 2).map((item, idx) => (
                  <p key={`i-${idx}`}>{item}</p>
                ))}
              </div>
            </div>
          )}

          {rehab.length > 0 && (
            <div className="p-6 rounded-[8px] border border-border bg-card space-y-3 sm:col-span-2">
              <div className="flex items-center gap-2 border-b border-border pb-2.5">
                <HeartHandshake className="h-4 w-4 text-primary" />
                <h3 className="text-sm font-bold text-foreground">Rehabilitation &amp; Post-Discharge Aftercare</h3>
              </div>
              <div className="space-y-2 text-xs text-muted-foreground leading-relaxed">
                {rehab.map((item, idx) => (
                  <p key={idx}>{item}</p>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  )
}
