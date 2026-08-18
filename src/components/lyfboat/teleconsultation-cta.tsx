'use client'

import { Video, Phone, Clock, ShieldCheck, ArrowRight, Calendar, Globe, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function TeleconsultationCTA() {
  return (
    <section id="teleconsultation" className="py-16 lg:py-24 bg-[#1E1A14] text-white relative overflow-hidden border-b border-white/10">
      {/* Decorative warm glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#E85D42]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#2D5A43]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - content */}
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-white text-xs font-mono font-bold tracking-wider uppercase mb-5 border border-white/10 shadow-subtle">
              <span className="h-2 w-2 rounded-full bg-[#E85D42] animate-pulse" />
              DIRECT DOCTOR ACCESS
            </div>
            <h2 className="text-2xl lg:text-5xl font-bold tracking-tight mb-5 text-balance leading-tight">
              Get an Expert Medical Opinion{' '}
              <span className="text-[#FEF08A]">Before You Fly</span>
            </h2>
            <p className="text-[#A69E94] mb-8 max-w-lg text-sm sm:text-base leading-relaxed text-balance">
              Consult directly with India&apos;s leading surgeons. Receive comprehensive evaluation of your medical reports, estimated surgery costs, and recovery timeline from the comfort of your home.
            </p>

            <div className="grid sm:grid-cols-2 gap-3.5 mb-8">
              {[
                { icon: Clock, label: 'Comprehensive opinion within 24–48h' },
                { icon: ShieldCheck, label: 'HIPAA & NABH compliant privacy' },
                { icon: Globe, label: 'Arabic, French & Russian translators' },
                { icon: Video, label: 'HD specialist teleconsultations' },
              ].map((feat) => (
                <div key={feat.label} className="flex items-center gap-3 text-xs text-[#F4F0E8]">
                  <div className="h-8 w-8 rounded-xl bg-white/10 flex items-center justify-center shrink-0 text-[#FEF08A]">
                    <feat.icon className="h-4 w-4" />
                  </div>
                  <span>{feat.label}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/medical-inquiry"
                className="inline-flex items-center gap-2 bg-[#E85D42] hover:bg-[#DE5238] active:scale-[0.98] text-white font-semibold px-7 py-3.5 rounded-full text-xs shadow-coral transition-all"
              >
                <Video className="h-4 w-4" />
                <span>Request Case Evaluation</span>
              </Link>
              <a
                href="https://wa.me/919810147453"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3.5 rounded-full text-xs transition-all border border-white/10"
              >
                <Phone className="h-4 w-4 text-[#2D5A43]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right - image / illustration */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-warm-card border border-white/10 bg-[#28231D]">
              <img
                src="/images/cta-teleconsultation.jpg"
                alt="Teleconsultation"
                className="w-full h-80 lg:h-[420px] object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E1A14]/90 via-transparent to-transparent" />

              {/* Floating cards */}
              <div className="absolute top-5 left-5 bg-white/95 text-[#1E1A14] rounded-2xl p-3.5 shadow-warm-card flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-[#2D5A43] flex items-center justify-center text-white">
                  <Video className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold">Specialist On-Call</div>
                  <div className="text-[11px] text-[#2D5A43] flex items-center gap-1 font-medium">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2D5A43] animate-pulse" />
                    Verified surgeon panel
                  </div>
                </div>
              </div>

              <div className="absolute bottom-5 right-5 bg-white/95 text-[#1E1A14] rounded-2xl p-3.5 shadow-warm-card">
                <div className="flex items-center gap-1 text-amber-500 mb-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className="text-sm">★</span>
                  ))}
                </div>
                <div className="text-xs font-bold">4.9 / 5 Satisfaction</div>
                <div className="text-[11px] text-[#6E675F]">Over 12,000+ patient reviews</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
