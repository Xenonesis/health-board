'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  Sparkles,
  Send,
  ShieldCheck,
  CheckCircle2,
  Paperclip,
  ArrowRight,
} from 'lucide-react'

export function ContactForm() {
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

            {/* Secure Attachment Link */}
            <Link
              href="/medical-inquiry"
              className="group flex items-center justify-between gap-3 rounded-[8px] border border-dashed border-border bg-muted/30 hover:bg-muted/50 hover:border-primary/50 px-3.5 py-3 transition-all"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="h-8 w-8 rounded-[6px] bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Paperclip className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-foreground">
                    Need to send medical reports or scans?
                  </div>
                  <div className="text-[11px] text-muted-foreground">
                    Upload PDF, JPG or PNG attachments securely with our medical team
                  </div>
                </div>
              </div>
              <span className="text-xs font-semibold text-primary flex items-center gap-1 shrink-0 group-hover:translate-x-0.5 transition-transform">
                <span>Attach files</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>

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
  )
}
