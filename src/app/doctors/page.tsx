'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Stethoscope,
  Search,
  Building2,
  Star,
  Award,
  ArrowRight,
  RefreshCw,
  Clock,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Calendar,
  Scale,
} from 'lucide-react'
import { useComparisonStore } from '@/lib/comparison-store'
import { TopBar } from '@/components/mediserve/top-bar'
import { Header } from '@/components/mediserve/header'
import { Footer } from '@/components/mediserve/footer'
import { StickyContact } from '@/components/mediserve/sticky-contact'
import { QuoteModal } from '@/components/mediserve/quote-modal'
import { cn } from '@/lib/utils'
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

const specialities = [
  'All',
  'Cardiology',
  'Oncology',
  'Orthopedics',
  'Neurology',
  'Transplants',
  'Bariatric Surgery',
]

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selectedSpeciality, setSelectedSpeciality] = useState('All')
  const { doctors: comparedDoctors, toggleDoctor } = useComparisonStore()
  useEffect(() => {
    fetch('/api/doctors')
      .then((r) => r.json())
      .then((data) => {
        setDoctors(data.doctors || [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const filtered = doctors.filter((d) => {
    const matchesSearch =
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.hospital.toLowerCase().includes(search.toLowerCase()) ||
      d.speciality.toLowerCase().includes(search.toLowerCase())
    const matchesSpec =
      selectedSpeciality === 'All' ||
      d.speciality.toLowerCase().includes(selectedSpeciality.toLowerCase())
    return matchesSearch && matchesSpec
  })

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      {/* Fixed Sticky Navigation */}
      <div className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-xl shadow-layered">
        <TopBar />
        <Header />
      </div>

      <main className="flex-1">
        {/* Header Hero */}
        <section className="py-14 md:py-20 border-b border-border bg-[#fafafa] dark:bg-[#0c0c0c]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] bg-muted border border-border text-xs font-mono font-medium text-foreground">
              <Stethoscope className="h-3.5 w-3.5 text-foreground" />
              <span>INTERNATIONALLY TRAINED SURGICAL FACULTY</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground tracking-tight">
              Consult with India's Renowned Medical Specialists
            </h1>

            <p className="text-muted-foreground text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
              Connect directly with fellowship-trained surgeons, department chairs, and robotic surgery pioneers across India's foremost teaching institutions.
            </p>

            {/* Quick Search */}
            <div className="pt-4 max-w-xl mx-auto">
              <div className="relative">
                <Search className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search doctor by name, specialty, hospital..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full h-11 pl-10 pr-4 text-xs sm:text-sm rounded-[4px] bg-background border border-border focus:border-foreground focus:outline-none placeholder:text-muted-foreground shadow-xs"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Faculty Grid */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl space-y-8">
            {/* Specialty Filters with Active Glow & Count Badges */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-border no-scrollbar">
              {specialities.map((spec) => {
                const isSelected = selectedSpeciality === spec
                const count = spec === 'All'
                  ? doctors.length
                  : doctors.filter((d) => d.speciality.toLowerCase().includes(spec.toLowerCase())).length

                return (
                  <button
                    key={spec}
                    onClick={() => setSelectedSpeciality(spec)}
                    className={cn(
                      'relative px-4 py-2 rounded-[6px] text-xs font-medium tracking-wide whitespace-nowrap border transition-all duration-200 cursor-pointer flex items-center gap-2',
                      isSelected
                        ? 'bg-primary text-primary-foreground border-primary font-semibold shadow-md scale-[1.02]'
                        : 'bg-card text-muted-foreground hover:text-foreground border-border hover:bg-accent/80 hover:border-border/80'
                    )}
                  >
                    <span>{spec}</span>
                    <span className={cn(
                      'px-1.5 py-0.5 rounded-full text-[10px] font-mono',
                      isSelected ? 'bg-white/20 text-white' : 'bg-muted text-muted-foreground'
                    )}>
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Faculty Grid with Stagger Entrance */}
            {loading ? (
              <div className="py-20 text-center text-xs text-muted-foreground space-y-3">
                <RefreshCw className="h-7 w-7 animate-spin mx-auto text-primary" />
                <div className="font-mono uppercase tracking-wider text-[11px]">Loading specialist faculty from database...</div>
              </div>
            ) : filtered.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-20 text-center text-xs text-muted-foreground space-y-4 max-w-md mx-auto p-8 rounded-[12px] border border-dashed border-border"
              >
                <Stethoscope className="h-10 w-10 mx-auto text-muted-foreground/50" />
                <p className="text-sm font-medium text-foreground">No doctors match your search criteria.</p>
                <p className="text-xs text-muted-foreground">Try selecting a different specialty or clearing your search keywords.</p>
                <button
                  onClick={() => {
                    setSearch('')
                    setSelectedSpeciality('All')
                  }}
                  className="h-9 px-5 rounded-[6px] border border-border bg-card hover:bg-accent text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              </motion.div>
            ) : (
              <motion.div 
                layout
                className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                <AnimatePresence mode="popLayout">
                  {filtered.map((doc, index) => (
                    <motion.div
                      key={doc.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.3) }}
                      className="group p-6 rounded-[10px] border border-border/80 bg-card hover:border-primary/40 hover:shadow-[0_16px_36px_-10px_rgba(0,132,209,0.15)] dark:hover:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.6)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between text-center relative overflow-hidden"
                    >
                      {/* Compare Button Badge (Top Right) */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault()
                          e.stopPropagation()
                          toggleDoctor({
                            id: doc.id,
                            name: doc.name,
                            speciality: doc.speciality,
                            hospital: doc.hospital,
                            experienceYears: doc.experience,
                            rating: doc.rating,
                            reviews: doc.reviews,
                            qualifications: doc.qualifications,
                            image: doc.image,
                          })
                        }}
                        className={cn(
                          'absolute top-3 right-3 px-2 py-0.5 rounded-[4px] text-[10px] font-semibold flex items-center gap-1 transition-all shadow-xs cursor-pointer z-10',
                          comparedDoctors.some((d) => d.id === doc.id)
                            ? 'bg-primary text-primary-foreground border border-primary'
                            : 'bg-muted/80 hover:bg-muted text-muted-foreground hover:text-foreground border border-border'
                        )}
                      >
                        <Scale className="h-3 w-3" />
                        <span>{comparedDoctors.some((d) => d.id === doc.id) ? 'Comparing' : '+ Compare'}</span>
                      </button>

                      {/* Top Accent Line */}
                      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                      <div>
                        {/* Photo & Verified Surgeon Badge */}
                        <Link href={`/doctors/${doc.id}`} className="block relative w-24 h-24 mx-auto mb-4 group/img">
                          <div className="w-full h-full rounded-full p-1 border-2 border-border group-hover:border-primary transition-all duration-300 overflow-hidden bg-muted">
                            <img
                              src={doc.image}
                              alt={doc.name}
                              className="w-full h-full rounded-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                          </div>
                          <div className="absolute bottom-0 right-0 h-7 w-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-md border-2 border-card group-hover:scale-110 transition-transform">
                            <Award className="h-3.5 w-3.5" />
                          </div>
                        </Link>
                        <Link href={`/doctors/${doc.id}`} className="block hover:text-primary transition-colors">
                          <h3 className="font-bold text-foreground text-sm line-clamp-1 group-hover:text-primary transition-colors">
                            {doc.name}
                          </h3>
                        </Link>
                        <div className="text-xs text-primary font-semibold mt-1">
                          {doc.speciality}
                        </div>
                        <div className="text-[11px] text-muted-foreground mt-0.5 line-clamp-1">
                          {doc.qualifications}
                        </div>

                        <div className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground mt-3 pt-3 border-t border-border/80">
                          <Building2 className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                          <span className="truncate max-w-[190px] font-medium">{doc.hospital}</span>
                        </div>

                        {/* Experience & Rating Pill */}
                        <div className="flex items-center justify-center gap-2 mt-3 text-[11px] font-mono bg-accent/50 py-1 px-2.5 rounded-full border border-border/60">
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                            <span className="font-bold text-foreground">{doc.rating}</span>
                          </div>
                          <div className="text-muted-foreground">·</div>
                          <div className="text-foreground/80 font-medium">{doc.experience}+ yrs exp</div>
                          <div className="text-muted-foreground">·</div>
                          <div className="text-muted-foreground">({doc.reviews})</div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="pt-4 mt-4 border-t border-border/80 flex flex-col gap-2">
                        <Link
                          href={`/doctors/${doc.id}`}
                          className="w-full h-8.5 rounded-[6px] bg-secondary hover:bg-accent text-secondary-foreground font-medium text-xs flex items-center justify-center gap-1.5 border border-border transition-colors cursor-pointer"
                        >
                          <span>View Doctor Profile</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>

                        <Link
                          href={`/medical-inquiry?speciality=${encodeURIComponent(doc.speciality)}&doctor=${encodeURIComponent(doc.name)}&hospital=${encodeURIComponent(doc.hospital)}`}
                          className="group/btn w-full h-9 rounded-[6px] bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs flex items-center justify-center gap-1.5 transition-all shadow-xs hover:shadow-md cursor-pointer"
                        >
                          <span>Request Medical Review</span>
                          <ArrowRight className="h-3 w-3 group-hover/btn:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </section>
      </main>

      <Footer />
      <StickyContact />
      <QuoteModal />
    </div>
  )
}
