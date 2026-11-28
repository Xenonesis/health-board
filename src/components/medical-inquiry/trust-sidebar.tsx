'use client'

import * as React from 'react'
import { ShieldCheck, MessageCircle, Clock, Award, PhoneCall, Lock } from 'lucide-react'

export function TrustSidebar() {
  const whatsappSupportUrl =
    'https://wa.me/919810147453?text=Hello%20MediserveIndia%2C%20I%20need%20assistance%20completing%20the%20medical%20inquiry%20form.'

  return (
    <aside aria-label="Patient Assistance and Trust Guarantee" className="space-y-4">
      {/* 1. Direct WhatsApp Help Desk */}
      <div className="p-6 rounded-[8px] border border-border bg-card shadow-none space-y-4">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-[4px] bg-background border border-border text-foreground flex items-center justify-center shrink-0">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-foreground">
              Need Instant Guidance?
            </h2>
            <p className="text-[11px] text-muted-foreground">
              24/7 International Care Coordinator
            </p>
          </div>
        </div>

        <p className="text-xs text-muted-foreground leading-relaxed">
          Questions regarding doctor reviews, hospital selections, or medical visas for India? Message our coordinator directly.
        </p>

        <a
          href={whatsappSupportUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full min-h-[44px] px-4 rounded-[6px] bg-[#059669] hover:bg-[#047857] text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Chat on WhatsApp (+91 981 014 7453)</span>
        </a>
      </div>

      {/* 2. Privacy & Security Assurance */}
      <div className="p-6 rounded-[8px] border border-border bg-card shadow-none space-y-4">
        <div className="flex items-center gap-2 text-foreground">
          <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
          <h2 className="eyebrow-uppercase-sm text-foreground">
            Confidential Health Data
          </h2>
        </div>

        <p className="text-xs text-muted-foreground leading-relaxed">
          Your diagnostic scans and personal records are encrypted and stored in private healthcare storage. Documents are shared strictly with authorized specialist review panels.
        </p>

        <div className="pt-3 border-t border-border grid grid-cols-2 gap-3 text-[11px] text-foreground font-medium font-mono">
          <div className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-foreground" aria-hidden="true" />
            <span>&lt; 48h Review</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Award className="h-3.5 w-3.5 text-foreground" aria-hidden="true" />
            <span>Zero Agency Fee</span>
          </div>
        </div>
      </div>

      {/* 3. Steps Guidance */}
      <div className="p-5 rounded-[8px] bg-muted/50 border border-border text-xs text-muted-foreground space-y-2.5">
        <div className="font-semibold text-foreground flex items-center gap-1.5">
          <PhoneCall className="h-3.5 w-3.5 text-foreground" aria-hidden="true" />
          <span>What Happens After Submission?</span>
        </div>
        <ol className="list-decimal list-inside space-y-1.5 text-[11px] leading-relaxed">
          <li>Surgeon panel evaluates diagnosis &amp; reports.</li>
          <li>We obtain direct itemized hospital quotes in ₹ / $.</li>
          <li>Your coordinator shares hospital comparisons on WhatsApp.</li>
        </ol>
      </div>
    </aside>
  )
}
