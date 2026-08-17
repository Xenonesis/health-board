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
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
            Upload Medical Reports
          </h2>
          <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
            Optional
          </span>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
          Upload any reports that may help us understand the medical case. You can also submit the inquiry without reports and provide them later via WhatsApp.
        </p>
      </div>

      {/* Reassurance Banner */}
      <div className="p-4 rounded-xl border border-sky-200 dark:border-sky-900/60 bg-sky-50/60 dark:bg-sky-950/20 flex items-start gap-3">
        <ShieldCheck className="h-5 w-5 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="text-xs text-slate-700 dark:text-slate-300 space-y-1">
          <p className="font-semibold text-sky-950 dark:text-sky-200">
            Confidential Medical Handling
          </p>
          <p className="leading-relaxed">
            All documents are stored in secure private healthcare storage and reviewed exclusively by authorized hospital doctors and patient coordinators.
          </p>
        </div>
      </div>

      {/* File Dropzone */}
      <FileDropzone
        reports={formData.reports}
        onChange={(reports) => onUpdate({ reports })}
      />

      {/* Supporting Guidance */}
      <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400">
        <Info className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong className="font-semibold text-slate-700 dark:text-slate-300">Helpful reports include:</strong>{' '}
          Recent MRI/CT scan reports, blood work, discharge summaries, biopsy reports, or doctor prescription slips.
        </p>
      </div>

      {/* Navigation Buttons */}
      <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="h-12 px-5 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 flex items-center gap-2"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="w-full sm:w-auto min-w-[160px] h-12 px-6 rounded-lg bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white font-semibold text-sm shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 flex items-center justify-center gap-2"
        >
          <span>Continue to Review</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
