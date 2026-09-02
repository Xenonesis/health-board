'use client'

import React, { useState } from 'react'
import {
  ShieldCheck,
  Clock,
  Send,
  Loader2,
  CheckCircle2,
  User,
  Phone,
  Mail,
  Building2,
  Globe2,
  AlertCircle
} from 'lucide-react'

const SPECIALITIES = [
  'Cardiology & Heart Bypass (CABG)',
  'Orthopedics & Knee/Hip Replacement',
  'Oncology & Proton Beam / Cancer Care',
  'Liver or Kidney Organ Transplant',
  'Neurosurgery & Spine Surgery',
  'Robotic Surgery',
  'IVF & Fertility Treatment',
  'Bone Marrow Transplant',
  'Other Medical Treatment',
]

const POPULAR_COUNTRIES = [
  'India',
  'Bangladesh',
  'Nigeria',
  'Kenya',
  'United Arab Emirates',
  'United Kingdom',
  'United States',
  'Ethiopia',
  'Uganda',
  'Tanzania',
  'Oman',
  'Sudan',
  'Uzbekistan',
  'Other Country',
]

export function HeroContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    procedure: SPECIALITIES[0],
    country: 'India',
    message: '',
  })

  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [inquiryId, setInquiryId] = useState<string | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (error) setError(null)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!formData.name.trim()) {
      setError('Please enter your full name')
      return
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setError('Please provide a valid email address')
      return
    }
    if (!formData.phone.trim() || formData.phone.trim().length < 7) {
      setError('Please provide a valid phone number with country code')
      return
    }

    setSubmitting(true)
    setError(null)

    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          country: formData.country,
          procedure: formData.procedure,
          message: formData.message.trim(),
        }),
      })

      const data = await res.json()

      if (res.ok && data.success) {
        setSuccess(true)
        setInquiryId(data.id || null)
        setFormData({
          name: '',
          phone: '',
          email: '',
          procedure: SPECIALITIES[0],
          country: 'India',
          message: '',
        })
      } else {
        setError(data.error || 'Unable to submit your inquiry. Please try again.')
      }
    } catch {
      setError('Network error occurred. Please check your connection and try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (success) {
    return (
      <div className="w-full max-w-[430px] bg-[#050c18]/95 border border-[#d4af37]/40 backdrop-blur-2xl rounded-2xl p-6 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.75)] text-left relative overflow-hidden transition-all duration-300">
        <div className="absolute -top-16 -right-16 w-36 h-36 bg-emerald-500/15 rounded-full blur-2xl pointer-events-none" />

        <div className="flex flex-col items-center text-center py-4">
          <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 mb-4 shadow-[0_0_24px_rgba(16,185,129,0.3)]">
            <CheckCircle2 className="w-8 h-8 text-emerald-400 animate-in zoom-in-50 duration-300" />
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 mb-2">
            Inquiry Saved in Supabase
          </div>

          <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
            Inquiry Received Successfully!
          </h3>

          <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed max-w-sm">
            Thank you! Our senior medical coordinator and doctor panel will review your requirements and share an itemized treatment estimate on WhatsApp within 24 hours.
          </p>

          {inquiryId && (
            <div className="mt-3 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-[11px] font-mono text-slate-400">
              Reference ID: <span className="text-[#fae498] font-bold">{inquiryId}</span>
            </div>
          )}

          <div className="mt-6 pt-5 border-t border-slate-800/80 w-full flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => setSuccess(false)}
              className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
            >
              Submit Another Inquiry
            </button>
          </div>
        </div>

        {/* Bottom Trust Guarantee */}
        <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[10.5px] text-slate-400">
          <span className="flex items-center gap-1 text-slate-300">
            <ShieldCheck className="w-3.5 h-3.5 text-[#fae498]" />
            Direct Hospital Billing
          </span>
          <span className="text-[#fae498] font-medium">Zero Patient Fees</span>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full max-w-[420px] bg-[#050c18]/94 border border-[#d4af37]/35 backdrop-blur-2xl rounded-2xl p-4 sm:p-5 shadow-[0_20px_50px_rgba(0,0,0,0.75)] text-left relative overflow-hidden transition-all duration-300">
      {/* Subtle Warm Luxury Glow */}
      <div className="absolute -top-14 -right-14 w-32 h-32 bg-[#d4af37]/15 rounded-full blur-2xl pointer-events-none" />

      {/* Form Top Badge & Response SLA */}
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold tracking-wider uppercase bg-[#d4af37]/15 text-[#fae498] border border-[#d4af37]/30">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Free Medical Inquiry
        </span>
        <span className="text-[11px] text-slate-300 flex items-center gap-1">
          <Clock className="w-3 h-3 text-[#e5a83b]" />
          &lt; 24h Doctor Opinion
        </span>
      </div>

      {/* Headline & Subtitle */}
      <div className="mb-4">
        <h3 className="text-base sm:text-lg font-bold text-white tracking-tight leading-snug">
          Get Free Hospital &amp; Cost Estimate
        </h3>
        <p className="text-[11.5px] text-slate-300 leading-relaxed mt-0.5">
          Connect with India&apos;s leading surgeons. Direct billing with 0% markups.
        </p>
      </div>

      {/* Error notification if any */}
      {error && (
        <div className="mb-3 p-2.5 rounded-lg bg-rose-950/60 border border-rose-500/40 text-rose-200 text-xs flex items-center gap-2 animate-in fade-in-50">
          <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
          <span>{error}</span>
        </div>
      )}

      {/* Main Intake Form */}
      <form onSubmit={handleSubmit} className="space-y-2">
        {/* Full Name */}
        <div>
          <label htmlFor="hero-name" className="sr-only">
            Patient Full Name
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <User className="w-3.5 h-3.5 text-slate-400" />
            </div>
            <input
              id="hero-name"
              name="name"
              type="text"
              required
              className="w-full pl-8 pr-3 py-1.5 bg-[#091426]/90 border border-slate-700/80 focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] text-white text-xs rounded-xl placeholder:text-slate-500 transition-all outline-hidden"
              onChange={handleChange}
              placeholder="Patient Full Name *"
              className="w-full pl-9 pr-3 py-2 bg-[#091426]/90 border border-slate-700/80 focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] text-white text-xs sm:text-[13px] rounded-xl placeholder:text-slate-500 transition-all outline-hidden"
            />
          </div>
        </div>

        {/* WhatsApp / Phone & Email Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div>
            <label htmlFor="hero-phone" className="sr-only">
              Phone Number
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
              </div>
              <input
                id="hero-phone"
                name="phone"
                type="tel"
                className="w-full pl-8 pr-3 py-1.5 bg-[#091426]/90 border border-slate-700/80 focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] text-white text-xs rounded-xl placeholder:text-slate-500 transition-all outline-hidden"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone / WhatsApp *"
                className="w-full pl-9 pr-3 py-2 bg-[#091426]/90 border border-slate-700/80 focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] text-white text-xs sm:text-[13px] rounded-xl placeholder:text-slate-500 transition-all outline-hidden"
              />
            </div>
          </div>

          <div>
            <label htmlFor="hero-email" className="sr-only">
              Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
              </div>
              <input
                id="hero-email"
                name="email"
                type="email"
                required
                className="w-full pl-8 pr-3 py-1.5 bg-[#091426]/90 border border-slate-700/80 focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] text-white text-xs rounded-xl placeholder:text-slate-500 transition-all outline-hidden"
                onChange={handleChange}
                placeholder="Email Address *"
                className="w-full pl-9 pr-3 py-2 bg-[#091426]/90 border border-slate-700/80 focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] text-white text-xs sm:text-[13px] rounded-xl placeholder:text-slate-500 transition-all outline-hidden"
              />
            </div>
          </div>
        </div>

        {/* Procedure Speciality & Country Selection Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div>
            <label htmlFor="hero-procedure" className="sr-only">
              Speciality / Treatment
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Building2 className="w-3.5 h-3.5 text-slate-400" />
              </div>
              <select
                id="hero-procedure"
                name="procedure"
                value={formData.procedure}
                onChange={handleChange}
                className="w-full pl-8 pr-2 py-1.5 bg-[#091426]/90 border border-slate-700/80 focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] text-white text-[11.5px] rounded-xl transition-all outline-hidden truncate"
              >
                {SPECIALITIES.map((spec) => (
                  <option key={spec} value={spec} className="bg-[#050c18] text-white text-xs py-1">
                    {spec}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="hero-country" className="sr-only">
              Country of Residence
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Globe2 className="w-3.5 h-3.5 text-slate-400" />
              </div>
              <select
                id="hero-country"
                name="country"
                value={formData.country}
                onChange={handleChange}
                className="w-full pl-8 pr-2 py-1.5 bg-[#091426]/90 border border-slate-700/80 focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] text-white text-[11.5px] rounded-xl transition-all outline-hidden truncate"
              >
                {POPULAR_COUNTRIES.map((c) => (
                  <option key={c} value={c} className="bg-[#050c18] text-white text-xs py-1">
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Short Medical Note / Diagnosis */}
        <div>
          <label htmlFor="hero-message" className="sr-only">
            Medical Concern / Condition
          </label>
          <textarea
            id="hero-message"
            name="message"
            rows={2}
            value={formData.message}
            onChange={handleChange}
            placeholder="Describe medical diagnosis or questions (optional)..."
            className="w-full px-3 py-1.5 bg-[#091426]/90 border border-slate-700/80 focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] text-white text-xs rounded-xl placeholder:text-slate-500 transition-all outline-hidden resize-none"
          />
        </div>

        {/* High-Converting CTA Submit Button */}
        <button
          id="hero-submit-button"
          type="submit"
          disabled={submitting}
          className="w-full py-2.5 px-5 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#fae498] to-[#d4af37] hover:brightness-110 active:scale-[0.99] text-[#050b14] font-bold text-xs sm:text-[13px] tracking-wide transition-all shadow-[0_4px_16px_rgba(212,175,55,0.35)] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed mt-1"
        >
          {submitting ? (
            <div className="flex items-center gap-2 pointer-events-none">
              <Loader2 className="w-4 h-4 animate-spin text-[#050b14]" />
              <span>Saving to Medical Panel...</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 pointer-events-none">
              <span>Get Free Treatment Quote</span>
              <Send className="w-3.5 h-3.5 text-[#050b14]" />
            </div>
          )}
        </button>
      </form>

      {/* Direct Hospital Billing & Patient Proof Bar (Preserves Image #1 Stats) */}
      <div className="mt-3.5 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-300">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-[#fae498]" />
          <span className="text-white font-medium">Direct Hospital Billing</span>
          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
        </div>
        <div className="flex items-center gap-2 text-[10.5px] text-slate-400">
          <span className="text-[#fae498] font-semibold">12,500+ Patients</span>
          <span>·</span>
          <span>45+ Countries</span>
        </div>
      </div>
    </div>
  )
}
