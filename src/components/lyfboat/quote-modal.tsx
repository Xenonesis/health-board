'use client'

import { useState, useEffect } from 'react'
import { X, Send, User, Mail, Phone, Globe, Heart, Loader2, CheckCircle2, ShieldCheck, Clock, BadgeCheck } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { useQuoteStore } from '@/lib/quote-store'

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

export function QuoteModal() {
  const { isOpen, prefillProcedure, closeModal } = useQuoteStore()
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '+91 ',  // India code pre-filled
    country: 'India',
    procedure: '',
    message: '',
  })

  useEffect(() => {
    if (isOpen) {
      setSuccess(false)
      setForm(f => ({ ...f, procedure: prefillProcedure }))
    }
  }, [isOpen, prefillProcedure])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (data.success) {
        setSuccess(true)
        setForm({ name: '', email: '', phone: '', country: '', procedure: '', message: '' })
      }
    } catch {
      // ignore
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && closeModal()}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto dark:bg-slate-900 dark:border dark:border-slate-700">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-sky-500 to-sky-600 flex items-center justify-center">
                <Heart className="h-5 w-5 text-white fill-white" />
              </div>
              <div>
                <DialogTitle className="text-lg font-bold text-slate-900 dark:text-white">Get a Free Quote</DialogTitle>
                <DialogDescription className="text-xs">
                  Receive expert opinion within 24 hours — it&apos;s free! Indian patients: EMI options available.
                </DialogDescription>
              </div>
            </div>
            <button
              onClick={closeModal}
              className="p-1 rounded-md text-slate-400 dark:text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </DialogHeader>

        {success ? (
          <div className="text-center py-8">
            <div className="mx-auto h-16 w-16 rounded-full bg-emerald-100 dark:bg-emerald-950/30 flex items-center justify-center mb-4">
              <CheckCircle2 className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Request Received!</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-6">
              Thank you for reaching out. Our medical advisory team will contact you within 24 hours
              with expert opinions and cost estimates.
            </p>
            <Button onClick={closeModal} className="bg-gradient-to-r from-sky-500 to-sky-600 text-white">
              Done
            </Button>
          </div>
        ) : (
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
                  <Label htmlFor="name" className="text-xs">Full Name *</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 dark:text-slate-500" />
                    <Input
                      id="name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="pl-9 h-10 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700"
                      placeholder="John Doe"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="phone" className="text-xs">Phone *</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 dark:text-slate-500" />
                    <Input
                      id="phone"
                      required
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="pl-9 h-10 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700"
                      placeholder="+1 234 567 890"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-xs">Email *</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 dark:text-slate-500" />
                  <Input
                    id="email"
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="pl-9 h-10 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="country" className="text-xs">Country</Label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 dark:text-slate-500 z-10" />
                    <select
                      id="country"
                      value={form.country}
                      onChange={(e) => setForm({ ...form, country: e.target.value })}
                      className="w-full h-10 pl-9 pr-3 rounded-md border border-input bg-background text-sm appearance-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700"
                    >
                      <option value="">Select Country</option>
                      {countryOptions.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="procedure" className="text-xs">Procedure</Label>
                  <select
                    id="procedure"
                    value={form.procedure}
                    onChange={(e) => setForm({ ...form, procedure: e.target.value })}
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
                <Label htmlFor="message" className="text-xs">Message / Medical Condition</Label>
                <Textarea
                  id="message"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={3}
                  className="resize-none text-sm dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700"
                  placeholder="Briefly describe your medical condition or question..."
                />
              </div>

              <Button
                type="submit"
                disabled={submitting}
                className="w-full h-11 bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 text-white font-semibold"
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Get Free Quote
                  </>
                )}
              </Button>

              <p className="text-[10px] text-center text-slate-400 dark:text-slate-500 leading-relaxed">
                By submitting, you agree to our Terms of Use and Privacy Policy.
                Your information is kept confidential and is never shared with third parties.
              </p>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
