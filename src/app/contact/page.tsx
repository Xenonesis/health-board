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

                {/* Direct Channel Cards with Glowing Hover Effects */}
                <div className="space-y-3.5">
                  <a
                    href="https://wa.me/919810147453?text=Hello%20MediserveIndia,%20I%20would%20like%20assistance%20with%20medical%20treatment%20in%20India."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-5 rounded-[12px] border border-border/80 bg-card hover:border-emerald-500/50 hover:bg-emerald-500/5 hover:shadow-[0_12px_28px_-8px_rgba(16,185,129,0.25)] hover:-translate-y-1 transition-all duration-300 flex items-start gap-4 group cursor-pointer relative overflow-hidden"
                  >
                    <div className="h-11 w-11 rounded-[8px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300 shadow-xs">
                      <MessageSquare className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          INSTANT WHATSAPP DESK
                        </span>
                        <span className="text-[10px] font-mono text-muted-foreground group-hover:text-emerald-600 dark:group-hover:text-emerald-400 font-semibold transition-colors">
                          &lt; 5 Min Reply →
                        </span>
                      </div>
                      <div className="text-base font-bold text-foreground mt-0.5 group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition-colors">
                        +91 981 014 7453
                      </div>
                      <div className="text-xs text-muted-foreground mt-0.5">
                        Fastest report reviews, second opinions &amp; doctor quotes
                      </div>
                    </div>
                  </a>

                  <a
                    href="tel:+919810147453"
                    className="p-5 rounded-[12px] border border-border/80 bg-card hover:border-sky-500/50 hover:bg-sky-500/5 hover:shadow-[0_12px_28px_-8px_rgba(2,132,199,0.25)] hover:-translate-y-1 transition-all duration-300 flex items-start gap-4 group cursor-pointer"
                  >
                    <div className="h-11 w-11 rounded-[8px] bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-sky-500 group-hover:text-white transition-all duration-300 shadow-xs">
                      <PhoneCall className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[10px] font-mono font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
                        24/7 CLINICAL HOTLINE
                      </div>
                      <div className="text-base font-bold text-foreground mt-0.5 group-hover:text-sky-700 dark:group-hover:text-sky-300 transition-colors">
                        +91 981 014 7453
                      </div>
                      <div className="text-xs text-muted-foreground mt-0.5">
                        English, Arabic, Russian &amp; French coordinators
                      </div>
                    </div>
                  </a>

                  <a
                    href="mailto:care@mediserveindia.com"
                    className="p-5 rounded-[12px] border border-border/80 bg-card hover:border-amber-500/50 hover:bg-amber-500/5 hover:shadow-[0_12px_28px_-8px_rgba(217,119,6,0.25)] hover:-translate-y-1 transition-all duration-300 flex items-start gap-4 group cursor-pointer"
                  >
                    <div className="h-11 w-11 rounded-[8px] bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-white transition-all duration-300 shadow-xs">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[10px] font-mono font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                        OFFICIAL CASE DOSSIER EMAIL
                      </div>
                      <div className="text-base font-bold text-foreground mt-0.5 group-hover:text-amber-700 dark:group-hover:text-amber-300 transition-colors">
                        care@mediserveindia.com
                      </div>
                      <div className="text-xs text-muted-foreground mt-0.5">
                        Send DICOM scans, MRIs, and biopsy reports securely
                      </div>
                    </div>
                  </a>

                  <div className="p-5 rounded-[12px] border border-border/80 bg-card space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold text-muted-foreground uppercase">
                      <Building2 className="h-4 w-4 text-primary" />
                      <span>PRIMARY COORDINATION HEADQUARTERS</span>
                    </div>
                    <div className="text-sm font-bold text-foreground">
                      Mediserve International Concierge Desk
                    </div>
                    <div className="text-xs text-muted-foreground leading-relaxed">
                      Sector 44, Institutional Area, Gurgaon, Delhi NCR - 122003, India
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive Contact Form with Double Bezel */}
              <div className="lg:col-span-7">
                <div className="p-8 sm:p-10 rounded-[14px] border border-border/80 bg-card shadow-layered relative overflow-hidden">
                  {/* Top Accent Gradient Bar */}
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500 via-primary to-sky-500" />

                  {submitted ? (
                    <div className="py-12 text-center space-y-4 animate-in fade-in zoom-in-95 duration-300">
                      <div className="h-14 w-14 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25 flex items-center justify-center mx-auto shadow-sm">
                        <CheckCircle2 className="h-7 w-7" />
                      </div>
                      <h3 className="text-xl font-bold text-foreground">
                        Inquiry Received Successfully
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
                        A senior international patient coordinator has been assigned to your case and will respond via email/WhatsApp in less than 2 hours.
                      </p>
                      <button
                        onClick={() => {
                          setSubmitted(false)
                          setFormData({ name: '', email: '', phone: '', country: '', message: '' })
                        }}
                        className="h-10 px-6 rounded-[6px] border border-border bg-card hover:bg-accent text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                      >
                        Send Another Message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <div className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold text-primary uppercase tracking-wider mb-1">
                          <Sparkles className="h-3 w-3" />
                          Direct Hospital Liaison
                        </div>
                        <h3 className="text-lg font-bold text-foreground">
                          Send an Inquiry to Medical Desk
                        </h3>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          Fill out the details below and attach notes if you already have a diagnosis or preferred hospital.
                        </p>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-foreground mb-1.5">
                            Your Full Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="John Doe"
                            className="w-full h-10 px-3 text-xs rounded-[6px] bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all shadow-xs"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-foreground mb-1.5">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="john@example.com"
                            className="w-full h-10 px-3 text-xs rounded-[6px] bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all shadow-xs"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-foreground mb-1.5">
                            Phone / WhatsApp Number *
                          </label>
                          <input
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="+1 (555) 000-0000"
                            className="w-full h-10 px-3 text-xs rounded-[6px] bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all font-mono shadow-xs"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-foreground mb-1.5">
                            Country of Residence *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.country}
                            onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                            placeholder="e.g. Kenya, UAE, UK, Nigeria"
                            className="w-full h-10 px-3 text-xs rounded-[6px] bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all shadow-xs"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-foreground mb-1.5">
                          Medical Condition / Message *
                        </label>
                        <textarea
                          rows={4}
                          required
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Describe your symptoms, surgery needed, or preferred hospital..."
                          className="w-full p-3 text-xs rounded-[6px] bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all shadow-xs"
                        />
                      </div>

                      <div className="pt-2">
                        <button
                          type="submit"
                          disabled={submitting}
                          className="group/btn w-full h-11 rounded-[6px] bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg cursor-pointer disabled:opacity-50"
                        >
                          <Send className="h-4 w-4 group-hover/btn:translate-x-0.5 transition-transform" />
                          <span>{submitting ? 'Sending to Medical Desk...' : 'Submit Inquiry to Case Manager'}</span>
                        </button>
                      </div>

                      <div className="text-[11px] text-muted-foreground text-center flex items-center justify-center gap-1.5 pt-2 font-mono">
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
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
