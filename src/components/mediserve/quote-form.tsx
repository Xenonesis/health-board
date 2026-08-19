'use client'

import { Loader2, Send, ShieldCheck, Clock, BadgeCheck } from 'lucide-react'

const procedureOptions = [
  'Knee Replacement', 'Hip Replacement', 'CABG Surgery (Heart Bypass)', 'Coronary Angioplasty',
  'Bone Marrow Transplant', 'Kidney Transplant', 'Liver Transplant', 'Hair Transplant',
  'Brain Tumor Surgery', 'Spinal Fusion Surgery', 'Breast Cancer Treatment', 'Lung Cancer Treatment',
  'Gastric Bypass Surgery', 'Sleeve Gastrectomy', 'Proton Beam Therapy',
  'Teleconsultation', 'Other / Not Sure',
]

const countryOptions = [
  'India', 'Bangladesh', 'Nigeria', 'Kenya', 'Ethiopia', 'Uganda', 'Tanzania',
  'Sudan', 'Turkey', 'Thailand', 'UAE', 'Spain', 'United Kingdom', 'United States',
  'Uzbekistan', 'Zambia', 'Other',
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
      {/* Trust badges (4px geometry) */}
      <div className="grid grid-cols-3 gap-2 p-3 bg-muted rounded-[4px] border border-border">
        {[
          { icon: ShieldCheck, label: 'Confidential' },
          { icon: Clock, label: '< 24h Response' },
          { icon: BadgeCheck, label: 'Zero Agency Fee' },
        ].map((b) => (
          <div key={b.label} className="flex flex-col items-center gap-1 text-center">
            <b.icon className="h-4 w-4 text-foreground" />
            <span className="text-[10px] font-mono font-medium text-foreground">{b.label}</span>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label htmlFor="qf-name" className="text-xs font-medium text-foreground">Full Name *</label>
            <input
              id="qf-name"
              required
              value={form.name}
              onChange={e => set('name', e.target.value)}
              className="w-full h-10 px-3 rounded-[4px] border border-border bg-background text-xs font-normal text-foreground focus:outline-none focus:ring-1 focus:ring-foreground"
              placeholder="Full name"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="qf-phone" className="text-xs font-medium text-foreground">WhatsApp / Phone *</label>
            <input
              id="qf-phone"
              required
              type="tel"
              value={form.phone}
              onChange={e => set('phone', e.target.value)}
              className="w-full h-10 px-3 rounded-[4px] border border-border bg-background text-xs font-normal text-foreground focus:outline-none focus:ring-1 focus:ring-foreground"
              placeholder="+1 234 567 890"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label htmlFor="qf-email" className="text-xs font-medium text-foreground">Email Address *</label>
          <input
            id="qf-email"
            required
            type="email"
            value={form.email}
            onChange={e => set('email', e.target.value)}
            className="w-full h-10 px-3 rounded-[4px] border border-border bg-background text-xs font-normal text-foreground focus:outline-none focus:ring-1 focus:ring-foreground"
            placeholder="patient@example.com"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label htmlFor="qf-country" className="text-xs font-medium text-foreground">Country</label>
            <select
              id="qf-country"
              value={form.country}
              onChange={e => set('country', e.target.value)}
              className="w-full h-10 px-3 rounded-[4px] border border-border bg-background text-xs font-normal text-foreground focus:outline-none focus:ring-1 focus:ring-foreground"
            >
              <option value="">Select Country</option>
              {countryOptions.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label htmlFor="qf-procedure" className="text-xs font-medium text-foreground">Procedure</label>
            <select
              id="qf-procedure"
              value={form.procedure || prefillProcedure}
              onChange={e => set('procedure', e.target.value)}
              className="w-full h-10 px-3 rounded-[4px] border border-border bg-background text-xs font-normal text-foreground focus:outline-none focus:ring-1 focus:ring-foreground"
            >
              <option value="">Select Procedure</option>
              {procedureOptions.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-1">
          <label htmlFor="qf-message" className="text-xs font-medium text-foreground">Brief Medical History / Diagnosis</label>
          <textarea
            id="qf-message"
            value={form.message}
            onChange={e => set('message', e.target.value)}
            rows={3}
            className="w-full px-3 py-2 rounded-[4px] border border-border bg-background text-xs font-normal text-foreground resize-none focus:outline-none focus:ring-1 focus:ring-foreground"
            placeholder="Describe symptoms, diagnosed condition, or question..."
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full h-11 rounded-[4px] bg-primary hover:bg-[#222222] text-primary-foreground font-medium text-xs flex items-center justify-center disabled:opacity-50 transition-colors cursor-pointer"
        >
          {submitting ? (
            <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting Case...</>
          ) : (
            <><Send className="mr-2 h-3.5 w-3.5" /> Request Free Hospital Quote</>
          )}
        </button>

        <p className="text-[11px] text-center text-muted-foreground leading-relaxed">
          100% confidential. Your records are evaluated strictly by licensed hospital medical boards.
        </p>
      </form>
    </div>
  )
}
