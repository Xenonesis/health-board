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
    await new Promise((r) => setTimeout(r, 1000))
    setStatus('success')
    setEmail('')
    setTimeout(() => setStatus('idle'), 4000)
  }

  return (
    <section className="py-16 lg:py-20 bg-[#FAF8F4] dark:bg-[#12100E] border-y border-[#EFECE6] dark:border-white/10">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-white dark:bg-[#1F1B16] rounded-3xl shadow-warm-card border border-[#EFECE6] dark:border-white/10 p-8 lg:p-12 relative overflow-hidden">
          <div className="relative grid lg:grid-cols-2 gap-8 items-center">
            {/* Left content */}
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F2EFE9] dark:bg-white/10 text-[#E85D42] dark:text-[#EB5A3C] text-[11px] font-mono font-bold uppercase tracking-wider mb-3 shadow-subtle">
                <Bell className="h-3.5 w-3.5" />
                WEEKLY ADVISORY
              </div>
              <h2 className="text-2xl lg:text-3xl font-bold text-[#1E1A14] dark:text-[#F4F0E8] mb-2.5 text-balance tracking-tight">
                Global Healthcare &amp; Cost Insights
              </h2>
              <p className="text-xs sm:text-sm text-[#6E675F] dark:text-[#A69E94] mb-5 leading-relaxed">
                Receive doctor editorial articles, hospital procedure comparisons, and transparent medical travel guides directly.
              </p>
              <div className="flex flex-wrap gap-4 text-xs text-[#6E675F] dark:text-[#A69E94]">
                <span className="flex items-center gap-1.5 font-medium">
                  <CheckCircle2 className="h-4 w-4 text-[#2D5A43]" />
                  Weekly surgical reviews
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <CheckCircle2 className="h-4 w-4 text-[#2D5A43]" />
                  Zero spam, unsubscribe anytime
                </span>
              </div>
            </div>

            {/* Right form */}
            <div>
              {status === 'success' ? (
                <div className="text-center py-6 animate-in fade-in zoom-in duration-300">
                  <div className="h-14 w-14 rounded-full bg-[#2D5A43]/10 flex items-center justify-center mx-auto mb-3 text-[#2D5A43]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="font-bold text-[#1E1A14] dark:text-[#F4F0E8] mb-1">Subscribed Successfully</h3>
                  <p className="text-xs text-[#6E675F] dark:text-[#A69E94]">
                    Thank you. Check your inbox for our latest healthcare edition.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#A69E94]" />
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); setStatus('idle') }}
                      placeholder="Enter your email address"
                      className="pl-11 h-12 rounded-full bg-[#FAF8F4] dark:bg-black/20 border-[#E4DFD7] dark:border-white/10 text-[#1E1A14] dark:text-[#F4F0E8] placeholder:text-[#A69E94] focus-visible:ring-2 focus-visible:ring-[#E85D42] text-xs font-medium"
                      required
                    />
                  </div>
                  {status === 'error' && (
                    <p className="text-xs text-red-500 pl-3">Please enter a valid email address.</p>
                  )}
                  <Button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full h-12 rounded-full bg-[#E85D42] hover:bg-[#DE5238] active:scale-[0.98] text-white font-bold text-xs shadow-coral transition-all"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Subscribing…
                      </>
                    ) : (
                      <>
                        Subscribe to Editorial
                        <Send className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                  <p className="text-[11px] text-center text-[#A69E94]">
                    We respect your privacy. No marketing calls or third-party sharing.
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
