import type { Metadata } from 'next'
import { Suspense } from 'react'
import { TopBar } from '@/components/mediserve/top-bar'
import { Header } from '@/components/mediserve/header'
import { Footer } from '@/components/mediserve/footer'
import { StickyContact } from '@/components/mediserve/sticky-contact'
import { MedicalInquiryContainer } from '@/components/medical-inquiry/medical-inquiry-container'
import { Loader2 } from 'lucide-react'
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
      'Submit your medical requirements and reports. Receive personalized hospital opinions and WhatsApp coordination within 24 hours.',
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

      <main className="flex-1">
        <Suspense
          fallback={
            <div className="py-20 text-center flex flex-col items-center justify-center gap-2 text-xs text-muted-foreground">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
              <span>Loading medical inquiry portal...</span>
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
