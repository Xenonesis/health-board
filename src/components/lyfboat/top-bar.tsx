'use client'

import { Phone, Mail, Globe, Clock, Sparkles } from 'lucide-react'

export function TopBar() {
  return (
    <div className="hidden md:block bg-[#F2EFE9] dark:bg-[#1F1B16] text-[#6E675F] dark:text-[#A69E94] text-xs border-b border-[#EFECE6] dark:border-white/10">
      <div className="container mx-auto px-4 flex items-center justify-between h-9">
        <div className="flex items-center gap-6">
          <a
            href="tel:+919810147453"
            className="flex items-center gap-1.5 hover:text-[#E85D42] dark:hover:text-[#EB5A3C] transition-colors font-medium"
          >
            <Phone className="h-3 w-3 text-[#E85D42]" />
            <span className="font-mono tabular-nums">+91 981 014 7453</span>
          </a>
          <a
            href="mailto:care@mediserveindia.com"
            className="flex items-center gap-1.5 hover:text-[#E85D42] dark:hover:text-[#EB5A3C] transition-colors"
          >
            <Mail className="h-3 w-3 text-[#E85D42]" />
            <span>care@mediserveindia.com</span>
          </a>
          <div className="hidden lg:flex items-center gap-1.5 text-[#6E675F] dark:text-[#A69E94]">
            <Clock className="h-3 w-3 text-[#2D5A43]" />
            <span className="font-mono text-[11px] tracking-wider uppercase">24/7 Concierge</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white dark:bg-black/30 border border-[#EFECE6] dark:border-white/10 text-[11px] text-[#1E1A14] dark:text-[#F4F0E8] font-medium">
            <Sparkles className="h-2.5 w-2.5 text-[#E85D42]" />
            <span>Patients, not Paperwork</span>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1 text-[#E85D42] dark:text-[#EB5A3C] font-semibold">
              <Globe className="h-3 w-3" />
              <span>EN</span>
            </button>
            <span className="text-[#D8D2C7] dark:text-white/20">|</span>
            <button className="hover:text-[#E85D42] dark:hover:text-[#EB5A3C] transition-colors">
              <span>العربية</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
