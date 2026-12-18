import React from 'react'
import {
  Mail,
  MessageSquare,
  Building2,
  MapPin,
  ArrowRight,
} from 'lucide-react'

const INTERNATIONAL_OFFICES = [
  {
    city: 'Kampala, Uganda',
    address: 'Third Floor, NTK Towers, Plot 16/18, Kampala Road, P.O. Box 10329, Kampala, Uganda.',
  },
  {
    city: 'Lagos, Nigeria',
    address: '3rd Floor, 6 Balarabe Musa Crescent, Victoria Island, Lagos 101241, Nigeria.',
  },
  {
    city: 'Abuja, Nigeria',
    address: '2nd Floor, Suite 204, ABK House, 93, Aminu Kano Crescent, Wuse 2, Abuja, Nigeria.',
  },
  {
    city: 'Lusaka, Zambia',
    address: 'Office No. 3, Parkview Complex, Plot 5347, Haile Selassie Avenue, Lusaka, Zambia.',
  },
]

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
          href="https://wa.me/919217070594?text=Hello%20MediserveIndia,%20I%20would%20like%20assistance%20with%20medical%20treatment%20in%20India."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with MediserveIndia on WhatsApp"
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
                &lt; 5 Min Reply
              </span>
            </div>
            <div className="text-base font-bold text-foreground mt-0.5 flex items-center gap-1.5 group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition-colors">
              <span>Chat on WhatsApp</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </div>
            <div className="text-xs text-muted-foreground mt-0.5">
              Fastest report reviews, second opinions &amp; doctor quotes
            </div>
          </div>
        </a>

        <a
          href="mailto:connect@mediserveindia.com"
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
              connect@mediserveindia.com
            </div>
            <div className="text-xs text-muted-foreground mt-0.5">
              Send DICOM scans, MRIs, and biopsy reports securely
            </div>
          </div>
        </a>

        <div className="p-5 rounded-[12px] border border-border/80 bg-card space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-muted-foreground uppercase">
            <Building2 className="h-4 w-4 text-primary shrink-0" />
            <span>OFFICE ADDRESSES</span>
          </div>

          <div className="space-y-2">
            <div className="flex items-start gap-2 text-xs text-foreground leading-relaxed">
              <MapPin className="h-3.5 w-3.5 text-primary mt-0.5 shrink-0" />
              <span>
                <strong className="font-semibold">Office:</strong> G-8/B, Sector 39, Noida 201301, UP, India
              </span>
            </div>
            <div className="flex items-start gap-2 text-xs text-foreground leading-relaxed">
              <MapPin className="h-3.5 w-3.5 text-primary mt-0.5 shrink-0" />
              <span>
                <strong className="font-semibold">Gurgaon:</strong> B709, Sushant Lok-1, Gurugram 122002
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-border space-y-2.5">
            <div className="text-[10px] font-mono font-bold text-muted-foreground uppercase tracking-wider">
              International Office Addresses
            </div>
            {INTERNATIONAL_OFFICES.map((office) => (
              <div key={office.city} className="text-[11px] leading-relaxed">
                <div className="font-semibold text-foreground">{office.city}</div>
                <div className="text-muted-foreground">{office.address}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
