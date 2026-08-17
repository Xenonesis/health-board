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
import { cn } from '@/lib/utils'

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
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
          Review Your Medical Inquiry
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
          Please review your details before submitting. You can edit any section if needed.
        </p>
      </div>

      <div className="space-y-4">
        {/* Section 1: Patient Details */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
          <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2 font-semibold text-xs text-slate-800 dark:text-slate-200">
              <User className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
              <span>Patient Details</span>
            </div>
            <button
              type="button"
              onClick={() => onGoToStep(1)}
              className="text-xs text-sky-600 dark:text-sky-400 hover:text-sky-700 font-semibold flex items-center gap-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-sky-500 rounded px-1.5 py-0.5"
            >
              <Edit2 className="h-3 w-3" aria-hidden="true" />
              <span>Edit</span>
            </button>
          </div>

          <div className="p-4 grid gap-3 sm:grid-cols-2 text-xs">
            <div>
              <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Full Name</span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">{formData.patientName}</span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Email Address</span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">{formData.email}</span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Phone Number</span>
              <span className="font-mono text-slate-900 dark:text-slate-100">{fullPhoneDisplay}</span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 block text-[11px]">WhatsApp Number</span>
              <span className="font-mono text-slate-900 dark:text-slate-100">{fullWhatsAppDisplay}</span>
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Country of Residence</span>
              <span className="font-medium text-slate-900 dark:text-slate-100">{formData.country}</span>
              {formData.city && <span className="text-slate-500 ml-1">({formData.city})</span>}
            </div>
            <div>
              <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Age / Gender</span>
              <span className="font-medium text-slate-900 dark:text-slate-100">
                {formData.age} years • {formData.gender}
              </span>
            </div>
          </div>
        </div>

        {/* Section 2: Medical Information */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
          <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2 font-semibold text-xs text-slate-800 dark:text-slate-200">
              <Activity className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
              <span>Medical Information</span>
            </div>
            <button
              type="button"
              onClick={() => onGoToStep(2)}
              className="text-xs text-sky-600 dark:text-sky-400 hover:text-sky-700 font-semibold flex items-center gap-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-sky-500 rounded px-1.5 py-0.5"
            >
              <Edit2 className="h-3 w-3" aria-hidden="true" />
              <span>Edit</span>
            </button>
          </div>

          <div className="p-4 space-y-3 text-xs">
            <div>
              <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Treatment Required</span>
              <span className="font-bold text-sky-700 dark:text-sky-400 text-sm">
                {formData.treatmentName}
              </span>
              {formData.treatmentOther && (
                <p className="mt-1 text-slate-700 dark:text-slate-300 italic">
                  Note: {formData.treatmentOther}
                </p>
              )}
            </div>

            <div>
              <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Diagnosis &amp; Condition</span>
              <p className="text-slate-800 dark:text-slate-200 leading-relaxed bg-slate-50 dark:bg-slate-800/40 p-2.5 rounded-lg border border-slate-200 dark:border-slate-700/60 whitespace-pre-wrap">
                {formData.diagnosis}
              </p>
            </div>

            {(formData.medicalHistory || formData.currentCondition) && (
              <div className="grid gap-3 sm:grid-cols-2 pt-1 border-t border-slate-100 dark:border-slate-800">
                {formData.medicalHistory && (
                  <div>
                    <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Medical History</span>
                    <p className="text-slate-700 dark:text-slate-300">{formData.medicalHistory}</p>
                  </div>
                )}
                {formData.currentCondition && (
                  <div>
                    <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Current Condition</span>
                    <p className="text-slate-700 dark:text-slate-300">{formData.currentCondition}</p>
                  </div>
                )}
              </div>
            )}

            <div className="grid gap-3 sm:grid-cols-3 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div>
                <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Preferred Hospital</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">
                  {formData.preferredHospitalName || 'No preference'}
                </span>
              </div>
              <div>
                <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Preferred City</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">
                  {formData.preferredCity || 'No Preference'}
                </span>
              </div>
              <div>
                <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Travel Timeline</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">
                  {formData.travelTimeline || 'Just exploring options'}
                </span>
              </div>
            </div>

            {formData.additionalNotes && (
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400 block text-[11px]">Additional Notes</span>
                <p className="text-slate-700 dark:text-slate-300 italic">{formData.additionalNotes}</p>
              </div>
            )}
          </div>
        </div>

        {/* Section 3: Medical Reports */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
          <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2 font-semibold text-xs text-slate-800 dark:text-slate-200">
              <Paperclip className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
              <span>Medical Reports ({formData.reports.length})</span>
            </div>
            <button
              type="button"
              onClick={() => onGoToStep(3)}
              className="text-xs text-sky-600 dark:text-sky-400 hover:text-sky-700 font-semibold flex items-center gap-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-sky-500 rounded px-1.5 py-0.5"
            >
              <Edit2 className="h-3 w-3" aria-hidden="true" />
              <span>Edit</span>
            </button>
          </div>

          <div className="p-4 text-xs">
            {formData.reports.length === 0 ? (
              <p className="text-slate-500 dark:text-slate-400 italic">
                No documents uploaded yet. You can share your reports directly with your patient coordinator via WhatsApp.
              </p>
            ) : (
              <div className="grid gap-2 sm:grid-cols-2">
                {formData.reports.map((report) => (
                  <div
                    key={report.id}
                    className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 flex items-center gap-2"
                  >
                    {report.fileType.includes('pdf') ? (
                      <FileText className="h-4 w-4 text-red-500 shrink-0" />
                    ) : (
                      <FileImage className="h-4 w-4 text-sky-500 shrink-0" />
                    )}
                    <span className="font-medium text-slate-800 dark:text-slate-200 truncate flex-1">
                      {report.fileName}
                    </span>
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Section 4: Consent & Terms Checkbox */}
        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
          <label className="flex items-start gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              id="consentConfirmed"
              checked={formData.consentConfirmed}
              onChange={(e) => onUpdate({ consentConfirmed: e.target.checked })}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500 cursor-pointer shrink-0"
            />
            <span className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              I confirm that the information provided is accurate to the best of my knowledge and I consent to MediserveIndia using this information to assist with my medical inquiry.
            </span>
          </label>

          <p className="text-[11px] text-slate-500 dark:text-slate-400 pl-7 leading-relaxed">
            By submitting, you agree to our{' '}
            <span className="underline cursor-pointer hover:text-slate-700">Privacy Policy</span> and{' '}
            <span className="underline cursor-pointer hover:text-slate-700">Terms of Service</span>.
            We will never sell or share your data with unauthorized third parties.
          </p>

          {consentError && (
            <p role="alert" className="text-xs text-red-600 dark:text-red-400 font-medium pl-7">
              {consentError}
            </p>
          )}
        </div>
      </div>

      {/* Navigation & Submit CTA */}
      <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={isSubmitting}
          onClick={onBack}
          className="h-12 px-5 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 flex items-center gap-2 disabled:opacity-50"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back</span>
        </button>

        <button
          type="button"
          disabled={isSubmitting}
          onClick={onSubmit}
          className="w-full sm:w-auto min-w-[200px] h-12 px-7 rounded-lg bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white font-bold text-sm shadow-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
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
