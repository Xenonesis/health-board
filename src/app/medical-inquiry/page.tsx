import type { Metadata } from 'next'
import { TopBar } from '@/components/lyfboat/top-bar'
import { Header } from '@/components/lyfboat/header'
import { Footer } from '@/components/lyfboat/footer'
import { StickyContact } from '@/components/lyfboat/sticky-contact'
import { MedicalInquiryContainer } from '@/components/medical-inquiry/medical-inquiry-container'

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
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] dark:bg-[#12100E] transition-colors">
      <TopBar />
      <Header />

      <main className="flex-1">
        <MedicalInquiryContainer />
      </main>

      <Footer />
      <StickyContact />
    </div>
  )
}
