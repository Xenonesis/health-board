import type { Metadata } from 'next'
import { Suspense } from 'react'
import { TopBar } from '@/components/mediserve/top-bar'
import { Header } from '@/components/mediserve/header'
import { Footer } from '@/components/mediserve/footer'
import { StickyContact } from '@/components/mediserve/sticky-contact'
import { MedicalInquiryContainer } from '@/components/medical-inquiry/medical-inquiry-container'
import { Skeleton } from '@/components/ui/skeleton'
export const metadata: Metadata = {
  title: 'Get Medical Assistance in India | MediserveIndia Patient Intake',
  description:
    'Submit your medical inquiry and documents for free medical opinion, treatment cost estimates, and 24/7 patient coordination from top accredited hospitals in India.',
  keywords: [
    'medical inquiry India',
    'medical tourism assistance',
    'hospital cost quote India',
    'doctor opinion India',
    'patient intake form',
  ],
  openGraph: {
    title: 'Get Medical Assistance in India | MediserveIndia',
    description:
      'Submit your medical requirements and reports. Receive personalized hospital opinions and WhatsApp coordination within 48 hours.',
    type: 'website',
  },
}

export default function MedicalInquiryPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <div className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-xl shadow-layered">
        <TopBar />
        <Header />
      </div>

      <main id="main-content" className="flex-1">
        <Suspense
          fallback={
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6" aria-busy="true" aria-label="Loading medical inquiry form">
              <Skeleton className="h-8 w-64" />
              <Skeleton className="h-3 w-full max-w-md" />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8 rounded-[10px] border border-border bg-card p-6 space-y-4">
                  <Skeleton className="h-11 w-full" />
                  <Skeleton className="h-11 w-full" />
                  <Skeleton className="h-24 w-full" />
                  <Skeleton className="h-11 w-44" />
                </div>
                <div className="lg:col-span-4 rounded-[10px] border border-border bg-card p-6 space-y-3">
                  <Skeleton className="h-5 w-40" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                </div>
              </div>
            </div>
          }
        >
          <MedicalInquiryContainer />
        </Suspense>
      </main>

      <Footer />
      <StickyContact />
    </div>
  )
}
