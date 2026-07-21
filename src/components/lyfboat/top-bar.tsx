'use client'

import { Phone, Mail, Globe, Clock } from 'lucide-react'

export function TopBar() {
  return (
    <div className="hidden md:block bg-slate-950 dark:bg-black text-white text-sm border-b border-slate-800 dark:border-slate-800">
      <div className="container mx-auto px-4 flex items-center justify-between h-9">
        <div className="flex items-center gap-6">
          <a href="tel:+919810147453" className="flex items-center gap-1.5 hover:text-sky-300 transition-colors">
            <Phone className="h-3.5 w-3.5" />
            <span>+91 981 014 7453</span>
          </a>
          <a href="mailto:care@lyfboat.com" className="flex items-center gap-1.5 hover:text-sky-300 transition-colors">
            <Mail className="h-3.5 w-3.5" />
            <span>care@lyfboat.com</span>
          </a>
          <div className="hidden lg:flex items-center gap-1.5 text-slate-300 dark:text-slate-400">
            <Clock className="h-3.5 w-3.5" />
            <span>24/7 Patient Assistance</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1.5 hover:text-sky-300 transition-colors font-semibold text-sky-300">
              <Globe className="h-3.5 w-3.5" />
              <span>EN</span>
            </button>
            <span className="text-slate-600 dark:text-slate-500">|</span>
            <button className="flex items-center gap-1.5 hover:text-sky-300 transition-colors text-slate-400">
              <span>हिन्दी</span>
            </button>
          </div>
          <span className="text-slate-700 dark:text-slate-600">|</span>
          <a href="#login" className="hover:text-sky-300 transition-colors">Login</a>
        </div>
      </div>
    </div>
  )
}
