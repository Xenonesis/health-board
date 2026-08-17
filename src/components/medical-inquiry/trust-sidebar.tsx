'use client'

import * as React from 'react'
import { ShieldCheck, MessageCircle, Clock, Award, PhoneCall } from 'lucide-react'

export function TrustSidebar() {
  const whatsappSupportUrl = 'https://wa.me/919810147453?text=Hello%20MediserveIndia%2C%20I%20need%20help%20completing%20the%20medical%20inquiry%20form.'

  return (
    <aside aria-label="Patient Assistance and Trust Guarantee" className="space-y-4">
      {/* 1. Direct WhatsApp Help Card */}
      <div className="p-5 rounded-2xl border border-sky-200 dark:border-sky-900/60 bg-gradient-to-br from-sky-50 via-white to-sky-50/30 dark:from-slate-900 dark:via-slate-900 dark:to-sky-950/30 shadow-sm">
        <div className="flex items-center gap-3 mb-3">
          <div className="h-10 w-10 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Need Instant Help?
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Assistance team available 24/7
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          Need help completing this form or have questions about medical travel to India? Chat directly with our patient coordinator.
        </p>

        <a
          href={whatsappSupportUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full h-10 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-medium text-xs flex items-center justify-center gap-2 transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Chat With Us on WhatsApp</span>
        </a>
      </div>

      {/* 2. Privacy & Security Assurance */}
      <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-3.5">
        <div className="flex items-center gap-2.5 text-sky-900 dark:text-sky-300">
          <ShieldCheck className="h-4 w-4 text-sky-600 shrink-0" aria-hidden="true" />
          <h2 className="text-xs font-bold uppercase tracking-wider">
            Private &amp; Confidential
          </h2>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          Your medical records and personal details are encrypted and stored in private healthcare storage. Information is only shared with authorized medical specialists reviewing your inquiry.
        </p>

        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 gap-3 text-[11px] text-slate-600 dark:text-slate-400 font-medium">
          <div className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
            <span>24h Case Review</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Award className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
            <span>Free Advisory</span>
          </div>
        </div>
      </div>

      {/* 3. Steps Guidance */}
      <div className="p-4 rounded-xl bg-slate-100/70 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-400 space-y-2">
        <div className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
          <PhoneCall className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
          <span>What Happens Next?</span>
        </div>
        <ol className="list-decimal list-inside space-y-1 text-[11px] leading-relaxed">
          <li>Our medical team reviews your case details.</li>
          <li>We obtain doctor opinions &amp; cost estimates.</li>
          <li>Your coordinator contacts you via WhatsApp.</li>
        </ol>
      </div>
    </aside>
  )
}
