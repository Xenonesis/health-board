'use client'

import Link from 'next/link'
import {
  Heart,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  ShieldCheck,
  MessageSquare,
  Lock,
} from 'lucide-react'
import { footerColumns, accreditedBadges } from '@/components/lyfboat/data/footer-links'

export function Footer() {
  return (
    <footer className="bg-[#1E1A14] text-[#A8A095] pt-16 lg:pt-20 pb-10 mt-auto border-t border-white/10">
      {/* 1. Pre-footer Callout / Statement Masthead */}
      <div className="container mx-auto px-4 sm:px-6 mb-16">
        <div className="bg-[#28221B] rounded-3xl p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 border border-white/10 shadow-2xl relative overflow-hidden">
          <div className="text-white text-center lg:text-left relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#FEF08A] font-mono text-[11px] font-bold uppercase tracking-wider mb-3">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              <span>Direct Doctor Review Service</span>
            </div>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-3 font-display">
              Get an Expert Medical Opinion in 24 Hours
            </h3>
            <p className="text-[#A8A095] text-sm sm:text-base leading-relaxed">
              Upload your diagnosis securely. Our medical board evaluates your case and returns itemized quotes from 2–3 accredited Indian hospitals.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto shrink-0 relative z-10">
            <a
              href="https://wa.me/919810147453?text=Hello%20MediserveIndia%2C%20I%20want%20to%20consult%20a%20doctor%20panel."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto h-12 px-6 rounded-full bg-emerald-800 hover:bg-emerald-700 text-white font-semibold text-xs flex items-center justify-center gap-2 border border-emerald-600/40 transition-colors"
            >
              <MessageSquare className="h-4 w-4" />
              <span>WhatsApp Desk</span>
            </a>

            <Link
              href="/medical-inquiry"
              className="w-full sm:w-auto h-12 px-8 rounded-full bg-[#E05338] hover:bg-[#D1452A] active:translate-y-[1px] text-white font-semibold text-xs shadow-coral flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              <span>Submit Case for Review</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Main Footer Directory */}
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 mb-14">
          {/* Brand & Clinical Hotline */}
          <div className="col-span-2 lg:col-span-2 space-y-5">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative">
                <div className="h-10 w-10 rounded-2xl bg-[#E05338] text-white flex items-center justify-center shadow-coral">
                  <Heart className="h-5 w-5 fill-current" />
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-emerald-600 border-2 border-[#1E1A14]" />
              </div>
              <div className="leading-tight">
                <span className="text-xl font-bold tracking-tight text-white font-display">
                  Mediserve<span className="text-[#E05338]">India</span>
                </span>
                <div className="text-[10px] font-mono text-[#A8A095] tracking-wide mt-0.5">
                  CARE CONCIERGE · NEW DELHI
                </div>
              </div>
            </Link>

            <p className="text-xs text-[#A8A095] leading-relaxed max-w-sm">
              India&apos;s trusted international medical concierge and discount advisory. Compare accredited JCI &amp; NABH tertiary hospitals with transparent prices and zero paperwork stress.
            </p>

            <div className="space-y-2.5 text-xs text-[#F5F2EB]">
              <a
                href="tel:+919810147453"
                className="flex items-center gap-2.5 hover:text-[#E05338] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#E05338] shrink-0" />
                <span className="font-mono tabular-nums">+91 981 014 7453 (24/7 International Desk)</span>
              </a>

              <a
                href="mailto:care@mediserveindia.com"
                className="flex items-center gap-2.5 hover:text-[#E05338] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#E05338] shrink-0" />
                <span>care@mediserveindia.com</span>
              </a>

              <div className="flex items-start gap-2.5 text-[#A8A095]">
                <MapPin className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                <span className="text-xs">
                  Mediserve India Health Concierge<br />
                  Barakhamba Road, Connaught Place, New Delhi, India
                </span>
              </div>
            </div>
          </div>

          {/* Navigation Columns */}
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-white mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#procedures"
                      className="text-xs text-[#A8A095] hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 3. Accreditation & Safety Badges */}
        <div className="border-t border-white/10 pt-8 pb-6">
          <div className="flex flex-wrap items-center justify-center gap-3 mb-4">
            <span className="text-xs text-[#A8A095] mr-2 flex items-center gap-1.5 font-medium">
              <Lock className="h-3.5 w-3.5 text-emerald-400" />
              <span>Verified Clinical Network:</span>
            </span>
            {accreditedBadges.map((badge) => (
              <div
                key={badge}
                className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono font-medium text-[#F5F2EB]"
              >
                {badge}
              </div>
            ))}
          </div>
        </div>

        {/* 4. Clinical Disclaimer */}
        <div className="border-t border-white/10 pt-6 mb-6">
          <p className="text-[11px] text-[#A8A095]/80 leading-relaxed max-w-4xl mx-auto text-center">
            <strong className="text-white">Clinical Disclaimer:</strong> MediserveIndia is an independent international patient facilitator and medical assistance platform. We do not provide direct medical treatment or replace licensed clinical advice. Treatment opinions, surgery plans, and hospital cost estimates are provided directly by accredited hospitals and licensed medical practitioners in India.
          </p>
        </div>

        {/* 5. Colophon & Legal */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#A8A095]">
          <div className="font-mono text-center md:text-left">
            © 2026 MediserveIndia Technologies Pvt. Ltd. · Patients, not Paperwork.
          </div>
          <div className="flex flex-wrap justify-center gap-4 text-xs">
            <a href="#" className="hover:text-white transition-colors">Patient Rights Charter</a>
            <span>·</span>
            <a href="#" className="hover:text-white transition-colors">HIPAA Data Protection</a>
            <span>·</span>
            <a href="#" className="hover:text-white transition-colors">Terms of Facilitation</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
