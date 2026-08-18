'use client'

import * as React from 'react'
import { InquiryFormData } from '@/lib/types'
import {
  ArrowLeft,
  Edit2,
  FileText,
  FileImage,
  Send,
  Loader2,
  User,
  Activity,
  Paperclip,
  CheckCircle2,
} from 'lucide-react'

interface Step4ReviewProps {
  formData: InquiryFormData
  isSubmitting: boolean
  consentError?: string
  onUpdate: (fields: Partial<InquiryFormData>) => void
  onGoToStep: (step: number) => void
  onSubmit: () => void
  onBack: () => void
}

export function Step4Review({
  formData,
  isSubmitting,
  consentError,
  onUpdate,
  onGoToStep,
  onSubmit,
  onBack,
}: Step4ReviewProps) {
  const fullPhoneDisplay = `${formData.countryDialCode} ${formData.phone}`
  const fullWhatsAppDisplay = `${formData.whatsappDialCode} ${formData.whatsapp}`

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-[#EFECE6] dark:border-white/10 pb-4">
        <h2 className="text-xl sm:text-2xl font-bold text-[#1E1A14] dark:text-[#F4F0E8] tracking-tight">
          Review Your Medical Inquiry
        </h2>
        <p className="text-xs sm:text-sm text-[#6E675F] dark:text-[#A69E94] mt-1 leading-relaxed">
          Confirm your details below. You can return to edit any section before final submission.
        </p>
      </div>

      <div className="space-y-4">
        {/* Section 1: Patient Details */}
        <div className="rounded-2xl border border-[#EFECE6] dark:border-white/10 bg-white dark:bg-[#1F1B16] overflow-hidden shadow-subtle">
          <div className="p-4 bg-[#FAF8F4] dark:bg-white/5 border-b border-[#EFECE6] dark:border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2 font-bold text-xs text-[#1E1A14] dark:text-[#F4F0E8]">
              <User className="h-4 w-4 text-[#E85D42]" aria-hidden="true" />
              <span>Patient Details</span>
            </div>
            <button
              type="button"
              onClick={() => onGoToStep(1)}
              className="text-xs text-[#E85D42] hover:underline font-semibold flex items-center gap-1 px-2.5 py-1 rounded-full bg-white dark:bg-white/10 border border-[#EFECE6] dark:border-white/10"
            >
              <Edit2 className="h-3 w-3" aria-hidden="true" />
              <span>Edit</span>
            </button>
          </div>

          <div className="p-5 grid gap-4 sm:grid-cols-2 text-xs">
            <div>
              <span className="text-[#6E675F] dark:text-[#A69E94] block text-[11px]">Full Name</span>
              <span className="font-bold text-[#1E1A14] dark:text-[#F4F0E8]">{formData.patientName}</span>
            </div>
            <div>
              <span className="text-[#6E675F] dark:text-[#A69E94] block text-[11px]">Email Address</span>
              <span className="font-semibold text-[#1E1A14] dark:text-[#F4F0E8]">{formData.email}</span>
            </div>
            <div>
              <span className="text-[#6E675F] dark:text-[#A69E94] block text-[11px]">Phone Number</span>
              <span className="font-mono text-[#1E1A14] dark:text-[#F4F0E8]">{fullPhoneDisplay}</span>
            </div>
            <div>
              <span className="text-[#6E675F] dark:text-[#A69E94] block text-[11px]">WhatsApp Number</span>
              <span className="font-mono text-[#1E1A14] dark:text-[#F4F0E8]">{fullWhatsAppDisplay}</span>
            </div>
            <div>
              <span className="text-[#6E675F] dark:text-[#A69E94] block text-[11px]">Country of Residence</span>
              <span className="font-medium text-[#1E1A14] dark:text-[#F4F0E8]">{formData.country}</span>
              {formData.city && <span className="text-[#6E675F] ml-1">({formData.city})</span>}
            </div>
            <div>
              <span className="text-[#6E675F] dark:text-[#A69E94] block text-[11px]">Age / Gender</span>
              <span className="font-medium text-[#1E1A14] dark:text-[#F4F0E8]">
                {formData.age} years • {formData.gender}
              </span>
            </div>
          </div>
        </div>

        {/* Section 2: Medical Information */}
        <div className="rounded-2xl border border-[#EFECE6] dark:border-white/10 bg-white dark:bg-[#1F1B16] overflow-hidden shadow-subtle">
          <div className="p-4 bg-[#FAF8F4] dark:bg-white/5 border-b border-[#EFECE6] dark:border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2 font-bold text-xs text-[#1E1A14] dark:text-[#F4F0E8]">
              <Activity className="h-4 w-4 text-[#E85D42]" aria-hidden="true" />
              <span>Medical Information</span>
            </div>
            <button
              type="button"
              onClick={() => onGoToStep(2)}
              className="text-xs text-[#E85D42] hover:underline font-semibold flex items-center gap-1 px-2.5 py-1 rounded-full bg-white dark:bg-white/10 border border-[#EFECE6] dark:border-white/10"
            >
              <Edit2 className="h-3 w-3" aria-hidden="true" />
              <span>Edit</span>
            </button>
          </div>

          <div className="p-5 space-y-4 text-xs">
            <div>
              <span className="text-[#6E675F] dark:text-[#A69E94] block text-[11px]">Treatment Required</span>
              <span className="font-bold text-[#E85D42] text-sm">
                {formData.treatmentName}
              </span>
              {formData.treatmentOther && (
                <p className="mt-1 text-[#6E675F] dark:text-[#A69E94] italic">
                  Note: {formData.treatmentOther}
                </p>
              )}
            </div>

            <div>
              <span className="text-[#6E675F] dark:text-[#A69E94] block text-[11px]">Diagnosis &amp; Condition</span>
              <p className="text-[#1E1A14] dark:text-[#F4F0E8] leading-relaxed bg-[#FAF8F4] dark:bg-white/5 p-3.5 rounded-2xl border border-[#EFECE6] dark:border-white/10 whitespace-pre-wrap">
                {formData.diagnosis}
              </p>
            </div>

            {(formData.medicalHistory || formData.currentCondition) && (
              <div className="grid gap-3 sm:grid-cols-2 pt-2 border-t border-[#EFECE6] dark:border-white/10">
                {formData.medicalHistory && (
                  <div>
                    <span className="text-[#6E675F] dark:text-[#A69E94] block text-[11px]">Medical History</span>
                    <p className="text-[#1E1A14] dark:text-[#F4F0E8]">{formData.medicalHistory}</p>
                  </div>
                )}
                {formData.currentCondition && (
                  <div>
                    <span className="text-[#6E675F] dark:text-[#A69E94] block text-[11px]">Current Condition</span>
                    <p className="text-[#1E1A14] dark:text-[#F4F0E8]">{formData.currentCondition}</p>
                  </div>
                )}
              </div>
            )}

            <div className="grid gap-3 sm:grid-cols-3 pt-2 border-t border-[#EFECE6] dark:border-white/10">
              <div>
                <span className="text-[#6E675F] dark:text-[#A69E94] block text-[11px]">Preferred Hospital</span>
                <span className="font-medium text-[#1E1A14] dark:text-[#F4F0E8]">
                  {formData.preferredHospitalName || 'No preference'}
                </span>
              </div>
              <div>
                <span className="text-[#6E675F] dark:text-[#A69E94] block text-[11px]">Preferred City</span>
                <span className="font-medium text-[#1E1A14] dark:text-[#F4F0E8]">
                  {formData.preferredCity || 'No Preference'}
                </span>
              </div>
              <div>
                <span className="text-[#6E675F] dark:text-[#A69E94] block text-[11px]">Travel Timeline</span>
                <span className="font-medium text-[#1E1A14] dark:text-[#F4F0E8]">
                  {formData.travelTimeline || 'Just exploring options'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Medical Reports */}
        <div className="rounded-2xl border border-[#EFECE6] dark:border-white/10 bg-white dark:bg-[#1F1B16] overflow-hidden shadow-subtle">
          <div className="p-4 bg-[#FAF8F4] dark:bg-white/5 border-b border-[#EFECE6] dark:border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2 font-bold text-xs text-[#1E1A14] dark:text-[#F4F0E8]">
              <Paperclip className="h-4 w-4 text-[#E85D42]" aria-hidden="true" />
              <span>Medical Reports ({formData.reports.length})</span>
            </div>
            <button
              type="button"
              onClick={() => onGoToStep(3)}
              className="text-xs text-[#E85D42] hover:underline font-semibold flex items-center gap-1 px-2.5 py-1 rounded-full bg-white dark:bg-white/10 border border-[#EFECE6] dark:border-white/10"
            >
              <Edit2 className="h-3 w-3" aria-hidden="true" />
              <span>Edit</span>
            </button>
          </div>

          <div className="p-5 text-xs">
            {formData.reports.length === 0 ? (
              <p className="text-[#6E675F] dark:text-[#A69E94] italic">
                No documents uploaded yet. You can share your diagnostic scans directly via WhatsApp.
              </p>
            ) : (
              <div className="grid gap-2.5 sm:grid-cols-2">
                {formData.reports.map((report) => (
                  <div
                    key={report.id}
                    className="p-3 rounded-2xl border border-[#EFECE6] dark:border-white/10 bg-[#FAF8F4] dark:bg-white/5 flex items-center gap-2.5"
                  >
                    {report.fileType.includes('pdf') ? (
                      <FileText className="h-4 w-4 text-[#E85D42] shrink-0" />
                    ) : (
                      <FileImage className="h-4 w-4 text-[#2D5A43] shrink-0" />
                    )}
                    <span className="font-medium text-[#1E1A14] dark:text-[#F4F0E8] truncate flex-1">
                      {report.fileName}
                    </span>
                    <CheckCircle2 className="h-4 w-4 text-[#2D5A43] shrink-0" />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Section 4: Consent & Terms Checkbox */}
        <div className="p-5 rounded-2xl border border-[#EFECE6] dark:border-white/10 bg-white dark:bg-[#1F1B16] space-y-3 shadow-subtle">
          <label className="flex items-start gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              id="consentConfirmed"
              checked={formData.consentConfirmed}
              onChange={(e) => onUpdate({ consentConfirmed: e.target.checked })}
              className="mt-0.5 h-4 w-4 rounded border-[#E4DFD7] text-[#E85D42] focus:ring-[#E85D42] cursor-pointer shrink-0"
            />
            <span className="text-xs text-[#1E1A14] dark:text-[#F4F0E8] leading-relaxed">
              I confirm that the information provided is accurate and consent to MediserveIndia using this information to obtain specialist medical opinions and cost comparisons.
            </span>
          </label>

          <p className="text-[11px] text-[#6E675F] dark:text-[#A69E94] pl-7 leading-relaxed">
            By submitting, you agree to our{' '}
            <span className="underline cursor-pointer hover:text-[#1E1A14]">HIPAA Privacy Policy</span> and{' '}
            <span className="underline cursor-pointer hover:text-[#1E1A14]">Terms of Service</span>.
          </p>

          {consentError && (
            <p role="alert" className="text-xs text-red-600 font-medium pl-7">
              {consentError}
            </p>
          )}
        </div>
      </div>

      {/* Navigation & Submit CTA */}
      <div className="pt-4 border-t border-[#EFECE6] dark:border-white/10 flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={isSubmitting}
          onClick={onBack}
          className="h-12 px-6 rounded-full border border-[#EFECE6] dark:border-white/10 hover:bg-[#F2EFE9] text-[#1E1A14] dark:text-[#F4F0E8] font-semibold text-xs transition-colors flex items-center gap-2 disabled:opacity-50"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back</span>
        </button>

        <button
          type="button"
          disabled={isSubmitting}
          onClick={onSubmit}
          className="w-full sm:w-auto min-w-[220px] h-12 px-8 rounded-full bg-[#E85D42] hover:bg-[#DE5238] active:scale-[0.98] text-white font-bold text-xs shadow-coral transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Submitting Inquiry…</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Submit Medical Inquiry</span>
            </>
          )}
        </button>
      </div>
    </div>
  )
}
