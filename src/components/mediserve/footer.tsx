'use client'

import Link from 'next/link'
import {
  Mail,
  MapPin,
  ArrowRight,
  ShieldCheck,
  MessageSquare,
  Lock,
} from 'lucide-react'
import { footerColumns, accreditedBadges } from '@/components/mediserve/data/footer-links'
import { BrandLogo, BrandWordmark } from '@/components/ui/brand-logo'

export function Footer() {
  return (
    <footer className="bg-[#090d16] text-[#a3a3a3] pt-16 lg:pt-20 pb-24 md:pb-12 mt-auto border-t border-white/10">
      {/* 1. Pre-footer Callout / Statement Masthead */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="bg-[#121212] rounded-[8px] p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 border border-white/15 relative overflow-hidden">
          <div className="text-white text-center lg:text-left relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 mb-3">
              <ShieldCheck className="h-4 w-4 text-white" />
              <span className="eyebrow-uppercase text-[#a3a3a3]">
                DIRECT DOCTOR REVIEW SERVICE
              </span>
            </div>
            <h3 className="font-display-lg text-white mb-3">
              Get an Expert Medical Opinion in 48 Hours
            </h3>
            <p className="text-[#d4d4d4] text-base leading-relaxed">
              Upload your diagnosis securely. Our medical board evaluates your case and returns itemized quotes from 2–3 accredited Indian hospitals.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto shrink-0 relative z-10">
            <a
              href="https://wa.me/919810147453?text=Hello%20MediserveIndia%2C%20I%20want%20to%20consult%20a%20doctor%20panel."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto h-11 px-6 rounded-[4px] bg-white/10 hover:bg-white/20 text-white font-medium text-xs flex items-center justify-center gap-2 border border-white/20 transition-colors cursor-pointer"
            >
              <MessageSquare className="h-4 w-4" />
              <span>WhatsApp Desk</span>
            </a>

            <Link
              href="/medical-inquiry"
              className="w-full sm:w-auto h-11 px-7 rounded-[4px] bg-white hover:bg-[#eaeaea] text-[#080808] font-medium text-xs flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Submit Case for Review</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Main Footer Directory */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 mb-14">
          {/* Brand & Contact */}
          <div className="col-span-2 lg:col-span-2 space-y-5">
            <Link href="/" className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-[6px]">
              <BrandWordmark size="md" variant="inverted" tagline="CARE CONCIERGE · NEW DELHI" />
            </Link>

            <p className="text-xs text-[#a3a3a3] leading-relaxed max-w-sm">
              India&apos;s trusted international medical concierge and discount advisory. Compare accredited JCI &amp; NABH tertiary hospitals with transparent prices and zero paperwork stress.
            </p>

            <div className="space-y-2.5 text-xs text-[#f5f5f5]">
              <a
                href="https://wa.me/919810147453?text=Hello%20MediserveIndia%2C%20I%20would%20like%20assistance%20with%20medical%20treatment%20in%20India."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <MessageSquare className="h-4 w-4 text-[#a3a3a3] shrink-0" />
                <span>WhatsApp Desk</span>
              </a>

              <a
                href="mailto:connect@mediserveindia.com"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4 text-[#a3a3a3] shrink-0" />
                <span>connect@mediserveindia.com</span>
              </a>

              <div className="flex items-start gap-2.5 text-[#a3a3a3]">
                <MapPin className="h-4 w-4 text-[#a3a3a3] mt-0.5 shrink-0" />
                <span className="text-xs leading-relaxed">
                  Office: G-8/B, Sector 39, Noida 201301, UP, India<br />
                  Gurgaon: B709, Sushant Lok-1, Gurugram 122002
                </span>
              </div>
            </div>
          </div>

          {/* Navigation Columns */}
          {footerColumns.map((col) => (
            <div key={col.title}>
              <div className="eyebrow-uppercase-sm text-white mb-4">
                {col.title}
              </div>
              <ul className="space-y-2.5">
                {col.items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-xs text-[#a3a3a3] hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 3. Accreditation Badges */}
        <div className="border-t border-white/10 pt-8 pb-6">
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-4">
            <span className="text-xs text-[#a3a3a3] mr-2 flex items-center gap-1.5 font-medium">
              <Lock className="h-3.5 w-3.5 text-white" />
              <span>Verified Clinical Network:</span>
            </span>
            {accreditedBadges.map((badge) => (
              <div
                key={badge}
                className="px-3 py-1 rounded-[2px] bg-white/5 border border-white/10 text-xs font-mono font-medium text-white"
              >
                {badge}
              </div>
            ))}
          </div>
        </div>

        {/* 4. Clinical Disclaimer */}
        <div className="border-t border-white/10 pt-6 mb-6">
          <p className="text-[11px] text-[#a3a3a3]/80 leading-relaxed max-w-4xl mx-auto text-center">
            <strong className="text-white">Clinical Disclaimer:</strong> MediserveIndia is an independent international patient facilitator and medical assistance platform. We do not provide direct medical treatment or replace licensed clinical advice. Treatment opinions, surgery plans, and hospital cost estimates are provided directly by accredited hospitals and licensed medical practitioners in India.
          </p>
        </div>

        {/* 5. Colophon & Legal */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#a3a3a3]">
          <div className="font-mono text-center md:text-left">
            © 2026 MediserveIndia Technologies Pvt. Ltd. · Patients, not Paperwork.
          </div>
          <div className="flex flex-wrap justify-center gap-4 text-xs">
            <Link href="/about" className="hover:text-white transition-colors">
              About Us
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
            <Link href="/treatments" className="hover:text-white transition-colors">
              Treatments
            </Link>
            <Link href="/hospitals" className="hover:text-white transition-colors">
              Hospitals
            </Link>
            <Link href="/doctors" className="hover:text-white transition-colors">
              Doctors
            </Link>
            <Link href="/blog" className="hover:text-white transition-colors">
              Blog
            </Link>
            <Link href="/admin" className="hover:text-white transition-colors text-muted-foreground font-mono">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
