import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronRight } from 'lucide-react'
import { db } from '@/lib/db'
import type { Doctor } from '@/lib/types'
import { TopBar } from '@/components/mediserve/top-bar'
import { Header } from '@/components/mediserve/header'
import { Footer } from '@/components/mediserve/footer'
import { StickyContact } from '@/components/mediserve/sticky-contact'
import { QuoteModal } from '@/components/mediserve/quote-modal'
import {
  DoctorHeroHeader, DoctorBioSection, DoctorProceduresSection,
  DoctorReviewWorkflow, DoctorSidebar,
} from '@/components/doctor-profile'
import { DoctorReviewForm } from './doctor-review-form'

async function getDoctor(id: string): Promise<Doctor | null> {
  const doc = (await db.doctor.findUnique({ where: { id } })) as unknown as Doctor | null
  if (doc) return doc
  const all = (await db.doctor.findMany()) as unknown as Doctor[]
  const dec = decodeURIComponent(id).toLowerCase()
  const slug = id.toLowerCase()
  return all.find((d) => d.id === id || d.name.toLowerCase() === dec || d.name.toLowerCase().replace(/[^a-z0-9]/g, '-') === slug) || null
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const doctor = await getDoctor(id)
  if (!doctor) return { title: 'Doctor Profile | MediserveIndia', description: 'Consult with leading specialist doctors in India.' }

  return {
    title: `${doctor.name} - ${doctor.speciality} Specialist | MediserveIndia`,
    description: `Consult with ${doctor.name}, senior ${doctor.speciality} specialist at ${doctor.hospital}, ${doctor.location}. ${doctor.experience}+ years of experience. Request a free medical opinion and treatment cost estimate.`,
    openGraph: {
      title: `${doctor.name} | ${doctor.speciality} at ${doctor.hospital}`,
      description: `${doctor.experience}+ years of clinical experience. Rating: ${doctor.rating}/5.0 based on ${doctor.reviews} verified patient reviews.`,
      images: [doctor.image],
      type: 'profile',
    },
  }
}

export default async function DoctorProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const doctor = await getDoctor(id)
  if (!doctor) notFound()

  const allDoctors = (await db.doctor.findMany()) as unknown as Doctor[]
  const relatedDoctors = allDoctors
    .filter((d) => d.id !== doctor.id && (d.speciality === doctor.speciality || d.hospital === doctor.hospital))
    .slice(0, 3)

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <div className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-xl shadow-layered">
        <TopBar />
        <Header />
      </div>

      <main className="flex-1 pb-16">
        <div className="border-b border-border bg-[#fafafa] dark:bg-[#0c0c0c] py-3">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <nav className="flex items-center gap-2 text-xs text-muted-foreground">
              <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
              <ChevronRight className="h-3 w-3" />
              <Link href="/doctors" className="hover:text-foreground transition-colors">Doctors</Link>
              <ChevronRight className="h-3 w-3" />
              <span className="hover:text-foreground cursor-default transition-colors">{doctor.speciality}</span>
              <ChevronRight className="h-3 w-3" />
              <span className="font-medium text-foreground truncate max-w-[200px] sm:max-w-none">{doctor.name}</span>
            </nav>
          </div>
        </div>

        <DoctorHeroHeader doctor={doctor} />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl mt-10">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-10">
              <DoctorBioSection doctor={doctor} />
              <DoctorProceduresSection doctor={doctor} />
              <DoctorReviewWorkflow doctor={doctor} />
              <div id="request-review">
                <DoctorReviewForm doctor={doctor} />
              </div>
            </div>
            <DoctorSidebar doctor={doctor} relatedDoctors={relatedDoctors} />
          </div>
        </div>
      </main>

      <Footer />
      <StickyContact />
      <QuoteModal />
    </div>
  )
}
