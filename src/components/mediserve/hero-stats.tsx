import { ShieldCheck, Clock, FileCheck2, Headphones } from 'lucide-react'

export function HeroStats() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6 text-left">
      <div className="group flex items-start gap-3.5 p-3.5 rounded-[8px] border border-transparent hover:border-border hover:bg-card hover:shadow-layered hover:-translate-y-1.5 transition-all duration-200 cursor-default">
        <div className="h-10 w-10 rounded-[6px] bg-background border border-border flex items-center justify-center shrink-0 group-hover:border-primary/50 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110 group-hover:shadow-md transition-all duration-300 shadow-2xs">
          <ShieldCheck className="h-5 w-5 text-foreground group-hover:text-primary-foreground transition-all duration-300 group-hover:rotate-6" />
        </div>
        <div>
          <div className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
            NABH &amp; JCI
          </div>
          <div className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
            Accredited Hospital Network
          </div>
        </div>
      </div>

      <div className="group flex items-start gap-3.5 p-3.5 rounded-[8px] border border-transparent hover:border-border hover:bg-card hover:shadow-layered hover:-translate-y-1.5 transition-all duration-200 cursor-default">
        <div className="h-10 w-10 rounded-[6px] bg-background border border-border flex items-center justify-center shrink-0 group-hover:border-primary/50 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110 group-hover:shadow-md transition-all duration-300 shadow-2xs">
          <Clock className="h-5 w-5 text-foreground group-hover:text-primary-foreground transition-all duration-300 group-hover:rotate-12" />
        </div>
        <div>
          <div className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
            &lt; 24h Turnaround
          </div>
          <div className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
            Verified Surgeon Opinions
          </div>
        </div>
      </div>

      <div className="group flex items-start gap-3.5 p-3.5 rounded-[8px] border border-transparent hover:border-border hover:bg-card hover:shadow-layered hover:-translate-y-1.5 transition-all duration-200 cursor-default">
        <div className="h-10 w-10 rounded-[6px] bg-background border border-border flex items-center justify-center shrink-0 group-hover:border-primary/50 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110 group-hover:shadow-md transition-all duration-300 shadow-2xs">
          <FileCheck2 className="h-5 w-5 text-foreground group-hover:text-primary-foreground transition-all duration-300 group-hover:-rotate-6" />
        </div>
        <div>
          <div className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
            Zero Advisory Fees
          </div>
          <div className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
            100% Free Consultation Triage
          </div>
        </div>
      </div>

      <div className="group flex items-start gap-3.5 p-3.5 rounded-[8px] border border-transparent hover:border-border hover:bg-card hover:shadow-layered hover:-translate-y-1.5 transition-all duration-200 cursor-default">
        <div className="h-10 w-10 rounded-[6px] bg-background border border-border flex items-center justify-center shrink-0 group-hover:border-primary/50 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110 group-hover:shadow-md transition-all duration-300 shadow-2xs">
          <Headphones className="h-5 w-5 text-foreground group-hover:text-primary-foreground transition-all duration-300 group-hover:scale-115" />
        </div>
        <div>
          <div className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
            24/7 Care Desk
          </div>
          <div className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
            Direct WhatsApp Coordination
          </div>
        </div>
      </div>
    </div>
  )
}
