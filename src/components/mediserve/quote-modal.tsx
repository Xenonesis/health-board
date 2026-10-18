'use client'

import { useState, useEffect } from 'react'
import { X, ShieldCheck } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { useQuoteStore } from '@/lib/quote-store'
import { QuoteForm } from '@/components/mediserve/quote-form'
import { QuoteSuccess } from '@/components/mediserve/quote-success'

export function QuoteModal() {
  const { isOpen, prefillProcedure, closeModal } = useQuoteStore()
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
    procedure: '',
    message: '',
  })

  useEffect(() => {
    if (isOpen) {
      setSuccess(false)
    }
  }, [isOpen])

  const handleSubmit = async () => {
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
      <DialogContent showCloseButton={false} className="sm:max-w-xl max-h-[92vh] overflow-y-auto rounded-2xl bg-card border border-border p-6 sm:p-7 shadow-2xl">
        <DialogHeader className="space-y-0">
          <div className="flex items-start justify-between pb-4 border-b border-border/80">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0 shadow-xs">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <DialogTitle className="text-base sm:text-lg font-bold text-foreground tracking-tight">
                  Get a Free Hospital Quote
                </DialogTitle>
                <DialogDescription className="text-xs text-muted-foreground mt-0.5">
                  Verified doctor opinions and transparent estimates in &lt; 24 hours.
                </DialogDescription>
              </div>
            </div>
            <button
              type="button"
              onClick={closeModal}
              className="h-8 w-8 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/80 border border-transparent hover:border-border flex items-center justify-center transition-colors cursor-pointer shrink-0 -mr-1 -mt-1"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </DialogHeader>

        {success ? (
          <QuoteSuccess onClose={closeModal} />
        ) : (
          <QuoteForm
            form={form}
            submitting={submitting}
            prefillProcedure={prefillProcedure}
            onFormChange={setForm}
            onSubmit={handleSubmit}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}
