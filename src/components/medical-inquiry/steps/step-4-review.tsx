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
      <div className="border-b border-border pb-4">
        <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
          Review Your Medical Inquiry
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
          Please verify your case information before submitting to our hospital doctor panel.
        </p>
      </div>

      <div className="space-y-4">
        {/* Card 1: Personal & Contact Details (8px geometry) */}
        <div className="p-5 rounded-[8px] bg-card border border-border space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-foreground font-semibold text-xs">
              <User className="h-4 w-4" />
              <span className="eyebrow-uppercase-sm text-foreground">Patient &amp; Contact</span>
            </div>
            <button
              type="button"
              onClick={() => onGoToStep(1)}
              className="text-xs text-foreground hover:underline flex items-center gap-1 font-medium cursor-pointer"
            >
              <Edit2 className="h-3 w-3" />
              <span>Edit</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1 border-t border-border">
            <div>
              <span className="text-muted-foreground block text-[11px]">Full Name:</span>
              <span className="font-semibold text-foreground">{formData.patientName || '—'}</span>
            </div>
            <div>
              <span className="text-muted-foreground block text-[11px]">Email Address:</span>
              <span className="font-semibold text-foreground break-all">{formData.email || '—'}</span>
            </div>
            <div>
              <span className="text-muted-foreground block text-[11px]">Phone Number:</span>
              <span className="font-mono font-semibold text-foreground">{fullPhoneDisplay}</span>
            </div>
            <div>
              <span className="text-muted-foreground block text-[11px]">WhatsApp:</span>
              <span className="font-mono font-semibold text-foreground">{fullWhatsAppDisplay}</span>
            </div>
            <div>
              <span className="text-muted-foreground block text-[11px]">Residence Country &amp; City:</span>
              <span className="font-semibold text-foreground">
                {formData.country} {formData.city ? `(${formData.city})` : ''}
              </span>
            </div>
            {(formData.age || formData.gender) && (
              <div>
                <span className="text-muted-foreground block text-[11px]">Age &amp; Gender:</span>
                <span className="font-semibold text-foreground">
                  {formData.age ? `${formData.age} yrs` : ''} {formData.gender ? `· ${formData.gender}` : ''}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Card 2: Medical Details */}
        <div className="p-5 rounded-[8px] bg-card border border-border space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-foreground font-semibold text-xs">
              <Activity className="h-4 w-4" />
              <span className="eyebrow-uppercase-sm text-foreground">Medical Requirements</span>
            </div>
            <button
              type="button"
              onClick={() => onGoToStep(2)}
              className="text-xs text-foreground hover:underline flex items-center gap-1 font-medium cursor-pointer"
            >
              <Edit2 className="h-3 w-3" />
              <span>Edit</span>
            </button>
          </div>

          <div className="space-y-3 text-xs pt-1 border-t border-border">
            <div>
              <span className="text-muted-foreground block text-[11px]">Treatment / Speciality:</span>
              <span className="font-semibold text-foreground text-sm">
                {formData.treatmentName === 'Other / Not Sure' && formData.treatmentOther
                  ? formData.treatmentOther
                  : formData.treatmentName || '—'}
              </span>
            </div>

            <div>
              <span className="text-muted-foreground block text-[11px]">Diagnosis &amp; Symptoms:</span>
              <p className="text-foreground leading-relaxed whitespace-pre-wrap bg-muted/50 p-3 rounded-[4px] border border-border mt-1 text-xs">
                {formData.diagnosis || '—'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <span className="text-muted-foreground block text-[11px]">Hospital Preference:</span>
                <span className="font-semibold text-foreground">
                  {formData.preferredHospitalName || 'No Preference'}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground block text-[11px]">Travel Timeline &amp; City:</span>
                <span className="font-semibold text-foreground">
                  {formData.travelTimeline || 'Not sure'} · {formData.preferredCity || 'No Preference'}
                </span>
              </div>
            </div>

            {formData.additionalNotes && (
              <div>
                <span className="text-muted-foreground block text-[11px]">Additional Notes:</span>
                <p className="text-muted-foreground italic mt-0.5">{formData.additionalNotes}</p>
              </div>
            )}
          </div>
        </div>

        {/* Card 3: Uploaded Reports */}
        <div className="p-5 rounded-[8px] bg-card border border-border space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-foreground font-semibold text-xs">
              <Paperclip className="h-4 w-4" />
              <span className="eyebrow-uppercase-sm text-foreground">Attached Medical Reports</span>
            </div>
            <button
              type="button"
              onClick={() => onGoToStep(3)}
              className="text-xs text-foreground hover:underline flex items-center gap-1 font-medium cursor-pointer"
            >
              <Edit2 className="h-3 w-3" />
              <span>Edit</span>
            </button>
          </div>

          <div className="pt-1 border-t border-border">
            {formData.reports.length === 0 ? (
              <p className="text-xs text-muted-foreground py-2">
                No reports uploaded. You can share reports directly with your coordinator over WhatsApp.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
                {formData.reports.map((report) => {
                  const isImage = report.fileType.startsWith('image/')
                  return (
                    <div
                      key={report.id}
                      className="flex items-center gap-2.5 p-2.5 rounded-[4px] bg-muted/40 border border-border text-xs"
                    >
                      {isImage ? (
                        <FileImage className="h-4 w-4 text-foreground shrink-0" />
                      ) : (
                        <FileText className="h-4 w-4 text-foreground shrink-0" />
                      )}
                      <span className="truncate font-medium text-foreground">{report.fileName}</span>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        {/* Consent Checkbox */}
        <div className="p-5 rounded-[8px] bg-muted/40 border border-border space-y-3">
          <label className="flex items-start gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              id="consentConfirmed"
              checked={formData.consentConfirmed}
              onChange={(e) => onUpdate({ consentConfirmed: e.target.checked })}
              className="h-4 w-4 mt-0.5 rounded-[2px] border-border text-foreground focus:ring-1 focus:ring-foreground cursor-pointer shrink-0"
            />
            <span className="text-xs text-foreground leading-relaxed">
              I consent to MediserveIndia securely storing my diagnostic records and sharing them with accredited partner hospital review panels for medical evaluation and quote preparation. <span className="text-foreground">*</span>
            </span>
          </label>
          {consentError && (
            <p role="alert" className="text-xs text-destructive font-medium pl-7">
              {consentError}
            </p>
          )}
        </div>
      </div>

      {/* Navigation & Submit CTA */}
      <div className="pt-4 border-t border-border flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          disabled={isSubmitting}
          className="h-11 px-5 rounded-[4px] border border-border hover:bg-accent text-foreground font-medium text-xs transition-colors flex items-center gap-2 disabled:opacity-50 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back</span>
        </button>

        <button
          type="button"
          onClick={onSubmit}
          disabled={isSubmitting}
          className="w-full sm:w-auto min-w-[220px] h-11 px-7 rounded-[4px] bg-primary hover:bg-[#222222] text-primary-foreground font-medium text-xs transition-colors flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
        >
          {isSubmitting ? (
            <div className="flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Submitting Medical Case...</span>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Send className="h-4 w-4" />
              <span>Submit Inquiry &amp; Get Doctor Opinion</span>
            </div>
          )}
        </button>
      </div>
    </div>
  )
}
