'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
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
} from 'lucide-react'
import { TopBar } from '@/components/mediserve/top-bar'
import { Header } from '@/components/mediserve/header'
import { Footer } from '@/components/mediserve/footer'
import { StickyContact } from '@/components/mediserve/sticky-contact'
import { QuoteModal } from '@/components/mediserve/quote-modal'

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
            {/* Specialty Filters */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-border">
              {specialities.map((spec) => (
                <button
                  key={spec}
                  onClick={() => setSelectedSpeciality(spec)}
                  className={`px-4 py-2 rounded-[4px] text-xs font-medium tracking-wide whitespace-nowrap border transition-all cursor-pointer ${
                    selectedSpeciality === spec
                      ? 'bg-primary text-primary-foreground border-primary font-semibold shadow-xs'
                      : 'bg-background text-muted-foreground hover:text-foreground border-border hover:bg-accent'
                  }`}
                >
                  {spec}
                </button>
              ))}
            </div>

            {/* Grid */}
            {loading ? (
              <div className="py-16 text-center text-xs text-muted-foreground space-y-2">
                <RefreshCw className="h-6 w-6 animate-spin mx-auto text-foreground" />
                <div>Loading medical faculty from database...</div>
              </div>
            ) : filtered.length === 0 ? (
              <div className="py-16 text-center text-xs text-muted-foreground space-y-3">
                <p>No doctors match your search criteria.</p>
                <button
                  onClick={() => {
                    setSearch('')
                    setSelectedSpeciality('All')
                  }}
                  className="h-8 px-4 rounded-[4px] border border-border bg-background hover:bg-accent text-xs font-medium"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filtered.map((doc) => (
                  <div
                    key={doc.id}
                    className="p-6 rounded-[8px] border border-border bg-card hover:shadow-layered transition-all flex flex-col justify-between group text-center"
                  >
                    <div>
                      {/* Photo & Badge (Clickable) */}
                      <Link href={`/doctors/${doc.id}`} className="block relative w-24 h-24 mx-auto mb-4 group/img">
                        <img
                          src={doc.image}
                          alt={doc.name}
                          className="w-full h-full rounded-[4px] object-cover border border-border group-hover/img:border-primary transition-colors"
                        />
                        <div className="absolute -bottom-1 -right-1 h-6 w-6 rounded-[2px] bg-primary text-primary-foreground flex items-center justify-center shadow-xs">
                          <Award className="h-3.5 w-3.5" />
                        </div>
                      </Link>

                      <Link href={`/doctors/${doc.id}`} className="block hover:text-primary transition-colors">
                        <h3 className="font-semibold text-foreground text-sm">
                          {doc.name}
                        </h3>
                      </Link>
                      <div className="text-xs text-foreground font-medium mt-0.5">
                        {doc.speciality}
                      </div>
                      <div className="text-[11px] text-muted-foreground mt-0.5 line-clamp-1">
                        {doc.qualifications}
                      </div>

                      <div className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground mt-3 pt-3 border-t border-border">
                        <Building2 className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{doc.hospital}</span>
                      </div>

                      {/* Specs */}
                      <div className="flex items-center justify-center gap-3 mt-3 text-xs font-mono">
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                          <span className="font-medium text-foreground">{doc.rating}</span>
                        </div>
                        <div className="text-muted-foreground">·</div>
                        <div className="text-muted-foreground">{doc.experience}+ yrs exp</div>
                        <div className="text-muted-foreground">·</div>
                        <div className="text-muted-foreground">{doc.reviews} reviews</div>
                      </div>
                    </div>

                    <div className="pt-4 mt-4 border-t border-border flex flex-col gap-2">
                      <Link
                        href={`/doctors/${doc.id}`}
                        className="w-full h-8 rounded-[4px] bg-secondary hover:bg-accent text-secondary-foreground font-medium text-xs flex items-center justify-center gap-1 border border-border transition-colors cursor-pointer"
                      >
                        <span>View Profile</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>

                      <Link
                        href={`/medical-inquiry?speciality=${encodeURIComponent(doc.speciality)}&doctor=${encodeURIComponent(doc.name)}&hospital=${encodeURIComponent(doc.hospital)}`}
                        className="w-full h-8.5 rounded-[4px] bg-primary hover:bg-[#222222] text-primary-foreground font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                      >
                        <span>Request Doctor Review</span>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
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
