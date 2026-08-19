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
    phone: '+91 ',
    country: 'India',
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
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto rounded-[8px] bg-card border border-border p-6 shadow-modal">
        <DialogHeader>
          <div className="flex items-center justify-between pb-3 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-[4px] bg-primary text-primary-foreground flex items-center justify-center">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <DialogTitle className="text-base font-semibold text-foreground">
                  Get a Free Hospital Quote
                </DialogTitle>
                <DialogDescription className="text-xs text-muted-foreground">
                  Verified doctor opinions and transparent estimates in &lt; 24 hours.
                </DialogDescription>
              </div>
            </div>
            <button
              onClick={closeModal}
              className="p-1 rounded-[4px] text-muted-foreground hover:text-foreground hover:bg-accent transition-colors cursor-pointer"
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
