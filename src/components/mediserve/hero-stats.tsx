import { ShieldCheck, Clock, FileCheck2, Headphones } from 'lucide-react'

export function HeroStats() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 text-left">
      <div className="flex items-start gap-3">
        <div className="h-8 w-8 rounded-[4px] bg-background border border-border flex items-center justify-center shrink-0">
          <ShieldCheck className="h-4 w-4 text-foreground" />
        </div>
        <div>
          <div className="text-sm font-semibold text-foreground">
            NABH &amp; JCI
          </div>
          <div className="text-xs text-muted-foreground mt-0.5">
            Accredited Hospital Network
          </div>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <div className="h-8 w-8 rounded-[4px] bg-background border border-border flex items-center justify-center shrink-0">
          <Clock className="h-4 w-4 text-foreground" />
        </div>
        <div>
          <div className="text-sm font-semibold text-foreground">
            &lt; 24h Turnaround
          </div>
          <div className="text-xs text-muted-foreground mt-0.5">
            Verified Surgeon Panel Opinions
          </div>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <div className="h-8 w-8 rounded-[4px] bg-background border border-border flex items-center justify-center shrink-0">
          <FileCheck2 className="h-4 w-4 text-foreground" />
        </div>
        <div>
          <div className="text-sm font-semibold text-foreground">
            Zero Advisory Fees
          </div>
          <div className="text-xs text-muted-foreground mt-0.5">
            100% Free Consultation Triage
          </div>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <div className="h-8 w-8 rounded-[4px] bg-background border border-border flex items-center justify-center shrink-0">
          <Headphones className="h-4 w-4 text-foreground" />
        </div>
        <div>
          <div className="text-sm font-semibold text-foreground">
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
