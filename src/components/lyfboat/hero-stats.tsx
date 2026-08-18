import { ShieldCheck, Clock, FileCheck2, Headphones } from 'lucide-react'

export function HeroStats() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 text-left">
      <div className="flex items-start gap-3">
        <div className="h-9 w-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center shrink-0">
          <ShieldCheck className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
        </div>
        <div>
          <div className="text-sm font-bold text-foreground font-display">
            NABH &amp; JCI
          </div>
          <div className="text-xs text-muted-foreground mt-0.5">
            Accredited Hospital Network in India
          </div>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <div className="h-9 w-9 rounded-xl bg-secondary text-primary border border-border flex items-center justify-center shrink-0">
          <Clock className="h-5 w-5" />
        </div>
        <div>
          <div className="text-sm font-bold text-foreground font-display">
            &lt; 24h Turnaround
          </div>
          <div className="text-xs text-muted-foreground mt-0.5">
            Verified Specialist Doctor Opinions
          </div>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <div className="h-9 w-9 rounded-xl bg-accent text-primary border border-border flex items-center justify-center shrink-0">
          <FileCheck2 className="h-5 w-5" />
        </div>
        <div>
          <div className="text-sm font-bold text-foreground font-display">
            Zero Platform Fees
          </div>
          <div className="text-xs text-muted-foreground mt-0.5">
            100% Free Advisory &amp; Price Estimates
          </div>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <div className="h-9 w-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center shrink-0">
          <Headphones className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
        </div>
        <div>
          <div className="text-sm font-bold text-foreground font-display">
            24/7 Care Desk
          </div>
          <div className="text-xs text-muted-foreground mt-0.5">
            Direct WhatsApp Patient Assistance
          </div>
        </div>
      </div>
    </div>
  )
}
