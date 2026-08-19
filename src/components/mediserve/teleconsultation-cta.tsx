'use client'

import { Video, Phone, Clock, ShieldCheck, ArrowRight, Globe } from 'lucide-react'
import Link from 'next/link'

export function TeleconsultationCTA() {
  return (
    <section id="teleconsultation" className="py-20 lg:py-28 bg-[#080808] text-white relative overflow-hidden border-b border-white/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - content */}
          <div>
            <div className="inline-flex items-center gap-2 mb-5">
              <span className="h-2 w-2 rounded-full bg-[#00d722]" />
              <span className="eyebrow-uppercase text-[#a3a3a3]">
                DIRECT DOCTOR ACCESS
              </span>
            </div>
            <h2 className="font-display-xl text-white mb-5 text-balance">
              Get an Expert Medical Opinion Before You Travel
            </h2>
            <p className="text-[#d4d4d4] mb-8 max-w-lg text-base leading-relaxed text-balance">
              Consult directly with India&apos;s leading surgeons. Receive comprehensive evaluation of your medical reports, estimated surgery costs, and recovery timeline from the comfort of your home.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {[
                { icon: Clock, label: 'Comprehensive opinion within 24–48h' },
                { icon: ShieldCheck, label: 'HIPAA & NABH compliant privacy' },
                { icon: Globe, label: 'Arabic, French & Russian translators' },
                { icon: Video, label: 'HD specialist teleconsultations' },
              ].map((feat) => (
                <div key={feat.label} className="flex items-center gap-3 text-xs text-white/90">
                  <div className="h-8 w-8 rounded-[4px] bg-white/10 flex items-center justify-center shrink-0 text-white">
                    <feat.icon className="h-4 w-4" />
                  </div>
                  <span>{feat.label}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/medical-inquiry"
                className="inline-flex items-center gap-2 bg-white text-[#080808] hover:bg-[#eaeaea] font-medium px-7 py-3.5 rounded-[4px] text-xs transition-colors cursor-pointer"
              >
                <Video className="h-4 w-4" />
                <span>Request Case Evaluation</span>
              </Link>
              <a
                href="https://wa.me/919810147453"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-medium px-6 py-3.5 rounded-[4px] text-xs transition-colors border border-white/20 cursor-pointer"
              >
                <Phone className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right - image preview frame */}
          <div className="relative">
            <div className="relative rounded-[8px] overflow-hidden border border-white/15 bg-[#121212]">
              <img
                src="/images/cta-teleconsultation.jpg"
                alt="Teleconsultation"
                className="w-full h-80 lg:h-[420px] object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />

              {/* Floating cards */}
              <div className="absolute top-5 left-5 bg-black/80 backdrop-blur-md text-white border border-white/20 rounded-[4px] p-3.5 flex items-center gap-3">
                <div className="h-9 w-9 rounded-[2px] bg-white text-[#080808] flex items-center justify-center">
                  <Video className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold">Specialist On-Call</div>
                  <div className="text-[11px] text-[#00d722] flex items-center gap-1 font-medium">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00d722]" />
                    Verified surgeon panel
                  </div>
                </div>
              </div>

              <div className="absolute bottom-5 right-5 bg-black/80 backdrop-blur-md text-white border border-white/20 rounded-[4px] p-3.5">
                <div className="flex items-center gap-1 text-amber-400 mb-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className="text-xs">★</span>
                  ))}
                </div>
                <div className="text-xs font-semibold">4.9 / 5 Patient Satisfaction</div>
                <div className="text-[11px] text-white/70">Over 12,000+ patient evaluations</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
