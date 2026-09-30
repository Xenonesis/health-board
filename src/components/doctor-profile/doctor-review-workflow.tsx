import type { Doctor } from '@/lib/types'

interface DoctorReviewWorkflowProps {
  doctor: Doctor
}

export function DoctorReviewWorkflow({ doctor }: DoctorReviewWorkflowProps) {
  const doctorDisplayName = doctor.name.split(' ').slice(1).join(' ') || doctor.name

  return (
    <section className="p-6 sm:p-8 rounded-[8px] border border-border bg-[#fafafa] dark:bg-[#0c0c0c] space-y-6">
      <div className="space-y-1 border-b border-border pb-3">
        <div className="text-xs font-mono text-muted-foreground uppercase">Transparent Process</div>
        <h2 className="text-lg font-bold tracking-tight text-foreground">
          How Dr. {doctorDisplayName}'s Review Works
        </h2>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-[6px] bg-card border border-border space-y-2">
          <div className="h-7 w-7 rounded-full bg-primary text-primary-foreground text-xs font-bold font-mono flex items-center justify-center">
            1
          </div>
          <div className="text-xs font-bold text-foreground">Upload Medical Records</div>
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            Provide recent medical scans, discharge summaries, blood tests, and biopsy reports.
          </p>
        </div>

        <div className="p-4 rounded-[6px] bg-card border border-border space-y-2">
          <div className="h-7 w-7 rounded-full bg-primary text-primary-foreground text-xs font-bold font-mono flex items-center justify-center">
            2
          </div>
          <div className="text-xs font-bold text-foreground">Clinical Assessment</div>
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            {doctor.name} evaluates treatment feasibility, surgical options, and hospital stay duration.
          </p>
        </div>

        <div className="p-4 rounded-[6px] bg-card border border-border space-y-2">
          <div className="h-7 w-7 rounded-full bg-primary text-primary-foreground text-xs font-bold font-mono flex items-center justify-center">
            3
          </div>
          <div className="text-xs font-bold text-foreground">Treatment Proposal &amp; Quote</div>
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            Receive an itemized hospital quote, visa invitation letter, and personal medical coordinator.
          </p>
        </div>
      </div>
    </section>
  )
}
