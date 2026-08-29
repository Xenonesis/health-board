import { ShieldCheck, Clock, FileCheck2, Headphones } from 'lucide-react'

export function HeroStats() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 text-left">
      <div className="group flex items-start gap-3 p-2.5 -m-2.5 rounded-[6px] hover:bg-accent/40 transition-colors">
        <div className="h-9 w-9 rounded-[4px] bg-background border border-border flex items-center justify-center shrink-0 group-hover:border-foreground/40 group-hover:scale-105 transition-all shadow-2xs">
          <ShieldCheck className="h-4 w-4 text-foreground transition-transform group-hover:rotate-3" />
        </div>
        <div>
          <div className="text-sm font-semibold text-foreground group-hover:text-foreground transition-colors">
            NABH &amp; JCI
          </div>
          <div className="text-xs text-muted-foreground mt-0.5">
            Accredited Hospital Network
          </div>
        </div>
      </div>

      <div className="group flex items-start gap-3 p-2.5 -m-2.5 rounded-[6px] hover:bg-accent/40 transition-colors">
        <div className="h-9 w-9 rounded-[4px] bg-background border border-border flex items-center justify-center shrink-0 group-hover:border-foreground/40 group-hover:scale-105 transition-all shadow-2xs">
          <Clock className="h-4 w-4 text-foreground transition-transform group-hover:rotate-6" />
        </div>
        <div>
          <div className="text-sm font-semibold text-foreground group-hover:text-foreground transition-colors">
            &lt; 24h Turnaround
          </div>
          <div className="text-xs text-muted-foreground mt-0.5">
            Verified Surgeon Panel Opinions
          </div>
        </div>
      </div>

      <div className="group flex items-start gap-3 p-2.5 -m-2.5 rounded-[6px] hover:bg-accent/40 transition-colors">
        <div className="h-9 w-9 rounded-[4px] bg-background border border-border flex items-center justify-center shrink-0 group-hover:border-foreground/40 group-hover:scale-105 transition-all shadow-2xs">
          <FileCheck2 className="h-4 w-4 text-foreground transition-transform group-hover:-rotate-3" />
        </div>
        <div>
          <div className="text-sm font-semibold text-foreground group-hover:text-foreground transition-colors">
            Zero Advisory Fees
          </div>
          <div className="text-xs text-muted-foreground mt-0.5">
            100% Free Consultation Triage
          </div>
        </div>
      </div>

      <div className="group flex items-start gap-3 p-2.5 -m-2.5 rounded-[6px] hover:bg-accent/40 transition-colors">
        <div className="h-9 w-9 rounded-[4px] bg-background border border-border flex items-center justify-center shrink-0 group-hover:border-foreground/40 group-hover:scale-105 transition-all shadow-2xs">
          <Headphones className="h-4 w-4 text-foreground transition-transform group-hover:scale-110" />
        </div>
        <div>
          <div className="text-sm font-semibold text-foreground group-hover:text-foreground transition-colors">
            24/7 Care Desk
          </div>
          <div className="text-xs text-muted-foreground mt-0.5">
            Direct WhatsApp Coordination
          </div>
        </div>
      </div>
    </div>
  )
}
