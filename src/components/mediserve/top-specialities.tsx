'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Stethoscope, ArrowRight, Star, Award, Building2, MapPin } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { SectionWrapper } from '@/components/mediserve/section-wrapper'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useCurrencyStore } from '@/lib/currency-store'
import { formatProcedurePrice } from '@/lib/procedure-price'
import { getSpecialtyIconPath } from '@/lib/specialty-icons'
import { PATIENT_FEEDBACK_NOTE } from '@/lib/feedback'
import { PROMOTED_REGION } from '@/lib/doctor-ranking'
import type { Doctor } from '@/lib/types'

interface ProcedureItem {
  id: string
  name: string
  category: string
  startingPrice: number
  inrPrice?: number
}

interface HospitalItem {
  id: string
  name: string
  location: string
  rating: number
  specialities: string | string[]
}

const specialityTabs = [
  'Cardiology', 'Oncology', 'Orthopedics', 'Neurology', 'Transplants', 'Bariatric Surgery'
]

export function TopSpecialities() {
  const [activeSpeciality, setActiveSpeciality] = useState('Cardiology')
  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [procedures, setProcedures] = useState<ProcedureItem[]>([])
  const [hospitals, setHospitals] = useState<HospitalItem[]>([])
  const [loading, setLoading] = useState(true)
  const { currency } = useCurrencyStore()

  // Fetch promoted Delhi NCR doctors ranked by mSSM score for selected speciality
  useEffect(() => {
    let cancelled = false
    fetch(
      `/api/doctors?speciality=${encodeURIComponent(activeSpeciality)}&region=${PROMOTED_REGION}&sort=mssm&limit=4`
    )
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled) {
          setDoctors(data.doctors || [])
          setLoading(false)
        }
      })
      .catch(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [activeSpeciality])

  // Fetch procedures and hospitals dynamically from database
  useEffect(() => {
    let cancelled = false
    Promise.all([
      fetch('/api/procedures?limit=8').then((r) => r.json()),
      fetch('/api/hospitals?featured=true&limit=8').then((r) => r.json()),
    ])
      .then(([procData, hospData]) => {
        if (!cancelled) {
          if (procData.procedures) setProcedures(procData.procedures.slice(0, 8))
          if (hospData.hospitals) setHospitals(hospData.hospitals.slice(0, 8))
        }
      })
      .catch((err) => {
        console.warn('Failed to load dynamic procedures/hospitals:', err)
      })
    return () => {
      cancelled = true
    }
  }, [])

  const handleSpecialityChange = (s: string) => {
    setLoading(true)
    setActiveSpeciality(s)
  }

  return (
    <SectionWrapper
      id="doctors"
      badge="RENOWNED SPECIALISTS"
      badgeIcon={<Stethoscope className="h-3.5 w-3.5" />}
      title="Internationally Trained Medical Faculty"
      description="Connect directly with board-certified surgeons and department chairs from India's foremost teaching hospitals."
      variant="white"
    >
      {/* Speciality tabs (4px buttons with spring layoutId) */}
      <div className="flex flex-wrap justify-center gap-2 mb-5 pb-2">
        {specialityTabs.map((s) => {
          const isActive = activeSpeciality === s
          const iconPath = getSpecialtyIconPath(s)
          return (
            <button
              key={s}
              onClick={() => handleSpecialityChange(s)}
              className={`relative px-4 py-2 rounded-[4px] text-xs font-medium transition-colors border cursor-pointer select-none active:scale-[0.97] inline-flex items-center gap-2 ${
                isActive
                  ? 'text-primary-foreground border-primary'
                  : 'bg-background text-muted-foreground border-border hover:text-foreground hover:bg-accent/60'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="specialityTab"
                  className="absolute inset-0 bg-primary rounded-[3px] -z-10"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              {iconPath && (
                <img src={iconPath} alt="" className="h-4 w-4 object-contain relative z-10 shrink-0" />
              )}
              <span className="relative z-10">{s}</span>
            </button>
          )
        })}
      </div>

      {/* Delhi NCR mSSM Promotion Indicator */}
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 mb-8">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-[11px] font-medium text-foreground">
          <MapPin className="h-3 w-3 text-primary" />
          <span>Delhi NCR Specialists · Ranked by mSSM Score</span>
        </span>
        <Link
          href={`/doctors?city=${PROMOTED_REGION}&sort=mssm`}
          className="inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:underline"
        >
          <span>View all Delhi NCR doctors</span>
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>

      {/* Doctors grid (8px cards) */}
      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="p-6 rounded-[8px] animate-pulse bg-card border border-border">
              <div className="h-20 w-20 rounded-[4px] bg-muted mx-auto mb-4" />
              <div className="h-4 w-2/3 bg-muted rounded-[2px] mx-auto mb-2" />
              <div className="h-3 w-1/2 bg-muted rounded-[2px] mx-auto" />
            </div>
          ))}
        </div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSpeciality}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {doctors.slice(0, 4).map((doc, index) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 text-center rounded-[8px] border border-border bg-card hover:border-primary/50 dark:hover:border-primary/40 hover:shadow-[0_16px_36px_-8px_rgba(0,0,0,0.14)] dark:hover:shadow-[0_16px_36px_-8px_rgba(0,0,0,0.6)] hover:-translate-y-2.5 transition-all duration-300 ease-out flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-center gap-1.5 mb-3 min-h-[20px]">
                    {typeof doc.mssmScore === 'number' && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-[10px] font-mono font-semibold text-primary">
                        <span>mSSM {doc.mssmScore}</span>
                      </span>
                    )}
                    <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-muted border border-border text-[10px] font-medium text-muted-foreground">
                      <MapPin className="h-2.5 w-2.5" />
                      <span>Delhi NCR</span>
                    </span>
                  </div>
                  <Link href={`/doctors/${doc.id}`} className="block relative w-20 h-20 mx-auto mb-4 overflow-hidden rounded-[6px] border border-border group-hover:border-primary/50 group-hover:shadow-md transition-all duration-300">
                    <img
                      src={doc.image}
                      alt={doc.name}
                      className="w-full h-full object-cover group-hover:scale-115 transition-transform duration-500 ease-out"
                    />
                    <div className="absolute -bottom-1 -right-1 h-6 w-6 rounded-[3px] bg-[#080808] text-white flex items-center justify-center shadow-xs group-hover:scale-110 group-hover:bg-primary transition-all duration-300">
                      <Award className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-12" />
                    </div>
                  </Link>
                  <Link href={`/doctors/${doc.id}`} className="block">
                    <h3 className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">
                      {doc.name}
                    </h3>
                  </Link>
                  <div className="text-xs text-[#5a5a5a] dark:text-[#a3a3a3] font-medium mt-0.5">{doc.speciality}</div>
                  <div className="text-xs text-muted-foreground mt-1 line-clamp-1">{doc.hospital}</div>

                  <div className="flex items-center justify-center gap-3 mt-4 pt-3 border-t border-border text-xs font-mono">
                    <div className="flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      <span className="font-medium text-foreground">{doc.rating}</span>
                    </div>
                    <div className="text-muted-foreground">·</div>
                    <div className="text-muted-foreground">{doc.experience}+ yrs</div>
                    <div className="text-muted-foreground">·</div>
                    <div className="text-muted-foreground">{doc.reviews} reviews</div>
                  </div>
                  <p className="text-[10px] text-muted-foreground text-center mt-1">{PATIENT_FEEDBACK_NOTE}</p>
                </div>

                <Link
                  href={`/medical-inquiry?speciality=${encodeURIComponent(doc.speciality)}&doctor=${encodeURIComponent(doc.name)}&hospital=${encodeURIComponent(doc.hospital)}`}
                  className="inline-flex items-center justify-center w-full h-10 mt-5 rounded-[4px] border border-border bg-background group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary group-hover:shadow-md text-foreground text-xs font-medium transition-all duration-200 active:scale-95 cursor-pointer shadow-2xs"
                >
                  Request Doctor Review
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      )}

      {/* Top Treatments + Best Hospitals tabs */}
      <div className="mt-16">
        <Tabs defaultValue="treatments" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8 p-1 rounded-[4px] bg-muted border border-border">
            <TabsTrigger value="treatments" className="rounded-[2px] text-xs font-medium data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-none">
              Popular Treatments
            </TabsTrigger>
            <TabsTrigger value="hospitals" className="rounded-[2px] text-xs font-medium data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-none">
              Top Speciality Centers
            </TabsTrigger>
          </TabsList>

          <TabsContent value="treatments">
            <div className="p-6 lg:p-8 rounded-[8px] border border-border bg-card">
              <div className="grid sm:grid-cols-2 gap-3">
                {procedures.map((t) => (
                  <Link
                    key={t.id}
                    href={`/medical-inquiry?treatment=${encodeURIComponent(t.name)}`}
                    className="group flex items-center justify-between p-3.5 rounded-[6px] bg-muted/30 hover:bg-card hover:border-primary/40 hover:shadow-layered hover:-translate-y-0.5 transition-all duration-200 border border-border"
                  >
                    <span className="text-xs sm:text-sm text-foreground font-medium group-hover:text-primary transition-colors">
                      {t.name}
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="text-xs font-mono font-semibold text-foreground group-hover:text-primary transition-colors">
                        {formatProcedurePrice(t, currency)}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all duration-200" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="hospitals">
            <div className="p-6 lg:p-8 rounded-[8px] border border-border bg-card">
              <div className="grid sm:grid-cols-2 gap-3">
                {hospitals.map((h) => (
                  <Link
                    key={h.id}
                    href={`/medical-inquiry?hospital=${encodeURIComponent(h.name)}`}
                    className="group flex items-center gap-3 p-3.5 rounded-[6px] bg-muted/30 hover:bg-card hover:border-primary/40 hover:shadow-layered hover:-translate-y-0.5 transition-all duration-200 border border-border"
                  >
                    <div className="h-9 w-9 rounded-[4px] bg-background border border-border flex items-center justify-center text-foreground shrink-0 group-hover:border-primary/50 group-hover:scale-105 transition-all">
                      <Building2 className="h-4 w-4 text-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <div className="flex-1 truncate">
                      <div className="text-xs sm:text-sm text-foreground font-medium truncate group-hover:text-primary transition-colors">
                        {h.name}
                      </div>
                      <div className="text-[11px] text-muted-foreground truncate">
                        {h.location}
                      </div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all duration-200" />
                  </Link>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </SectionWrapper>
  )
}
