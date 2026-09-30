import React from 'react'
import { PhoneCall } from 'lucide-react'
import { TopBar } from '@/components/mediserve/top-bar'
import { Header } from '@/components/mediserve/header'
import { Footer } from '@/components/mediserve/footer'
import { StickyContact } from '@/components/mediserve/sticky-contact'
import { QuoteModal } from '@/components/mediserve/quote-modal'
import { ContactChannels } from '@/components/contact/contact-channels'
import { ContactForm } from '@/components/contact/contact-form'

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      {/* Fixed Sticky Navigation */}
      <div className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-xl shadow-layered">
        <TopBar />
        <Header />
      </div>

      <main className="flex-1">
        {/* Hero Header */}
        <section className="py-14 md:py-20 border-b border-border bg-[#fafafa] dark:bg-[#0c0c0c]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] bg-muted border border-border text-xs font-mono font-medium text-foreground">
              <PhoneCall className="h-3.5 w-3.5 text-foreground" />
              <span>24/7 INTERNATIONAL PATIENT HELPDESK</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground tracking-tight">
              Get in Touch with Our Medical Coordination Team
            </h1>

            <p className="text-muted-foreground text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
              Have questions regarding hospital accreditation, doctor credentials, medical visas, or surgery packages? Our senior case managers are available 24/7.
            </p>
          </div>
        </section>

        {/* Contact Grid & Form */}
        <section className="py-12 md:py-16 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
            <div className="grid lg:grid-cols-12 gap-10">
              <ContactChannels />
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <StickyContact />
      <QuoteModal />
    </div>
  )
}
