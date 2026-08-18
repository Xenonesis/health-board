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
          <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
            Upload Medical Scans &amp; Reports
          </h2>
          <span className="px-2.5 py-0.5 rounded-[2px] bg-muted text-[11px] font-mono font-medium text-foreground border border-border">
            Optional
          </span>
        </div>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
          Upload any test results, MRI/CT scans, pathology reports, or discharge summaries. You can also share them later directly over WhatsApp.
        </p>
      </div>

      {/* Reassurance Banner */}
      <div className="p-4 rounded-[4px] border border-border bg-muted/40 flex items-start gap-3">
        <ShieldCheck className="h-4 w-4 text-foreground shrink-0 mt-0.5" aria-hidden="true" />
        <div className="text-xs text-foreground space-y-1">
          <p className="font-semibold text-foreground">
            Encrypted Health Records Protection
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
      <div className="p-4 rounded-[4px] bg-muted/40 border border-border flex items-start gap-3 text-xs text-muted-foreground">
        <Info className="h-4 w-4 text-foreground shrink-0 mt-0.5" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong className="font-medium text-foreground">Helpful diagnostic documents include:</strong>{' '}
          Recent MRI/CT/PET scan reports, angiograms, blood panels, pathology/biopsy findings, or doctor prescription notes.
        </p>
      </div>

      {/* Navigation Buttons */}
      <div className="pt-4 border-t border-border flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="h-11 px-5 rounded-[4px] border border-border hover:bg-accent text-foreground font-medium text-xs transition-colors flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="w-full sm:w-auto min-w-[180px] h-11 px-7 rounded-[4px] bg-primary hover:bg-[#222222] text-primary-foreground font-medium text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Continue to Review</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
