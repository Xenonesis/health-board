'use client'

import * as React from 'react'
import { InquiryFormData } from '@/lib/types'
import { FileDropzone } from '../form-fields/file-dropzone'
import { ArrowLeft, ArrowRight, ShieldCheck, Info } from 'lucide-react'

interface Step3ReportsProps {
  formData: InquiryFormData
  onUpdate: (fields: Partial<InquiryFormData>) => void
  onNext: () => void
  onBack: () => void
}

export function Step3Reports({ formData, onUpdate, onNext, onBack }: Step3ReportsProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-border pb-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight font-display">
            Upload Medical Scans &amp; Reports
          </h2>
          <span className="px-3 py-1 rounded-full bg-secondary text-[11px] font-mono font-bold text-muted-foreground border border-border">
            Optional
          </span>
        </div>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
          Upload any test results, MRI/CT scans, pathology reports, or discharge summaries. You can also share them later directly over WhatsApp.
        </p>
      </div>

      {/* Reassurance Banner */}
      <div className="p-4 sm:p-5 rounded-2xl border border-border bg-secondary/50 flex items-start gap-3 shadow-subtle">
        <ShieldCheck className="h-5 w-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="text-xs text-foreground space-y-1">
          <p className="font-bold text-emerald-800 dark:text-emerald-300">
            Encrypted Health Records Sanctuary
          </p>
          <p className="text-muted-foreground leading-relaxed">
            All files are encrypted in private healthcare storage and evaluated strictly by authorized hospital physicians and patient coordinators.
          </p>
        </div>
      </div>

      {/* File Dropzone */}
      <FileDropzone
        reports={formData.reports}
        onChange={(reports) => onUpdate({ reports })}
      />

      {/* Supporting Guidance */}
      <div className="p-4 rounded-2xl bg-secondary border border-border flex items-start gap-3 text-xs text-muted-foreground">
        <Info className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong className="font-semibold text-foreground">Helpful diagnostic documents include:</strong>{' '}
          Recent MRI/CT/PET scan reports, angiograms, blood panels, pathology/biopsy findings, or doctor prescription notes.
        </p>
      </div>

      {/* Navigation Buttons */}
      <div className="pt-4 border-t border-border flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="h-12 px-6 rounded-full border border-border hover:bg-secondary text-foreground font-semibold text-xs transition-colors flex items-center gap-2"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="w-full sm:w-auto min-w-[180px] h-12 px-7 rounded-full bg-primary hover:bg-primary/90 active:translate-y-[1px] text-primary-foreground font-semibold text-xs shadow-coral transition-colors flex items-center justify-center gap-2"
        >
          <span>Continue to Review</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
