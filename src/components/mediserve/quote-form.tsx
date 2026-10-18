'use client'

import Link from 'next/link'
import { Loader2, Send, ShieldCheck, Clock, BadgeCheck, Lock, FileText, ArrowRight } from 'lucide-react'

const procedureOptions = [
  'Total Knee Replacement (Robotic)',
  'Total Hip Replacement',
  'Spinal Fusion & Disc Surgery',
  'CABG Surgery (Heart Bypass)',
  'Heart Valve Replacement (TAVR)',
  'Coronary Angioplasty',
  'ASD / VSD Heart Device Closure',
  'Bone Marrow Transplant (BMT)',
  'Kidney Transplant (Live / ABOi)',
  'Liver Transplant',
  'CyberKnife Robotic Radiosurgery',
  'Proton Beam Therapy',
  'Brain Tumor & Neuro-Oncology',
  'Deep Brain Stimulation (DBS)',
  'Breast Cancer Treatment',
  'Lung & Thoracic Cancer Surgery',
  'IVF & Reproductive Medicine',
  'Bariatric & Metabolic Surgery',
  'Hair Transplant (FUE / Sapphire)',
  'Cosmetic & Plastic Surgery',
  'Doctor Consultation / Second Opinion',
  'Other / Not Sure',
]

const countryOptions = [
  'United States',
  'United Kingdom',
  'Canada',
  'Australia',
  'United Arab Emirates',
  'Saudi Arabia',
  'Oman',
  'Qatar',
  'Kuwait',
  'Bahrain',
  'Bangladesh',
  'Kenya',
  'Nigeria',
  'Ethiopia',
  'Tanzania',
  'Uganda',
  'Sudan',
  'Zambia',
  'South Africa',
  'Uzbekistan',
  'Turkmenistan',
  'Iraq',
  'Yemen',
  'India',
  'Other Country',
]

interface QuoteFormProps {
  form: {
    name: string
    email: string
    phone: string
    country: string
    procedure: string
    message: string
  }
  submitting: boolean
  prefillProcedure: string
  onFormChange: (form: QuoteFormProps['form']) => void
  onSubmit: () => void
}

export function QuoteForm({ form, submitting, prefillProcedure, onFormChange, onSubmit }: QuoteFormProps) {
  const set = (field: string, value: string) => {
    onFormChange({ ...form, [field]: value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit()
  }

  return (
    <div className="space-y-4">
      {/* Trust Guarantee Strip */}
      <div className="grid grid-cols-3 gap-2 p-3 bg-muted/40 dark:bg-muted/20 rounded-xl border border-border/80">
        <div className="flex flex-col items-center gap-1 text-center">
          <ShieldCheck className="h-4 w-4 text-emerald-500" />
          <span className="text-[11px] font-semibold text-foreground">100% Confidential</span>
          <span className="text-[10px] text-muted-foreground hidden sm:inline">HIPAA-Grade Care</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-center border-x border-border/60 px-1">
          <Clock className="h-4 w-4 text-primary" />
          <span className="text-[11px] font-semibold text-foreground">&lt; 24h Response</span>
          <span className="text-[10px] text-muted-foreground hidden sm:inline">Direct Surgeon Review</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-center">
          <BadgeCheck className="h-4 w-4 text-emerald-500" />
          <span className="text-[11px] font-semibold text-foreground">Zero Agency Fee</span>
          <span className="text-[10px] text-muted-foreground hidden sm:inline">Direct Hospital Pay</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="space-y-1.5">
            <label htmlFor="qf-name" className="text-xs font-semibold text-foreground">Full Name *</label>
            <input
              id="qf-name"
              required
              value={form.name}
              onChange={e => set('name', e.target.value)}
              className="w-full h-10 px-3.5 rounded-lg border border-border/80 bg-background text-xs font-normal text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all shadow-2xs"
              placeholder="e.g. John Doe or Fatima Ali"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="qf-phone" className="text-xs font-semibold text-foreground">WhatsApp / Phone *</label>
            <input
              id="qf-phone"
              required
              type="tel"
              value={form.phone}
              onChange={e => set('phone', e.target.value)}
              className="w-full h-10 px-3.5 rounded-lg border border-border/80 bg-background text-xs font-normal text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all shadow-2xs"
              placeholder="e.g. +1 555 0199 or +44..."
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="qf-email" className="text-xs font-semibold text-foreground">Email Address *</label>
          <input
            id="qf-email"
            required
            type="email"
            value={form.email}
            onChange={e => set('email', e.target.value)}
            className="w-full h-10 px-3.5 rounded-lg border border-border/80 bg-background text-xs font-normal text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all shadow-2xs"
            placeholder="patient@example.com"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="space-y-1.5">
            <label htmlFor="qf-country" className="text-xs font-semibold text-foreground">Home Country</label>
            <select
              id="qf-country"
              value={form.country}
              onChange={e => set('country', e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-border/80 bg-background text-xs font-normal text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all shadow-2xs cursor-pointer"
            >
              <option value="">Select Country</option>
              {countryOptions.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="qf-procedure" className="text-xs font-semibold text-foreground">Procedure / Speciality</label>
            <select
              id="qf-procedure"
              value={form.procedure || prefillProcedure}
              onChange={e => set('procedure', e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-border/80 bg-background text-xs font-normal text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all shadow-2xs cursor-pointer"
            >
              <option value="">Select Procedure</option>
              {procedureOptions.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="qf-message" className="text-xs font-semibold text-foreground">Brief Medical History / Diagnosis</label>
          <textarea
            id="qf-message"
            value={form.message}
            onChange={e => set('message', e.target.value)}
            rows={3}
            className="w-full px-3.5 py-2.5 rounded-lg border border-border/80 bg-background text-xs font-normal text-foreground resize-none placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all shadow-2xs"
            placeholder="Describe symptoms, diagnosed condition, previous surgeries, or question..."
          />
        </div>

        {/* Helper Callout for Diagnostic Reports & Scans */}
        <div className="flex items-center justify-between p-3 rounded-xl bg-primary/5 border border-primary/15 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <FileText className="h-4 w-4 text-primary shrink-0" />
            <span className="text-muted-foreground text-[11px] truncate">
              Have MRI, CT scans, or biopsy reports?
            </span>
          </div>
          <Link
            href="/medical-inquiry"
            className="text-primary hover:underline font-semibold text-[11px] whitespace-nowrap flex items-center gap-1 shrink-0 ml-2"
          >
            <span>Full Intake Portal</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full h-11 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs flex items-center justify-center gap-2 disabled:opacity-50 transition-all shadow-sm hover:shadow-md active:scale-[0.99] cursor-pointer"
        >
          {submitting ? (
            <><Loader2 className="h-4 w-4 animate-spin" /> <span>Submitting Case...</span></>
          ) : (
            <><Send className="h-3.5 w-3.5" /> <span>Request Free Hospital Quote</span></>
          )}
        </button>

        <p className="inline-flex items-center justify-center gap-1.5 w-full text-[11px] text-center text-muted-foreground leading-relaxed pt-1">
          <Lock className="h-3 w-3 text-emerald-500 shrink-0" />
          <span>100% confidential. Your records are evaluated strictly by licensed hospital medical boards.</span>
        </p>
      </form>
    </div>
  )
}
