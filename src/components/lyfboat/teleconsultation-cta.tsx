'use client'

import { Video, Phone, Clock, ShieldCheck, ArrowRight, Calendar, Globe } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useQuoteStore } from '@/lib/quote-store'

export function TeleconsultationCTA() {
  const { openModal } = useQuoteStore()

  return (
    <section id="teleconsultation" className="py-16 lg:py-20 bg-slate-900 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left - content */}
          <div className="text-white">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 text-xs font-semibold mb-4 border border-sky-500/30">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              LIVE NOW
            </div>
            <h2 className="text-2xl lg:text-4xl font-bold mb-4 text-balance">
              Get an Expert Medical Opinion{' '}
              <span className="bg-gradient-to-r from-sky-300 to-cyan-200 bg-clip-text text-transparent">
                From Home
              </span>
            </h2>
            <p className="text-slate-300 mb-6 max-w-lg text-balance">
              Book a live teleconsultation with India's top specialists — from anywhere in India or worldwide.
              Get a second opinion, treatment plan and cost estimate — all without traveling.
            </p>

            <div className="grid sm:grid-cols-2 gap-3 mb-6">
              {[
                { icon: Clock, label: 'Quick appointments within 24h' },
                { icon: ShieldCheck, label: 'Confidential & secure' },
                { icon: Globe, label: 'Multi-language support' },
                { icon: Video, label: 'HD video consultation' },
              ].map((feat) => (
                <div key={feat.label} className="flex items-center gap-2.5 text-sm text-slate-200">
                  <div className="h-8 w-8 rounded-lg bg-sky-500/20 flex items-center justify-center shrink-0">
                    <feat.icon className="h-4 w-4 text-sky-300" />
                  </div>
                  <span>{feat.label}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <Button
                onClick={() => openModal('Teleconsultation')}
                size="lg"
                className="bg-gradient-to-r from-sky-500 to-cyan-500 hover:from-sky-600 hover:to-cyan-600 text-white shadow-medical-lg"
              >
                <Video className="mr-2 h-5 w-5" />
                Book Teleconsultation
              </Button>
              <a href="tel:+919810147453">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-slate-600 text-white hover:bg-slate-800 hover:text-white"
                >
                  <Phone className="mr-2 h-4 w-4" />
                  Call Us
                </Button>
              </a>
            </div>
          </div>

          {/* Right - image / illustration */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10">
              <img
                src="/images/cta-teleconsultation.jpg"
                alt="Teleconsultation"
                className="w-full h-72 lg:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />

              {/* Floating cards */}
              <div className="absolute top-4 left-4 bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm rounded-xl p-3 shadow-lg flex items-center gap-2 animate-float">
                <div className="h-9 w-9 rounded-full bg-emerald-500 flex items-center justify-center">
                  <Video className="h-4 w-4 text-white" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">Dr. Online</div>
                  <div className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Available now
                  </div>
                </div>
              </div>

              <div className="absolute bottom-4 right-4 bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm rounded-xl p-3 shadow-lg">
                <div className="flex items-center gap-1.5 text-amber-500 mb-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className="text-sm">★</span>
                  ))}
                </div>
                <div className="text-xs font-semibold text-slate-900 dark:text-white">4.9/5 Rating</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">12,000+ consultations</div>
              </div>
            </div>

            {/* Decorative calendar */}
            <div className="absolute -bottom-4 -left-4 bg-white dark:bg-slate-800 rounded-xl p-3 shadow-xl hidden lg:flex items-center gap-2">
              <div className="h-9 w-9 rounded-lg bg-sky-100 dark:bg-sky-950/50 flex items-center justify-center">
                <Calendar className="h-4 w-4 text-sky-600" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-white">Free Expert Opinion</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Within 24 hours</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
