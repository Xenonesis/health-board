import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronRight } from 'lucide-react'
import { getDoctorFullDetail } from '@/lib/doctor-utils'
import { TopBar } from '@/components/mediserve/top-bar'
import { Header } from '@/components/mediserve/header'
import { Footer } from '@/components/mediserve/footer'
import { StickyContact } from '@/components/mediserve/sticky-contact'
import { QuoteModal } from '@/components/mediserve/quote-modal'
import {
  DoctorHeroHeader,
  DoctorEditorialSection,
  DoctorClinicalSection,
  DoctorMssmSection,
  DoctorReviewWorkflow,
  DoctorSidebar,
} from '@/components/doctor-profile'
import { DoctorReviewForm } from './doctor-review-form'

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const detail = await getDoctorFullDetail(id)
  if (!detail) return { title: 'Doctor Profile | MediserveIndia', description: 'Consult with leading specialist doctors in India.' }

  const { doctor, profileExtra } = detail
  const titleName = profileExtra?.title || doctor.name
  const hospitalName = profileExtra?.hospitalLine || doctor.hospital

  return {
    title: `${titleName} - ${doctor.speciality} Specialist | MediserveIndia`,
    description:
      profileExtra?.mediserveView?.[0] ||
      `Consult with ${titleName}, senior ${doctor.speciality} specialist at ${hospitalName}. ${doctor.experience}+ years of experience.`,
    openGraph: {
      title: `${titleName} | ${doctor.speciality} at ${hospitalName}`,
      description: `${doctor.experience}+ years of clinical experience. Rating: ${doctor.rating}/5.0.`,
      images: [doctor.image],
      type: 'profile',
    },
  }
}

export default async function DoctorProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const detail = await getDoctorFullDetail(id)
  if (!detail) notFound()

  const { doctor, profileExtra, relatedDoctors, hospitalId } = detail

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <div className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-xl shadow-layered">
        <TopBar />
        <Header />
      </div>

      <main className="flex-1 pb-16">
        <div className="border-b border-border bg-[#fafafa] dark:bg-[#0c0c0c] py-3">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <nav className="flex items-center gap-2 text-xs text-muted-foreground" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
              <ChevronRight className="h-3 w-3" aria-hidden="true" />
              <Link href="/doctors" className="hover:text-foreground transition-colors">Doctors</Link>
              <ChevronRight className="h-3 w-3" aria-hidden="true" />
              <span className="hover:text-foreground cursor-default transition-colors">{doctor.speciality}</span>
              <ChevronRight className="h-3 w-3" aria-hidden="true" />
              <span className="font-medium text-foreground truncate max-w-[200px] sm:max-w-none">
                {profileExtra?.title || doctor.name}
              </span>
            </nav>
          </div>
        </div>

        <DoctorHeroHeader
          doctor={doctor}
          profileExtra={profileExtra}
          hospitalId={hospitalId}
        />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl mt-10">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-10">
              <DoctorEditorialSection doctor={doctor} profileExtra={profileExtra} />
              <DoctorClinicalSection doctor={doctor} profileExtra={profileExtra} />
              <DoctorMssmSection doctor={doctor} profileExtra={profileExtra} />
              <DoctorReviewWorkflow doctor={doctor} />
              <div id="request-review">
                <DoctorReviewForm doctor={doctor} />
              </div>
            </div>
            <DoctorSidebar
              doctor={doctor}
              profileExtra={profileExtra}
              relatedDoctors={relatedDoctors}
              hospitalId={hospitalId}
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
