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
    <>
      {/* Trust badges */}
      <div className="grid grid-cols-3 gap-2 mb-5 p-3 bg-sky-50 dark:bg-sky-950/30 rounded-lg">
        {[
          { icon: ShieldCheck, label: 'Confidential' },
          { icon: Clock, label: '24h Response' },
          { icon: BadgeCheck, label: 'Free Service' },
        ].map((b) => (
          <div key={b.label} className="flex flex-col items-center gap-1 text-center">
            <b.icon className="h-4 w-4 text-sky-600 dark:text-sky-400" />
            <span className="text-[10px] font-medium text-slate-600 dark:text-slate-300">{b.label}</span>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label htmlFor="qf-name" className="text-xs">Full Name *</label>
            <input
              id="qf-name"
              required
              value={form.name}
              onChange={e => set('name', e.target.value)}
              className="w-full h-10 px-3 pl-9 rounded-md border border-input bg-background text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700"
              placeholder="John Doe"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="qf-phone" className="text-xs">Phone *</label>
            <input
              id="qf-phone"
              required
              type="tel"
              value={form.phone}
              onChange={e => set('phone', e.target.value)}
              className="w-full h-10 px-3 pl-9 rounded-md border border-input bg-background text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700"
              placeholder="+1 234 567 890"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="qf-email" className="text-xs">Email *</label>
          <input
            id="qf-email"
            required
            type="email"
            value={form.email}
            onChange={e => set('email', e.target.value)}
            className="w-full h-10 px-3 pl-9 rounded-md border border-input bg-background text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700"
            placeholder="you@example.com"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label htmlFor="qf-country" className="text-xs">Country</label>
            <select
              id="qf-country"
              value={form.country}
              onChange={e => set('country', e.target.value)}
              className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm appearance-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700"
            >
              <option value="">Select Country</option>
              {countryOptions.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="qf-procedure" className="text-xs">Procedure</label>
            <select
              id="qf-procedure"
              value={form.procedure || prefillProcedure}
              onChange={e => set('procedure', e.target.value)}
              className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm appearance-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700"
            >
              <option value="">Select Procedure</option>
              {procedureOptions.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="qf-message" className="text-xs">Message / Medical Condition</label>
          <textarea
            id="qf-message"
            value={form.message}
            onChange={e => set('message', e.target.value)}
            rows={3}
            className="w-full px-3 py-2 rounded-md border border-input bg-background text-sm resize-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700"
            placeholder="Briefly describe your medical condition or question..."
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full h-11 rounded-md bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 text-white font-semibold flex items-center justify-center disabled:opacity-50"
        >
          {submitting ? (
            <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting...</>
          ) : (
            <><Send className="mr-2 h-4 w-4" /> Get Free Quote</>
          )}
        </button>

        <p className="text-[10px] text-center text-slate-400 dark:text-slate-500 leading-relaxed">
          By submitting, you agree to our Terms of Use and Privacy Policy.
          Your information is kept confidential and is never shared with third parties.
        </p>
      </form>
    </>
  )
}
