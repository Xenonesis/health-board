import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronRight } from 'lucide-react'
import { getHospitalFullDetail } from '@/lib/hospital-utils'
import { TopBar } from '@/components/mediserve/top-bar'
import { Header } from '@/components/mediserve/header'
import { Footer } from '@/components/mediserve/footer'
import { StickyContact } from '@/components/mediserve/sticky-contact'
import { QuoteModal } from '@/components/mediserve/quote-modal'
import {
  HospitalHeroHeader,
  HospitalOverviewSection,
  HospitalSpecialtiesSection,
  HospitalFacilitiesSection,
  HospitalMviSection,
  HospitalDoctorsSection,
  HospitalSidebar,
} from '@/components/hospital-profile'
import { HospitalInquiryForm } from './hospital-inquiry-form'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const detail = await getHospitalFullDetail(id)

  if (!detail) {
    return {
      title: 'Hospital Profile | MediserveIndia',
      description: 'Explore JCI & NABH accredited partner hospitals in India.',
    }
  }

  const { hospital, profileExtra } = detail
  const mviText = profileExtra?.mvi?.score
    ? ` MVI Score: ${profileExtra.mvi.score.toFixed(1)}/100.`
    : ''

  return {
    title: `${hospital.name} - Facilities, Doctors & Cost Estimate | MediserveIndia`,
    description: `${hospital.name} in ${hospital.location}. ${hospital.description}${mviText} Request a free treatment plan and itemized hospital estimate.`,
    openGraph: {
      title: `${hospital.name} | ${hospital.location}`,
      description: `Rating: ${hospital.rating}/5.0 (${hospital.reviews} verified cases).${mviText}`,
      images: hospital.image ? [hospital.image] : [],
      type: 'website',
    },
  }
}

export default async function HospitalProfilePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const detail = await getHospitalFullDetail(id)

  if (!detail) {
    notFound()
  }

  const { hospital, profileExtra, doctors, reviews, relatedHospitals } = detail
  const cityParts = hospital.location.split(',').map((s) => s.trim()).filter(Boolean)
  const cityLabel = cityParts.length >= 2 ? cityParts[cityParts.length - 2] : cityParts[0] || 'India'

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <div className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-xl shadow-layered">
        <TopBar />
        <Header />
      </div>

      <main className="flex-1 pb-16">
        {/* Breadcrumb */}
        <div className="border-b border-border bg-[#fafafa] dark:bg-[#0c0c0c] py-3">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <nav className="flex items-center gap-2 text-xs text-muted-foreground">
              <Link href="/" className="hover:text-foreground transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3 w-3 shrink-0" />
              <Link href="/hospitals" className="hover:text-foreground transition-colors">
                Hospitals
              </Link>
              <ChevronRight className="h-3 w-3 shrink-0" />
              <Link
                href={`/hospitals?city=${encodeURIComponent(cityLabel)}`}
                className="hover:text-foreground transition-colors truncate max-w-[140px]"
              >
                {cityLabel}
              </Link>
              <ChevronRight className="h-3 w-3 shrink-0" />
              <span className="font-medium text-foreground truncate max-w-[220px] sm:max-w-none">
                {hospital.name}
              </span>
            </nav>
          </div>
        </div>

        <HospitalHeroHeader
          hospital={hospital}
          profileExtra={profileExtra}
          doctorCount={doctors.length}
        />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl mt-10">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-10">
              <HospitalOverviewSection
                hospital={hospital}
                profileExtra={profileExtra}
              />
              <HospitalSpecialtiesSection
                hospital={hospital}
                profileExtra={profileExtra}
              />
              <HospitalFacilitiesSection
                hospital={hospital}
                profileExtra={profileExtra}
              />
              <HospitalMviSection
                hospital={hospital}
                profileExtra={profileExtra}
              />
              <HospitalDoctorsSection
                hospital={hospital}
                doctors={doctors}
              />
              <div id="request-hospital-quote">
                <HospitalInquiryForm hospital={hospital} />
              </div>
            </div>

            <HospitalSidebar
              hospital={hospital}
              profileExtra={profileExtra}
              reviews={reviews}
              relatedHospitals={relatedHospitals}
            />
          </div>
        </div>
      </main>

      <Footer />
      <StickyContact />
      <QuoteModal />
    </div>
  )
}
