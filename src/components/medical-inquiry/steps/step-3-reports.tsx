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
      <div className="border-b border-[#EFECE6] dark:border-white/10 pb-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl sm:text-2xl font-bold text-[#1E1A14] dark:text-[#F4F0E8] tracking-tight">
            Upload Medical Reports
          </h2>
          <span className="px-3 py-1 rounded-full bg-[#F2EFE9] dark:bg-white/10 text-[11px] font-mono font-bold text-[#6E675F] dark:text-[#A69E94]">
            Optional
          </span>
        </div>
        <p className="text-xs sm:text-sm text-[#6E675F] dark:text-[#A69E94] mt-1 leading-relaxed">
          Upload any test results, MRI/CT scans, or discharge summaries. You can also share them later directly over WhatsApp.
        </p>
      </div>

      {/* Reassurance Banner */}
      <div className="p-4 sm:p-5 rounded-2xl border border-[#EFECE6] dark:border-white/10 bg-[#FAF8F4] dark:bg-white/5 flex items-start gap-3 shadow-subtle">
        <ShieldCheck className="h-5 w-5 text-[#2D5A43] dark:text-[#366A50] shrink-0 mt-0.5" aria-hidden="true" />
        <div className="text-xs text-[#1E1A14] dark:text-[#F4F0E8] space-y-1">
          <p className="font-bold text-[#2D5A43] dark:text-[#366A50]">
            Confidential Healthcare Sanctuary
          </p>
          <p className="text-[#6E675F] dark:text-[#A69E94] leading-relaxed">
            All files are encrypted in private storage and reviewed strictly by authorized physicians and patient coordinators.
          </p>
        </div>
      </div>

      {/* File Dropzone */}
      <FileDropzone
        reports={formData.reports}
        onChange={(reports) => onUpdate({ reports })}
      />

      {/* Supporting Guidance */}
      <div className="p-4 rounded-2xl bg-[#F2EFE9] dark:bg-white/5 border border-[#EFECE6] dark:border-white/10 flex items-start gap-3 text-xs text-[#6E675F] dark:text-[#A69E94]">
        <Info className="h-4 w-4 text-[#E85D42] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong className="font-semibold text-[#1E1A14] dark:text-[#F4F0E8]">Helpful documents include:</strong>{' '}
          Recent MRI/CT scan reports, blood tests, pathology summaries, biopsy findings, or doctor prescription notes.
        </p>
      </div>

      {/* Navigation Buttons */}
      <div className="pt-4 border-t border-[#EFECE6] dark:border-white/10 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="h-12 px-6 rounded-full border border-[#EFECE6] dark:border-white/10 hover:bg-[#F2EFE9] text-[#1E1A14] dark:text-[#F4F0E8] font-semibold text-xs transition-colors flex items-center gap-2"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="w-full sm:w-auto min-w-[180px] h-12 px-7 rounded-full bg-[#E85D42] hover:bg-[#DE5238] active:scale-[0.98] text-white font-semibold text-xs shadow-coral transition-all flex items-center justify-center gap-2"
        >
          <span>Continue to Review</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
