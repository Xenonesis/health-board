import React from 'react'
import {
  PhoneCall,
  Mail,
  MessageSquare,
  Building2,
} from 'lucide-react'

export function ContactChannels() {
  return (
    <div className="lg:col-span-5 space-y-6">
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-foreground tracking-tight">
          Direct Case Manager Channels
        </h2>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Direct access to clinical coordinators without call centers.
        </p>
      </div>

      {/* Direct Channel Cards with Glowing Hover Effects */}
      <div className="space-y-3.5">
        <a
          href="https://wa.me/919810147453?text=Hello%20MediserveIndia,%20I%20would%20like%20assistance%20with%20medical%20treatment%20in%20India."
          target="_blank"
          rel="noopener noreferrer"
          className="p-5 rounded-[12px] border border-border/80 bg-card hover:border-emerald-500/50 hover:bg-emerald-500/5 hover:shadow-[0_12px_28px_-8px_rgba(16,185,129,0.25)] hover:-translate-y-1 transition-all duration-300 flex items-start gap-4 group cursor-pointer relative overflow-hidden"
        >
          <div className="h-11 w-11 rounded-[8px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300 shadow-xs">
            <MessageSquare className="h-5 w-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                INSTANT WHATSAPP DESK
              </span>
              <span className="text-[10px] font-mono text-muted-foreground group-hover:text-emerald-600 dark:group-hover:text-emerald-400 font-semibold transition-colors">
                &lt; 5 Min Reply →
              </span>
            </div>
            <div className="text-base font-bold text-foreground mt-0.5 group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition-colors">
              +91 981 014 7453
            </div>
            <div className="text-xs text-muted-foreground mt-0.5">
              Fastest report reviews, second opinions &amp; doctor quotes
            </div>
          </div>
        </a>

        <a
          href="tel:+919810147453"
          className="p-5 rounded-[12px] border border-border/80 bg-card hover:border-sky-500/50 hover:bg-sky-500/5 hover:shadow-[0_12px_28px_-8px_rgba(2,132,199,0.25)] hover:-translate-y-1 transition-all duration-300 flex items-start gap-4 group cursor-pointer"
        >
          <div className="h-11 w-11 rounded-[8px] bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-sky-500 group-hover:text-white transition-all duration-300 shadow-xs">
            <PhoneCall className="h-5 w-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[10px] font-mono font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
              24/7 CLINICAL HOTLINE
            </div>
            <div className="text-base font-bold text-foreground mt-0.5 group-hover:text-sky-700 dark:group-hover:text-sky-300 transition-colors">
              +91 981 014 7453
            </div>
            <div className="text-xs text-muted-foreground mt-0.5">
              English, Arabic, Russian &amp; French coordinators
            </div>
          </div>
        </a>

        <a
          href="mailto:care@mediserveindia.com"
          className="p-5 rounded-[12px] border border-border/80 bg-card hover:border-amber-500/50 hover:bg-amber-500/5 hover:shadow-[0_12px_28px_-8px_rgba(217,119,6,0.25)] hover:-translate-y-1 transition-all duration-300 flex items-start gap-4 group cursor-pointer"
        >
          <div className="h-11 w-11 rounded-[8px] bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-white transition-all duration-300 shadow-xs">
            <Mail className="h-5 w-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[10px] font-mono font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
              OFFICIAL CASE DOSSIER EMAIL
            </div>
            <div className="text-base font-bold text-foreground mt-0.5 group-hover:text-amber-700 dark:group-hover:text-amber-300 transition-colors">
              care@mediserveindia.com
            </div>
            <div className="text-xs text-muted-foreground mt-0.5">
              Send DICOM scans, MRIs, and biopsy reports securely
            </div>
          </div>
        </a>

        <div className="p-5 rounded-[12px] border border-border/80 bg-card space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-muted-foreground uppercase">
            <Building2 className="h-4 w-4 text-primary" />
            <span>PRIMARY COORDINATION HEADQUARTERS</span>
          </div>
          <div className="text-sm font-bold text-foreground">
            Mediserve International Concierge Desk
          </div>
          <div className="text-xs text-muted-foreground leading-relaxed">
            Sector 44, Institutional Area, Gurgaon, Delhi NCR - 122003, India
          </div>
        </div>
      </div>
    </div>
  )
}
