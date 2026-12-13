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
import { HospitalExecutiveBento } from '@/components/hospital-profile/hospital-executive-bento'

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
      description: `Rating: ${hospital.rating}/5.0 based on online available patient feedbacks (${hospital.reviews} reviews).${mviText}`,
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

      <main className="flex-1">
        <div className="bg-[#0f172a] border-b border-white/10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-3">
            <nav className="flex items-center gap-2 text-xs text-slate-400" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3 w-3 shrink-0" aria-hidden="true" />
              <Link href="/hospitals" className="hover:text-white transition-colors">
                Hospitals
              </Link>
              <ChevronRight className="h-3 w-3 shrink-0" aria-hidden="true" />
              <Link
                href={`/hospitals?city=${encodeURIComponent(cityLabel)}`}
                className="hover:text-white transition-colors truncate max-w-[120px]"
              >
                {cityLabel}
              </Link>
              <ChevronRight className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span className="font-medium text-slate-200 truncate max-w-[200px] sm:max-w-none">
                {hospital.name}
              </span>
            </nav>
          </div>
        </div>

        <HospitalExecutiveBento
          hospital={hospital}
          profileExtra={profileExtra}
          doctors={doctors}
          reviews={reviews}
          relatedHospitals={relatedHospitals}
          cityLabel={cityLabel}
        />
      </main>

      <Footer />
      <StickyContact />
      <QuoteModal />
    </div>
  )
}
