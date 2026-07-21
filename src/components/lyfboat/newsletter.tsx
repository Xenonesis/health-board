'use client'

import { useState } from 'react'
import { Mail, Send, CheckCircle2, Loader2, Bell, Gift } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !email.includes('@')) {
      setStatus('error')
      return
    }
    setStatus('loading')
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1200))
    setStatus('success')
    setEmail('')
    setTimeout(() => setStatus('idle'), 4000)
  }

  return (
    <section className="py-12 lg:py-16 bg-gradient-to-br from-sky-50 to-cyan-50 dark:from-slate-900 dark:to-slate-950 border-y border-slate-100 dark:border-slate-800">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-800 p-6 lg:p-10 relative overflow-hidden">
          {/* Decorative */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-sky-100 dark:bg-sky-950/40 rounded-full blur-2xl" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-cyan-100 dark:bg-cyan-950/30 rounded-full blur-2xl" />

          <div className="relative grid lg:grid-cols-2 gap-8 items-center">
            {/* Left content */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300 text-xs font-semibold mb-3">
                <Bell className="h-3.5 w-3.5" />
                STAY UPDATED
              </div>
              <h2 className="text-xl lg:text-2xl font-bold text-slate-900 dark:text-white mb-2 text-balance">
                Get Health Tips & Treatment Updates
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
                Subscribe to our newsletter for expert medical insights, cost guides, and exclusive patient offers.
              </p>
              <div className="flex flex-wrap gap-4 text-xs text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                  Weekly health insights
                </span>
                <span className="flex items-center gap-1.5">
                  <Gift className="h-3.5 w-3.5 text-amber-500" />
                  Exclusive subscriber offers
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                  No spam, unsubscribe anytime
                </span>
              </div>
            </div>

            {/* Right form */}
            <div>
              {status === 'success' ? (
                <div className="text-center py-6 animate-in fade-in zoom-in duration-300">
                  <div className="h-14 w-14 rounded-full bg-emerald-100 dark:bg-emerald-950/40 flex items-center justify-center mx-auto mb-3">
                    <CheckCircle2 className="h-7 w-7 text-emerald-600" />
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white mb-1">Subscribed!</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Thank you for subscribing. Check your inbox for a confirmation.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); setStatus('idle') }}
                      placeholder="Enter your email address"
                      className="pl-10 h-12 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100"
                      required
                    />
                  </div>
                  {status === 'error' && (
                    <p className="text-xs text-red-500">Please enter a valid email address.</p>
                  )}
                  <Button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full h-12 bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 text-white font-semibold shadow-medical"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Subscribing...
                      </>
                    ) : (
                      <>
                        Subscribe Now
                        <Send className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                  <p className="text-[10px] text-center text-slate-400">
                    By subscribing, you agree to our Privacy Policy and Terms of Use.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
