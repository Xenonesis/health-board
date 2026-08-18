'use client'

import * as React from 'react'
import { ShieldCheck, MessageCircle, Clock, Award, PhoneCall, Sparkles } from 'lucide-react'

export function TrustSidebar() {
  const whatsappSupportUrl =
    'https://wa.me/919810147453?text=Hello%20MediserveIndia%2C%20I%20need%20help%20completing%20the%20medical%20inquiry%20form.'

  return (
    <aside aria-label="Patient Assistance and Trust Guarantee" className="space-y-4">
      {/* 1. Direct WhatsApp Help Card */}
      <div className="p-6 rounded-3xl border border-[#EFECE6] dark:border-white/10 bg-[#FFFFFF] dark:bg-[#1F1B16] shadow-warm-card">
        <div className="flex items-center gap-3 mb-3.5">
          <div className="h-10 w-10 rounded-2xl bg-[#FFF5F2] dark:bg-white/10 text-[#E85D42] flex items-center justify-center shrink-0">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-[#1E1A14] dark:text-[#F4F0E8]">
              Need Instant Help?
            </h2>
            <p className="text-[11px] text-[#6E675F] dark:text-[#A69E94]">
              24/7 WhatsApp Medical Desk
            </p>
          </div>
        </div>

        <p className="text-xs text-[#6E675F] dark:text-[#A69E94] leading-relaxed mb-5">
          Have questions about travel, visas, or medical procedures in India? Chat directly with an experienced medical coordinator.
        </p>

        <a
          href={whatsappSupportUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full h-11 px-4 rounded-full bg-[#2D5A43] hover:bg-[#234734] active:scale-[0.98] text-white font-semibold text-xs flex items-center justify-center gap-2 transition-all shadow-sage"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Chat on WhatsApp</span>
        </a>
      </div>

      {/* 2. Privacy & Security Assurance */}
      <div className="p-6 rounded-3xl border border-[#EFECE6] dark:border-white/10 bg-[#FFFFFF] dark:bg-[#1F1B16] shadow-warm-card space-y-4">
        <div className="flex items-center gap-2 text-[#2D5A43] dark:text-[#366A50]">
          <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider">
            Confidential Healthcare Sanctuary
          </h2>
        </div>

        <p className="text-xs text-[#6E675F] dark:text-[#A69E94] leading-relaxed">
          Your diagnostic reports and personal details are encrypted and stored in private healthcare storage. Records are strictly shared only with authorized review surgeons.
        </p>

        <div className="pt-3 border-t border-[#EFECE6] dark:border-white/10 grid grid-cols-2 gap-3 text-[11px] text-[#1E1A14] dark:text-[#F4F0E8] font-medium font-mono">
          <div className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-[#E85D42]" aria-hidden="true" />
            <span>24h Case Review</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Award className="h-3.5 w-3.5 text-[#2D5A43]" aria-hidden="true" />
            <span>100% Free Advisory</span>
          </div>
        </div>
      </div>

      {/* 3. Steps Guidance */}
      <div className="p-5 rounded-2xl bg-[#F2EFE9] dark:bg-white/5 border border-[#EFECE6] dark:border-white/10 text-xs text-[#6E675F] dark:text-[#A69E94] space-y-2.5">
        <div className="font-bold text-[#1E1A14] dark:text-[#F4F0E8] flex items-center gap-1.5">
          <PhoneCall className="h-3.5 w-3.5 text-[#E85D42]" aria-hidden="true" />
          <span>What Happens Next?</span>
        </div>
        <ol className="list-decimal list-inside space-y-1.5 text-[11px] leading-relaxed">
          <li>Specialists evaluate your diagnosis.</li>
          <li>We obtain direct hospital pricing in ₹.</li>
          <li>Your coordinator shares hospital comparison.</li>
        </ol>
      </div>
    </aside>
  )
}
