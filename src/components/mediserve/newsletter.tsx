'use client'

import { useState } from 'react'
import { Mail, Send, CheckCircle2, Loader2, Bell } from 'lucide-react'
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
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      })
      if (res.ok) {
        setStatus('success')
        setEmail('')
        setTimeout(() => setStatus('idle'), 4000)
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="py-20 lg:py-28 bg-background border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-card rounded-[8px] border border-border p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Left content */}
            <div>
              <div className="inline-flex items-center gap-1.5 mb-3">
                <Bell className="h-3.5 w-3.5 text-foreground" />
                <span className="eyebrow-uppercase text-[#5a5a5a] dark:text-[#a3a3a3]">
                  WEEKLY ADVISORY
                </span>
              </div>
              <h2 className="font-display-md text-foreground mb-2.5 text-balance">
                Global Healthcare &amp; Cost Insights
              </h2>
              <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                Receive doctor editorial articles, hospital procedure comparisons, and transparent medical travel guides directly.
              </p>
              <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5 font-medium">
                  <CheckCircle2 className="h-3.5 w-3.5 text-foreground" />
                  Weekly surgical reviews
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <CheckCircle2 className="h-3.5 w-3.5 text-foreground" />
                  Zero spam, unsubscribe anytime
                </span>
              </div>
            </div>

            {/* Right form (4px geometry) */}
            <div>
              {status === 'success' ? (
                <div className="text-center py-6 animate-in fade-in duration-200">
                  <div className="h-12 w-12 rounded-[4px] bg-muted flex items-center justify-center mx-auto mb-3 text-foreground">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1 text-base">Subscribed Successfully</h3>
                  <p className="text-xs text-muted-foreground">
                    Thank you. Check your inbox for our latest healthcare edition.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); setStatus('idle') }}
                      placeholder="Enter your email address"
                      className="pl-10 h-11 rounded-[4px] bg-background border-border text-foreground placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-foreground text-xs font-normal"
                      required
                    />
                  </div>
                  {status === 'error' && (
                    <p className="text-xs text-red-500 pl-1">Please enter a valid email address.</p>
                  )}
                  <Button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full h-11 rounded-[4px] bg-primary hover:bg-[#222222] text-primary-foreground font-medium text-xs transition-colors cursor-pointer"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Subscribing…
                      </>
                    ) : (
                      <>
                        <span>Subscribe to Editorial</span>
                        <Send className="ml-2 h-3.5 w-3.5" />
                      </>
                    )}
                  </Button>
                  <p className="text-[11px] text-center text-muted-foreground">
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
