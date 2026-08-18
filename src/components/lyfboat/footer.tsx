'use client'

import Link from 'next/link'
import {
  Heart,
  Phone,
  Mail,
  MapPin,
  ExternalLink,
  ArrowRight,
  Globe2,
  Sparkles,
} from 'lucide-react'
import { footerColumns, accreditedBadges } from '@/components/lyfboat/data/footer-links'

export function Footer() {
  return (
    <footer className="bg-[#1E1A14] text-[#A69E94] pt-20 pb-8 mt-auto border-t border-white/10">
      {/* Pre-footer Callout */}
      <div className="container mx-auto px-4 mb-16">
        <div className="bg-[#28231D] rounded-3xl p-8 lg:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 border border-white/10 shadow-warm-card relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#E85D42]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="text-white text-center lg:text-left relative z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-white font-mono text-[11px] uppercase tracking-wider mb-2">
              <Sparkles className="h-3 w-3 text-[#FEF08A]" />
              <span>Medical Tourism Concierge</span>
            </div>
            <h3 className="text-2xl lg:text-3xl font-bold tracking-tight mb-2">
              Get an Expert Medical Opinion Today
            </h3>
            <p className="text-[#A69E94] text-sm max-w-xl">
              Receive accredited hospital recommendations, surgeon profiles, and transparent cost estimates in 24 hours.
            </p>
          </div>
          <Link
            href="/medical-inquiry"
            className="bg-[#E85D42] hover:bg-[#DE5238] active:scale-[0.98] text-white font-semibold px-8 py-4 rounded-full text-xs shadow-coral flex items-center gap-2 whitespace-nowrap transition-all relative z-10"
          >
            <span>Submit Medical Case</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 mb-12">
          {/* Logo & contact */}
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <div className="relative">
                <div className="h-10 w-10 rounded-2xl bg-[#E85D42] text-white flex items-center justify-center shadow-coral">
                  <Heart className="h-5 w-5 fill-white" />
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-[#2D5A43] border-2 border-[#1E1A14]" />
              </div>
              <div className="leading-none">
                <span className="text-xl font-bold tracking-tight text-white">
                  Mediserve<span className="text-[#E85D42]">India</span>
                </span>
                <div className="text-[10px] font-mono text-[#A69E94] tracking-wide mt-0.5">
                  CARE CONCIERGE · INDIA
                </div>
              </div>
            </Link>
            <p className="text-xs text-[#A69E94] mb-6 max-w-xs leading-relaxed">
              India&apos;s trusted international medical concierge and discount advisory. Find and compare accredited JCI &amp; NABH tertiary hospitals with zero paperwork stress.
            </p>

            {/* Contact info */}
            <div className="space-y-2.5 text-xs text-[#F4F0E8]">
              <a
                href="tel:+919810147453"
                className="flex items-center gap-2 hover:text-[#E85D42] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#E85D42]" />
                <span className="font-mono tabular-nums">+91 981 014 7453</span>
              </a>
              <a
                href="mailto:care@mediserveindia.com"
                className="flex items-center gap-2 hover:text-[#E85D42] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#E85D42]" />
                <span>care@mediserveindia.com</span>
              </a>
              <div className="flex items-start gap-2 text-[#A69E94]">
                <MapPin className="h-4 w-4 text-[#2D5A43] mt-0.5 shrink-0" />
                <span className="text-xs">
                  Mediserve India Health Concierge
                  <br />
                  Connaught Place, New Delhi, India
                </span>
              </div>
            </div>
          </div>

          {/* Link columns */}
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-white mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-xs text-[#A69E94] hover:text-[#E85D42] hover:translate-x-1 inline-block transition-all"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Accreditation badges */}
        <div className="border-t border-white/10 pt-8 pb-6">
          <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
            <span className="text-xs text-[#A69E94] mr-2 flex items-center gap-1">
              <Globe2 className="h-3.5 w-3.5 text-[#2D5A43]" /> Certified Network:
            </span>
            {accreditedBadges.map((badge) => (
              <div
                key={badge}
                className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono font-semibold text-[#F4F0E8]"
              >
                {badge}
              </div>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="border-t border-white/10 pt-6 mb-4">
          <p className="text-[11px] text-[#A69E94]/80 leading-relaxed max-w-4xl mx-auto text-center">
            <strong className="text-white">Disclaimer:</strong> MediserveIndia is an independent healthcare advisory and international patient facilitator. Medical opinions are provided directly by certified medical specialists and accredited partner hospitals.
          </p>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-xs text-[#A69E94] text-center md:text-left font-mono">
            © 2026 MediserveIndia Technologies Pvt. Ltd. · Patients, not Paperwork.
          </div>
          <div className="flex gap-4 text-xs text-[#A69E94]">
            <a href="#" className="hover:text-white transition-colors">Terms of Care</a>
            <span>·</span>
            <a href="#" className="hover:text-white transition-colors">HIPAA Privacy Policy</a>
            <span>·</span>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
