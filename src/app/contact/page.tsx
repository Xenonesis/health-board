'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  PhoneCall,
  Mail,
  MapPin,
  Clock,
  MessageSquare,
  ShieldCheck,
  Send,
  CheckCircle2,
  Globe2,
  Building2,
  Sparkles,
} from 'lucide-react'
import { TopBar } from '@/components/mediserve/top-bar'
import { Header } from '@/components/mediserve/header'
import { Footer } from '@/components/mediserve/footer'
import { StickyContact } from '@/components/mediserve/sticky-contact'
import { QuoteModal } from '@/components/mediserve/quote-modal'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
    message: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          country: formData.country,
          procedure: 'General Inquiry',
          message: formData.message,
        }),
      })
      if (res.ok) {
        setSubmitted(true)
      }
    } catch (err) {
      console.error(err)
    } finally {
      setSubmitting(false)
    }
  }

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
              {/* Left Column: Direct Communication Hubs */}
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold text-foreground tracking-tight">
                    Direct Case Manager Channels
                  </h2>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Direct access to clinical coordinators without call centers.
                  </p>
                </div>

                {/* Cards */}
                <div className="space-y-3">
                  <a
                    href="https://wa.me/919810147453?text=Hello%20MediserveIndia,%20I%20would%20like%20assistance%20with%20medical%20treatment%20in%20India."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-[8px] border border-border bg-card hover:border-emerald-500/40 hover:bg-emerald-500/5 transition-all flex items-start gap-4 group"
                  >
                    <div className="h-10 w-10 rounded-[4px] bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border border-emerald-500/20 flex items-center justify-center shrink-0">
                      <MessageSquare className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-mono font-medium text-emerald-800 dark:text-emerald-300">
                        INSTANT WHATSAPP DESK
                      </div>
                      <div className="text-sm font-semibold text-foreground mt-0.5">
                        +91 981 014 7453
                      </div>
                      <div className="text-[11px] text-muted-foreground mt-0.5">
                        Fastest report reviews &amp; doctor quotes
                      </div>
                    </div>
                  </a>

                  <a
                    href="tel:+919810147453"
                    className="p-4 rounded-[8px] border border-border bg-card hover:shadow-layered transition-all flex items-start gap-4 group"
                  >
                    <div className="h-10 w-10 rounded-[4px] bg-muted border border-border text-foreground flex items-center justify-center shrink-0">
                      <PhoneCall className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-mono font-medium text-muted-foreground">
                        24/7 CLINICAL HOTLINE
                      </div>
                      <div className="text-sm font-semibold text-foreground mt-0.5">
                        +91 981 014 7453
                      </div>
                      <div className="text-[11px] text-muted-foreground mt-0.5">
                        English, Arabic, &amp; French coordinators
                      </div>
                    </div>
                  </a>

                  <a
                    href="mailto:care@mediserveindia.com"
                    className="p-4 rounded-[8px] border border-border bg-card hover:shadow-layered transition-all flex items-start gap-4 group"
                  >
                    <div className="h-10 w-10 rounded-[4px] bg-muted border border-border text-foreground flex items-center justify-center shrink-0">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-mono font-medium text-muted-foreground">
                        OFFICIAL CASE EMAIL
                      </div>
                      <div className="text-sm font-semibold text-foreground mt-0.5">
                        care@mediserveindia.com
                      </div>
                      <div className="text-[11px] text-muted-foreground mt-0.5">
                        Send DICOM scans, MRIs, and biopsy reports
                      </div>
                    </div>
                  </a>

                  <div className="p-4 rounded-[8px] border border-border bg-card space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono font-medium text-muted-foreground">
                      <Building2 className="h-4 w-4" />
                      <span>PRIMARY COORDINATION HEADQUARTERS</span>
                    </div>
                    <div className="text-xs text-foreground font-medium">
                      Mediserve International Concierge Desk
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Sector 44, Institutional Area, Gurgaon, Delhi NCR - 122003, India
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive Contact Form */}
              <div className="lg:col-span-7">
                <div className="p-8 rounded-[8px] border border-border bg-card shadow-layered">
                  {submitted ? (
                    <div className="py-12 text-center space-y-4">
                      <div className="h-12 w-12 rounded-[4px] bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border border-emerald-500/20 flex items-center justify-center mx-auto">
                        <CheckCircle2 className="h-6 w-6" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground">
                        Inquiry Received Successfully
                      </h3>
                      <p className="text-xs text-muted-foreground max-w-md mx-auto leading-relaxed">
                        A senior international patient coordinator has been assigned to your case and will respond via email/WhatsApp in less than 2 hours.
                      </p>
                      <button
                        onClick={() => {
                          setSubmitted(false)
                          setFormData({ name: '', email: '', phone: '', country: '', message: '' })
                        }}
                        className="h-9 px-4 rounded-[4px] border border-border bg-background hover:bg-accent text-xs font-medium"
                      >
                        Send Another Message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <h3 className="text-base font-semibold text-foreground">
                          Send an Inquiry to Medical Desk
                        </h3>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          Fill out the details below and attach notes if you already have a diagnosis.
                        </p>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-foreground mb-1">
                            Your Full Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="John Doe"
                            className="w-full h-10 px-3 text-xs rounded-[4px] bg-background border border-border focus:border-foreground focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-foreground mb-1">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="john@example.com"
                            className="w-full h-10 px-3 text-xs rounded-[4px] bg-background border border-border focus:border-foreground focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-foreground mb-1">
                            Phone / WhatsApp Number *
                          </label>
                          <input
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="+1 (555) 000-0000"
                            className="w-full h-10 px-3 text-xs rounded-[4px] bg-background border border-border focus:border-foreground focus:outline-none font-mono"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-foreground mb-1">
                            Country of Residence *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.country}
                            onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                            placeholder="e.g. Kenya, UAE, UK, Nigeria"
                            className="w-full h-10 px-3 text-xs rounded-[4px] bg-background border border-border focus:border-foreground focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-foreground mb-1">
                          Medical Condition / Message *
                        </label>
                        <textarea
                          rows={4}
                          required
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Describe your symptoms, surgery needed, or preferred hospital..."
                          className="w-full p-3 text-xs rounded-[4px] bg-background border border-border focus:border-foreground focus:outline-none"
                        />
                      </div>

                      <div className="pt-2">
                        <button
                          type="submit"
                          disabled={submitting}
                          className="w-full h-10 rounded-[4px] bg-primary hover:bg-[#222222] text-primary-foreground font-medium text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
                        >
                          <Send className="h-3.5 w-3.5" />
                          <span>{submitting ? 'Sending to Medical Desk...' : 'Submit Inquiry to Case Manager'}</span>
                        </button>
                      </div>

                      <div className="text-[11px] text-muted-foreground text-center flex items-center justify-center gap-1.5 pt-2">
                        <ShieldCheck className="h-3.5 w-3.5 text-foreground" />
                        <span>HIPAA Compliant &amp; 100% Confidential Medical Review</span>
                      </div>
                    </form>
                  )}
                </div>
              </div>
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
