'use client'

import { useState, useEffect } from 'react'
import { X, Heart } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { useQuoteStore } from '@/lib/quote-store'
import { QuoteForm } from '@/components/lyfboat/quote-form'
import { QuoteSuccess } from '@/components/lyfboat/quote-success'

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
