'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Stethoscope, ArrowRight, Star, Award, Building2, ShieldCheck } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { SectionWrapper } from '@/components/lyfboat/section-wrapper'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { formatPrice } from '@/lib/utils'

interface Doctor {
  id: string
  name: string
  speciality: string
  hospital: string
  location: string
  image: string
  experience: number
  rating: number
  reviews: number
  qualifications: string
  about: string
}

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

  // Fetch doctors for selected speciality
  useEffect(() => {
    let cancelled = false
    fetch(`/api/doctors?speciality=${encodeURIComponent(activeSpeciality)}`)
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
      variant="paper"
    >
      {/* Speciality tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {specialityTabs.map((s) => (
          <button
            key={s}
            onClick={() => handleSpecialityChange(s)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
              activeSpeciality === s
                ? 'bg-[#E85D42] text-white border-transparent shadow-coral'
                : 'bg-[#FAF8F4] dark:bg-white/5 text-[#6E675F] dark:text-[#A69E94] border-[#EFECE6] dark:border-white/10 hover:bg-[#F2EFE9]'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Doctors grid */}
      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {Array.from({ length: 4 }).map((_, i) => (
            <Card key={i} className="p-6 rounded-3xl animate-pulse bg-white dark:bg-[#1F1B16] border-[#EFECE6]">
              <div className="h-20 w-20 rounded-full bg-[#FAF8F4] dark:bg-white/10 mx-auto mb-4" />
              <div className="h-4 w-2/3 bg-[#FAF8F4] dark:bg-white/10 rounded-full mx-auto mb-2" />
              <div className="h-3 w-1/2 bg-[#FAF8F4] dark:bg-white/10 rounded-full mx-auto" />
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {doctors.slice(0, 4).map((doc) => (
            <Card
              key={doc.id}
              className="p-6 text-center rounded-3xl border border-[#EFECE6] dark:border-white/10 bg-white dark:bg-[#1F1B16] shadow-warm-card hover:shadow-coral/10 transition-all duration-300 group"
            >
              <div className="relative w-20 h-20 mx-auto mb-4">
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="w-full h-full rounded-full object-cover ring-4 ring-[#FAF8F4] dark:ring-white/10 group-hover:ring-[#FFF5F2] transition-all"
                />
                <div className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full bg-[#2D5A43] text-white border-2 border-white dark:border-[#1F1B16] flex items-center justify-center shadow-sage">
                  <Award className="h-3.5 w-3.5" />
                </div>
              </div>
              <h3 className="font-bold text-[#1E1A14] dark:text-[#F4F0E8] text-sm">
                {doc.name}
              </h3>
              <div className="text-xs text-[#E85D42] dark:text-[#EB5A3C] font-semibold mt-0.5">{doc.speciality}</div>
              <div className="text-xs text-[#6E675F] dark:text-[#A69E94] mt-1 line-clamp-1">{doc.hospital}</div>

              <div className="flex items-center justify-center gap-3 mt-4 pt-3 border-t border-[#EFECE6] dark:border-white/10 text-xs font-mono">
                <div className="flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-[#E85D42] text-[#E85D42]" />
                  <span className="font-bold text-[#1E1A14] dark:text-[#F4F0E8]">{doc.rating}</span>
                </div>
                <div className="text-[#A69E94]">·</div>
                <div className="text-[#6E675F] dark:text-[#A69E94]">{doc.experience}+ yrs</div>
                <div className="text-[#A69E94]">·</div>
                <div className="text-[#6E675F] dark:text-[#A69E94]">{doc.reviews} cases</div>
              </div>

              <Link
                href={`/medical-inquiry?speciality=${encodeURIComponent(doc.speciality)}`}
                className="inline-flex items-center justify-center w-full h-10 mt-5 rounded-full border border-[#EFECE6] dark:border-white/10 bg-[#FAF8F4] dark:bg-white/5 hover:bg-[#E85D42] hover:text-white hover:border-[#E85D42] text-[#1E1A14] dark:text-[#F4F0E8] text-xs font-semibold transition-colors shadow-subtle"
              >
                Request Doctor Review
              </Link>
            </Card>
          ))}
        </div>
      )}

      {/* Top Treatments + Best Hospitals tabs (Dynamic from Database) */}
      <div className="mt-16">
        <Tabs defaultValue="treatments" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8 p-1 rounded-full bg-[#F2EFE9] dark:bg-white/10 border border-[#EFECE6] dark:border-white/10">
            <TabsTrigger value="treatments" className="rounded-full text-xs font-bold data-[state=active]:bg-white dark:data-[state=active]:bg-[#1F1B16] data-[state=active]:text-[#E85D42] data-[state=active]:shadow-subtle">
              Popular Treatments
            </TabsTrigger>
            <TabsTrigger value="hospitals" className="rounded-full text-xs font-bold data-[state=active]:bg-white dark:data-[state=active]:bg-[#1F1B16] data-[state=active]:text-[#E85D42] data-[state=active]:shadow-subtle">
              Top Speciality Centers
            </TabsTrigger>
          </TabsList>

          <TabsContent value="treatments">
            <Card className="p-6 lg:p-8 rounded-3xl border border-[#EFECE6] dark:border-white/10 bg-white dark:bg-[#1F1B16] shadow-warm-card">
              <div className="grid sm:grid-cols-2 gap-3">
                {procedures.map((t) => (
                  <Link
                    key={t.id}
                    href={`/medical-inquiry?treatment=${encodeURIComponent(t.name)}`}
                    className="group flex items-center justify-between p-3.5 rounded-2xl bg-[#FAF8F4] dark:bg-white/5 hover:bg-[#FFF5F2] transition-colors border border-transparent hover:border-[#E85D42]/30"
                  >
                    <span className="text-xs sm:text-sm text-[#1E1A14] dark:text-[#F4F0E8] group-hover:text-[#E85D42] font-semibold">
                      {t.name}
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-[#2D5A43] dark:text-[#366A50]">
                        {formatPrice(t.startingPrice, 'INR')}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#A69E94] group-hover:text-[#E85D42] group-hover:translate-x-0.5 transition-all" />
                    </span>
                  </Link>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="hospitals">
            <Card className="p-6 lg:p-8 rounded-3xl border border-[#EFECE6] dark:border-white/10 bg-white dark:bg-[#1F1B16] shadow-warm-card">
              <div className="grid sm:grid-cols-2 gap-3">
                {hospitals.map((h) => (
                  <Link
                    key={h.id}
                    href={`/medical-inquiry?hospital=${encodeURIComponent(h.name)}`}
                    className="group flex items-center gap-3 p-3.5 rounded-2xl bg-[#FAF8F4] dark:bg-white/5 hover:bg-[#FFF5F2] transition-colors border border-transparent hover:border-[#E85D42]/30"
                  >
                    <div className="h-9 w-9 rounded-xl bg-[#FFF5F2] dark:bg-white/10 flex items-center justify-center text-[#E85D42] shadow-subtle shrink-0">
                      <Building2 className="h-4 w-4" />
                    </div>
                    <div className="flex-1 truncate">
                      <div className="text-xs sm:text-sm text-[#1E1A14] dark:text-[#F4F0E8] group-hover:text-[#E85D42] font-semibold truncate">
                        {h.name}
                      </div>
                      <div className="text-[11px] text-[#6E675F] dark:text-[#A69E94] truncate">
                        {h.location}
                      </div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-[#A69E94] group-hover:text-[#E85D42] group-hover:translate-x-0.5 transition-all" />
                  </Link>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </SectionWrapper>
  )
}
