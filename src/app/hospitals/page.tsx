'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Building2,
  Search,
  MapPin,
  Star,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  RefreshCw,
  Phone,
} from 'lucide-react'
import { TopBar } from '@/components/mediserve/top-bar'
import { Header } from '@/components/mediserve/header'
import { Footer } from '@/components/mediserve/footer'
import { StickyContact } from '@/components/mediserve/sticky-contact'
import { QuoteModal } from '@/components/mediserve/quote-modal'

interface Hospital {
  id: string
  name: string
  location: string
  country: string
  image: string
  description: string
  rating: number
  reviews: number
  accredited: boolean
  featured: boolean
  specialities: string[]
}

const cities = ['All', 'Delhi NCR', 'Gurgaon', 'Mumbai', 'Chennai', 'Bengaluru']

export default function HospitalsPage() {
  const [hospitals, setHospitals] = useState<Hospital[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selectedCity, setSelectedCity] = useState('All')

  useEffect(() => {
    fetch('/api/hospitals')
      .then((r) => r.json())
      .then((data) => {
        setHospitals(data.hospitals || [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const filtered = hospitals.filter((h) => {
    const matchesSearch =
      h.name.toLowerCase().includes(search.toLowerCase()) ||
      h.location.toLowerCase().includes(search.toLowerCase())
    const matchesCity =
      selectedCity === 'All' ||
      h.location.toLowerCase().includes(selectedCity.toLowerCase())
    return matchesSearch && matchesCity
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
              <Building2 className="h-3.5 w-3.5 text-foreground" />
              <span>50+ NABH &amp; JCI ACCREDITED INSTITUTIONS</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground tracking-tight">
              Accredited Tertiary Hospital Network in India
            </h1>

            <p className="text-muted-foreground text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
              Explore premier super-specialty hospital facilities equipped with cutting-edge robotic surgery suites, hybrid catheterization labs, and dedicated international patient lounges.
            </p>

            {/* Quick Search */}
            <div className="pt-4 max-w-xl mx-auto">
              <div className="relative">
                <Search className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search hospital by name, city (e.g. Fortis, Apollo, Max)..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full h-11 pl-10 pr-4 text-xs sm:text-sm rounded-[4px] bg-background border border-border focus:border-foreground focus:outline-none placeholder:text-muted-foreground shadow-xs"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Directory Body */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl space-y-8">
            {/* City Filters */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-border">
              {cities.map((city) => (
                <button
                  key={city}
                  onClick={() => setSelectedCity(city)}
                  className={`px-4 py-2 rounded-[4px] text-xs font-medium tracking-wide whitespace-nowrap border transition-all cursor-pointer ${
                    selectedCity === city
                      ? 'bg-primary text-primary-foreground border-primary font-semibold shadow-xs'
                      : 'bg-background text-muted-foreground hover:text-foreground border-border hover:bg-accent'
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>

            {/* Hospitals Grid */}
            {loading ? (
              <div className="py-16 text-center text-xs text-muted-foreground space-y-2">
                <RefreshCw className="h-6 w-6 animate-spin mx-auto text-foreground" />
                <div>Loading live hospital directory from database...</div>
              </div>
            ) : filtered.length === 0 ? (
              <div className="py-16 text-center text-xs text-muted-foreground space-y-3">
                <p>No partner hospitals match your filter.</p>
                <button
                  onClick={() => {
                    setSearch('')
                    setSelectedCity('All')
                  }}
                  className="h-8 px-4 rounded-[4px] border border-border bg-background hover:bg-accent text-xs font-medium"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((hosp) => (
                  <div
                    key={hosp.id}
                    className="rounded-[8px] border border-border bg-card hover:shadow-layered transition-all flex flex-col justify-between overflow-hidden group"
                  >
                    <div>
                      {/* Image Header */}
                      <div className="relative h-48 w-full bg-muted overflow-hidden">
                        <img
                          src={hosp.image}
                          alt={hosp.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-3 left-3 flex items-center gap-1.5">
                          {hosp.accredited && (
                            <span className="px-2 py-0.5 rounded-[2px] bg-[#080808]/80 backdrop-blur-xs text-white text-[10px] font-mono font-medium flex items-center gap-1">
                              <ShieldCheck className="h-3 w-3 text-[#00d722]" />
                              NABH / JCI
                            </span>
                          )}
                          {hosp.featured && (
                            <span className="px-2 py-0.5 rounded-[2px] bg-amber-500 text-[#080808] text-[10px] font-mono font-semibold">
                              PREMIER
                            </span>
                          )}
                        </div>
                        <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded-[2px] bg-black/75 backdrop-blur-xs text-white text-[11px] font-mono flex items-center gap-1">
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                          <span>{hosp.rating}</span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6 space-y-3">
                        <div>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
                            <MapPin className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                            <span>{hosp.location}</span>
                          </div>
                          <h3 className="text-base font-semibold text-foreground leading-snug">
                            {hosp.name}
                          </h3>
                        </div>

                        <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                          {hosp.description}
                        </p>

                        {/* Specialties */}
                        <div className="pt-2">
                          <span className="text-[10px] font-mono text-muted-foreground uppercase">
                            Key Centers of Excellence:
                          </span>
                          <div className="flex flex-wrap gap-1.5 mt-1.5">
                            {(Array.isArray(hosp.specialities) ? hosp.specialities : []).slice(0, 4).map((s) => (
                              <span
                                key={s}
                                className="text-[10px] px-2 py-0.5 rounded-[2px] bg-muted border border-border text-foreground font-medium"
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 pt-0">
                      <div className="pt-4 border-t border-border flex items-center gap-2">
                        <Link
                          href={`/medical-inquiry?hospital=${encodeURIComponent(hosp.name)}`}
                          className="flex-1 h-9 rounded-[4px] bg-primary hover:bg-[#222222] text-primary-foreground font-medium text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <span>Get Hospital Quote</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>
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
