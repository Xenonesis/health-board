'use client'

import { useState, useEffect } from 'react'
import { Stethoscope, ArrowRight, Star, Award, Building2 } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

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

const specialityTabs = [
  'Cardiology', 'Oncology', 'Orthopedics', 'Neurology', 'Transplants', 'Bariatric Surgery'
]

const topTreatments = [
  { name: 'Cochlear Implant Surgery Cost in India', price: '₹15,00,000' },
  { name: 'Cancer Treatment Cost in India', price: '₹2,90,000' },
  { name: 'Penile Implant Surgery Cost in India', price: '₹4,50,000' },
  { name: 'Limb Lengthening Surgery Cost in India', price: '₹12,00,000' },
  { name: 'Pediatric Liver Transplant Cost in India', price: '₹29,00,000' },
  { name: 'Proton Beam Therapy Cost in India', price: '₹29,00,000' },
  { name: 'Spine Surgery Cost in India', price: '₹6,00,000' },
  { name: 'Thalassemia Treatment Cost in India', price: '₹20,00,000' },
]

const bestHospitals = [
  'Best Blood Cancer Hospital in India',
  'Best Bone Marrow Transplant Hospitals in India',
  'Best Breast Cancer Hospital in India',
  'Best Cancer Hospitals in India',
  'Best Hospital for Brain Tumor in India',
  'Best Hip Replacement Hospital in India',
  'Best Heart Hospital in India',
  'Best Kidney Transplant Hospital in India',
  'Best Liver Transplant Hospital in India',
  'Best Neurology Hospital in India',
  'Best Orthopedic Hospital in India',
  'Best Spine Hospitals in India',
]

export function TopSpecialities() {
  const [activeSpeciality, setActiveSpeciality] = useState('Cardiology')
  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    fetch(`/api/doctors?speciality=${encodeURIComponent(activeSpeciality)}`)
      .then(r => r.json())
      .then(data => {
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

  const handleSpecialityChange = (s: string) => {
    setLoading(true)
    setActiveSpeciality(s)
  }

  return (
    <section id="doctors" className="py-16 lg:py-24 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4">
        {/* Top Specialities / Doctors */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300 text-xs font-semibold mb-3">
            <Stethoscope className="h-3.5 w-3.5" />
            TOP DOCTORS
          </div>
          <h2 className="text-2xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-3 text-balance">
            Renowned Specialists Worldwide
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-balance">
            Connect with internationally trained, highly experienced doctors across leading specialties.
          </p>
        </div>

        {/* Speciality tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {specialityTabs.map((s) => (
            <button
              key={s}
              onClick={() => handleSpecialityChange(s)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all border ${
                activeSpeciality === s
                  ? 'bg-gradient-to-r from-sky-500 to-sky-600 text-white border-transparent shadow-medical'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-sky-300 dark:hover:border-sky-700 hover:text-sky-600 dark:hover:text-sky-400'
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
              <Card key={i} className="p-5 animate-pulse">
                <div className="h-20 w-20 rounded-full bg-slate-200 dark:bg-slate-800 mx-auto mb-3" />
                <div className="h-4 w-2/3 bg-slate-200 dark:bg-slate-800 rounded mx-auto mb-2" />
                <div className="h-3 w-1/2 bg-slate-100 dark:bg-slate-800 rounded mx-auto" />
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {doctors.slice(0, 4).map((doc) => (
              <Card
                key={doc.id}
                className="group p-5 text-center border-slate-100 dark:border-slate-800 hover:border-sky-200 dark:hover:border-sky-700 hover:shadow-medical transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative w-20 h-20 mx-auto mb-3">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="w-full h-full rounded-full object-cover ring-4 ring-sky-50 dark:ring-slate-800 group-hover:ring-sky-100 dark:group-hover:ring-slate-700 transition-all"
                  />
                  <div className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center">
                    <Award className="h-3.5 w-3.5 text-white" />
                  </div>
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white text-sm group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                  {doc.name}
                </h3>
                <div className="text-xs text-sky-600 dark:text-sky-400 font-medium mt-0.5">{doc.speciality}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">{doc.hospital}</div>

                <div className="flex items-center justify-center gap-3 mt-3 pt-3 border-t border-slate-50 dark:border-slate-800 text-xs">
                  <div className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    <span className="font-semibold text-slate-700 dark:text-slate-200">{doc.rating}</span>
                  </div>
                  <div className="text-slate-400 dark:text-slate-500">·</div>
                  <div className="text-slate-500 dark:text-slate-400">{doc.experience}+ yrs</div>
                  <div className="text-slate-400 dark:text-slate-500">·</div>
                  <div className="text-slate-500 dark:text-slate-400">{doc.reviews}</div>
                </div>

                <Button
                  size="sm"
                  variant="outline"
                  className="w-full mt-4 border-sky-200 dark:border-sky-800 text-sky-600 dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-950/40 group-hover:bg-sky-500 group-hover:text-white group-hover:border-sky-500 transition-colors"
                >
                  Book Consultation
                </Button>
              </Card>
            ))}
          </div>
        )}

        {/* Top Treatments + Best Hospitals tabs */}
        <div className="mt-16">
          <Tabs defaultValue="treatments" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8 bg-slate-100 dark:bg-slate-800">
              <TabsTrigger value="treatments" className="data-[state=active]:bg-white dark:data-[state=active]:bg-slate-900">
                Top Treatments
              </TabsTrigger>
              <TabsTrigger value="hospitals" className="data-[state=active]:bg-white dark:data-[state=active]:bg-slate-900">
                Best Hospitals For
              </TabsTrigger>
            </TabsList>

            <TabsContent value="treatments">
              <Card className="p-6 lg:p-8 border-slate-100 dark:border-slate-800 shadow-sm">
                <div className="grid sm:grid-cols-2 gap-3">
                  {topTreatments.map((t) => (
                    <a
                      key={t.name}
                      href="#procedures"
                      className="group flex items-center justify-between p-3 rounded-lg hover:bg-sky-50 dark:hover:bg-sky-950/40 transition-colors"
                    >
                      <span className="text-sm text-slate-700 dark:text-slate-200 group-hover:text-sky-700 dark:group-hover:text-sky-300 font-medium">
                        {t.name}
                      </span>
                      <span className="flex items-center gap-2">
                        <span className="text-xs font-bold text-sky-600 dark:text-sky-400">{t.price}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-slate-300 dark:text-slate-600 group-hover:text-sky-500 dark:group-hover:text-sky-400 group-hover:translate-x-0.5 transition-all" />
                      </span>
                    </a>
                  ))}
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="hospitals">
              <Card className="p-6 lg:p-8 border-slate-100 dark:border-slate-800 shadow-sm">
                <div className="grid sm:grid-cols-2 gap-3">
                  {bestHospitals.map((h) => (
                    <a
                      key={h}
                      href="#hospitals"
                      className="group flex items-center gap-3 p-3 rounded-lg hover:bg-sky-50 dark:hover:bg-sky-950/40 transition-colors"
                    >
                      <div className="h-8 w-8 rounded-lg bg-sky-100 dark:bg-sky-950/50 flex items-center justify-center group-hover:bg-sky-500 transition-colors">
                        <Building2 className="h-4 w-4 text-sky-600 dark:text-sky-400 group-hover:text-white transition-colors" />
                      </div>
                      <span className="text-sm text-slate-700 dark:text-slate-200 group-hover:text-sky-700 dark:group-hover:text-sky-300 font-medium flex-1">
                        {h}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-slate-300 dark:text-slate-600 group-hover:text-sky-500 dark:group-hover:text-sky-400 group-hover:translate-x-0.5 transition-all" />
                    </a>
                  ))}
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  )
}
