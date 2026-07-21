'use client'

import { Heart, Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Youtube, Instagram, ArrowRight, Globe2 } from 'lucide-react'

const footerColumns = [
  {
    title: 'About Us',
    links: ['Our Story', 'Careers', 'Press & Media', 'Contact Lyfboat', 'How it Works', 'Find a Hospital', 'Find a Doctor', 'Review Policy'],
  },
  {
    title: 'Services',
    links: ['General Health Advisory', 'Our Blog', 'How It Works', 'Hospital Registration', 'Doctor Registration', 'My Account', 'Support', 'FAQs'],
  },
  {
    title: 'Top Treatments',
    links: [
      'Cochlear Implant Surgery',
      'Cancer Treatment Cost',
      'Penile Implant Surgery',
      'Limb Lengthening Surgery',
      'Pediatric Liver Transplant',
      'Proton Beam Therapy',
      'Spine Surgery',
      'Thalassemia Treatment',
    ],
  },
  {
    title: 'Best Hospitals',
    links: [
      'Best Cancer Hospitals',
      'Best Heart Hospital',
      'Best Neurology Hospital',
      'Best Orthopedic Hospital',
      'Best Kidney Transplant',
      'Best Liver Transplant',
      'Best Spine Hospitals',
      'Best Urology Hospital',
    ],
  },
]

const accreditedBadges = ['JCI', 'NABH', 'ISQua', 'MSQH', 'NABL', 'MTQUA']

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-6 mt-auto">
      {/* Newsletter / CTA bar */}
      <div className="container mx-auto px-4 mb-12">
        <div className="bg-gradient-to-r from-sky-600 to-cyan-600 rounded-2xl p-6 lg:p-8 flex flex-col lg:flex-row items-center justify-between gap-6 -mt-32 relative z-10 shadow-2xl">
          <div className="text-white text-center lg:text-left">
            <h3 className="text-xl lg:text-2xl font-bold mb-1">Get a Free Expert Opinion Today</h3>
            <p className="text-sky-100 text-sm">Receive personalized treatment plan and cost estimate within 24 hours.</p>
          </div>
          <a
            href="#quote"
            className="bg-white text-sky-600 font-semibold px-6 py-3 rounded-lg hover:bg-sky-50 transition-colors shadow-lg flex items-center gap-2 whitespace-nowrap"
          >
            Request a Free Quote
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Main footer */}
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-10">
          {/* Logo & contact */}
          <div className="col-span-2 lg:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="relative">
                <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-sky-500 to-sky-600 flex items-center justify-center">
                  <Heart className="h-5 w-5 text-white fill-white" />
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-emerald-400 border-2 border-slate-950" />
              </div>
              <div className="leading-none">
                <span className="text-2xl font-bold tracking-tight text-white">
                  Lyf<span className="text-sky-400">boat</span>
                </span>
                <div className="text-[10px] font-medium text-slate-400 tracking-wide">MEDICAL ADVISORY</div>
              </div>
            </a>
            <p className="text-sm text-slate-400 mb-4 max-w-xs leading-relaxed">
              India's most trusted medical advisory and discount platform. Find & compare verified,
              NABH & JCI accredited hospitals in India and worldwide.
            </p>

            {/* Contact info */}
            <div className="space-y-2 text-sm">
              <a href="tel:+919810147453" className="flex items-center gap-2 hover:text-sky-400 transition-colors">
                <Phone className="h-4 w-4 text-sky-500" />
                +91 981 014 7453
              </a>
              <a href="mailto:care@lyfboat.com" className="flex items-center gap-2 hover:text-sky-400 transition-colors">
                <Mail className="h-4 w-4 text-sky-500" />
                care@lyfboat.com
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-sky-500 mt-0.5 shrink-0" />
                <span className="text-xs">Lyfboat Technologies Pvt. Ltd.<br />New Delhi, India</span>
              </div>
            </div>

            {/* Social */}
            <div className="flex gap-2 mt-5">
              {[Facebook, Twitter, Linkedin, Youtube, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="h-9 w-9 rounded-lg bg-slate-800 hover:bg-sky-500 flex items-center justify-center transition-colors"
                  aria-label="Social media"
                >
                  <Icon className="h-4 w-4 text-slate-300 hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h4 className="font-semibold text-white mb-4 text-sm">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-xs text-slate-400 hover:text-sky-400 hover:translate-x-0.5 inline-block transition-all"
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
        <div className="border-t border-slate-800 pt-8 pb-6">
          <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
            <span className="text-xs text-slate-500 mr-2 flex items-center gap-1">
              <Globe2 className="h-3.5 w-3.5" /> Accredited by:
            </span>
            {accreditedBadges.map((badge) => (
              <div
                key={badge}
                className="px-3 py-1.5 rounded-md bg-slate-800/50 border border-slate-700 text-xs font-bold text-slate-300"
              >
                {badge}
              </div>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="border-t border-slate-800 pt-6 mb-4">
          <p className="text-xs text-slate-500 leading-relaxed max-w-4xl mx-auto text-center">
            <strong className="text-slate-400">Disclaimer:</strong> Lyfboat does not provide professional medical opinion on the
            treatment or diagnosis of a particular ailment. All the offered services and information presented on
            www.lyfboat.com are only for the purpose of public knowledge and cannot substitute the professional
            consultation of the physician. Lyfboat strongly advises against copying or cloning of its web content
            and follows the legal protocols for protection of its intellectual property.
          </p>
        </div>

        {/* Language */}
        <div className="border-t border-slate-800 pt-6 pb-2">
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
            <span className="text-slate-500">Language:</span>
            <a href="#" className="text-slate-400 hover:text-sky-400 transition-colors font-semibold text-sky-300">English</a>
            <span className="text-slate-700">·</span>
            <a href="#" className="text-slate-400 hover:text-sky-400 transition-colors">हिन्दी</a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-500 text-center md:text-left">
            © 2026 Lyfboat Technologies Pvt. Ltd. All Rights Reserved.
          </div>
          <div className="flex gap-4 text-xs">
            <a href="#" className="text-slate-500 hover:text-sky-400 transition-colors">Terms of Use</a>
            <span className="text-slate-700">·</span>
            <a href="#" className="text-slate-500 hover:text-sky-400 transition-colors">Privacy Policy</a>
            <span className="text-slate-700">·</span>
            <a href="#" className="text-slate-500 hover:text-sky-400 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
