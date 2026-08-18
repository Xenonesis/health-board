'use client'

import * as React from 'react'
import { InquiryFormData } from '@/lib/types'
import {
  step1PersonalSchema,
  step2MedicalSchema,
  step4ConsentSchema,
} from '@/lib/inquiry-schema'
import { InquiryProgress } from './inquiry-progress'
import { TrustSidebar } from './trust-sidebar'
import { Step1Personal } from './steps/step-1-personal'
import { Step2Medical } from './steps/step-2-medical'
import { Step3Reports } from './steps/step-3-reports'
import { Step4Review } from './steps/step-4-review'
import { StepSuccess } from './step-success'
import { DEFAULT_COUNTRY } from '@/lib/country-data'
import { AlertCircle, X } from 'lucide-react'

const DRAFT_STORAGE_KEY = 'msi_inquiry_draft_v1'

const INITIAL_FORM_DATA: InquiryFormData = {
  // Step 1: Personal
  patientName: '',
  email: '',
  countryDialCode: DEFAULT_COUNTRY.dialCode,
  phone: '',
  whatsappDialCode: DEFAULT_COUNTRY.dialCode,
  whatsapp: '',
  sameAsPhone: false,
  country: DEFAULT_COUNTRY.name,
  city: '',
  age: '',
  gender: '',

  // Step 2: Medical
  treatmentId: '',
  treatmentName: '',
  treatmentOther: '',
  diagnosis: '',
  medicalHistory: '',
  currentCondition: '',
  preferredHospitalId: '',
  preferredHospitalName: 'No preference',
  preferredCity: 'No Preference',
  travelTimeline: 'Just exploring options',
  additionalNotes: '',

  // Step 3: Reports
  reports: [],

  // Step 4: Consent
  consentConfirmed: false,
}

export function MedicalInquiryContainer() {
  const [currentStep, setCurrentStep] = React.useState<number>(1)
  const [highestStep, setHighestStep] = React.useState<number>(1)
  const [formData, setFormData] = React.useState<InquiryFormData>(INITIAL_FORM_DATA)
  const [errors, setErrors] = React.useState<Record<string, string>>({})
  const [consentError, setConsentError] = React.useState<string | undefined>(undefined)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [serverError, setServerError] = React.useState<string | null>(null)
  const [submittedReference, setSubmittedReference] = React.useState<string | null>(null)

  // 1. Load saved non-sensitive draft on mount
  React.useEffect(() => {
    try {
      const saved = localStorage.getItem(DRAFT_STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        setFormData((prev) => ({
          ...prev,
          ...parsed,
          // Always keep consent unchecked on reload
          consentConfirmed: false,
        }))
      }
    } catch (err) {
      console.warn('Draft load warning:', err)
    }
  }, [])

  // 2. Persist draft changes
  React.useEffect(() => {
    if (!submittedReference) {
      try {
        const draftToSave = {
          ...formData,
          // Exclude consent
          consentConfirmed: false,
        }
        localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draftToSave))
      } catch (err) {
        console.warn('Draft save warning:', err)
      }
    }
  }, [formData, submittedReference])

  // Update form fields helper
  const handleUpdate = (fields: Partial<InquiryFormData>) => {
    setFormData((prev) => ({ ...prev, ...fields }))
    // Clear specific field errors
    if (Object.keys(errors).length > 0) {
      const updatedErrors = { ...errors }
      Object.keys(fields).forEach((key) => {
        delete updatedErrors[key]
      })
      setErrors(updatedErrors)
    }
    if (fields.consentConfirmed) {
      setConsentError(undefined)
    }
  }

  // Step 1 Validation & Proceed
  const handleStep1Next = () => {
    setErrors({})
    setServerError(null)

    const step1Data = {
      patientName: formData.patientName,
      email: formData.email,
      countryDialCode: formData.countryDialCode,
      phone: formData.phone,
      whatsappDialCode: formData.whatsappDialCode,
      whatsapp: formData.whatsapp,
      sameAsPhone: formData.sameAsPhone,
      country: formData.country,
      city: formData.city,
      age: formData.age,
      gender: formData.gender,
    }

    const result = step1PersonalSchema.safeParse(step1Data)
    if (!result.success) {
      const fieldErrors: Record<string, string> = {}
      result.error.issues.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0] as string] = err.message
        }
      })
      setErrors(fieldErrors)
      // Focus first error field if available
      const firstField = result.error.issues[0]?.path[0]
      if (firstField && typeof document !== 'undefined') {
        const el = document.getElementById(firstField as string)
        el?.focus()
      }
      return
    }

    setCurrentStep(2)
    setHighestStep((prev) => Math.max(prev, 2))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Step 2 Validation & Proceed
  const handleStep2Next = () => {
    setErrors({})
    setServerError(null)

    const step2Data = {
      treatmentId: formData.treatmentId,
      treatmentName: formData.treatmentName,
      treatmentOther: formData.treatmentOther,
      diagnosis: formData.diagnosis,
      medicalHistory: formData.medicalHistory,
      currentCondition: formData.currentCondition,
      preferredHospitalId: formData.preferredHospitalId,
      preferredHospitalName: formData.preferredHospitalName,
      preferredCity: formData.preferredCity,
      travelTimeline: formData.travelTimeline,
      additionalNotes: formData.additionalNotes,
    }

    const result = step2MedicalSchema.safeParse(step2Data)
    if (!result.success) {
      const fieldErrors: Record<string, string> = {}
      result.error.issues.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0] as string] = err.message
        }
      })
      setErrors(fieldErrors)
      const firstField = result.error.issues[0]?.path[0]
      if (firstField && typeof document !== 'undefined') {
        const el = document.getElementById(firstField as string)
        el?.focus()
      }
      return
    }

    setCurrentStep(3)
    setHighestStep((prev) => Math.max(prev, 3))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Step 3 Next (Reports are optional)
  const handleStep3Next = () => {
    setErrors({})
    setServerError(null)
    setCurrentStep(4)
    setHighestStep((prev) => Math.max(prev, 4))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Step 4 Final Submit
  const handleSubmit = async () => {
    setServerError(null)
    setConsentError(undefined)

    // Validate consent
    const consentResult = step4ConsentSchema.safeParse({
      consentConfirmed: formData.consentConfirmed,
    })

    if (!consentResult.success) {
      setConsentError('Please confirm your consent to submit the medical inquiry.')
      return
    }

    setIsSubmitting(true)

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit medical inquiry.')
      }

      // Success! Clear local draft
      try {
        localStorage.removeItem(DRAFT_STORAGE_KEY)
      } catch (e) {
        // ignore
      }

      setSubmittedReference(data.referenceNumber)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (err: any) {
      console.error('Submission error:', err)
      setServerError(
        err.message ||
          "We couldn't submit your inquiry. Your information has been preserved. Please try again."
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  // Reset form to submit another inquiry
  const handleReset = () => {
    setFormData(INITIAL_FORM_DATA)
    setSubmittedReference(null)
    setCurrentStep(1)
    setHighestStep(1)
    setErrors({})
    setServerError(null)
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14">
      {/* Page Title & Trust Header */}
      {!submittedReference && (
        <div className="mb-8 sm:mb-12 text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F2EFE9] dark:bg-white/10 border border-[#EFECE6] dark:border-white/10 text-[#E85D42] dark:text-[#EB5A3C] font-mono text-[11px] font-bold uppercase tracking-wider shadow-subtle">
            <span>Patients, not Paperwork</span>
          </div>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-[#1E1A14] dark:text-[#F4F0E8] tracking-tight text-balance">
            Get Medical Assistance in India
          </h1>
          <p className="text-xs sm:text-base text-[#6E675F] dark:text-[#A69E94] leading-relaxed max-w-xl mx-auto text-balance">
            Share your medical history and diagnostic reports securely. Our medical team obtains direct doctor opinions and transparent hospital quotes for you.
          </p>
        </div>
      )}

      {/* Main Grid Layout: Form Container (60%) + Trust Sidebar (40%) */}
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {/* Left Column: Form & Stepper */}
        <div
          className={
            submittedReference
              ? 'lg:col-span-12'
              : 'lg:col-span-8 space-y-6'
          }
        >
          {/* Progress Indicator */}
          {!submittedReference && (
            <InquiryProgress
              currentStep={currentStep}
              highestCompletedStep={highestStep}
              onStepClick={(step) => {
                if (step <= highestStep) {
                  setCurrentStep(step)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }
              }}
            />
          )}

          {/* Server Error Alert Banner */}
          {serverError && (
            <div
              role="alert"
              aria-live="polite"
              className="p-4 rounded-2xl border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/30 text-xs sm:text-sm text-red-700 dark:text-red-300 flex items-start justify-between gap-3 shadow-subtle"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">{serverError}</p>
              </div>
              <button
                type="button"
                onClick={() => setServerError(null)}
                className="text-red-500 hover:text-red-700"
                aria-label="Dismiss error"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Form Card Container */}
          <div className="rounded-3xl border border-[#EFECE6] dark:border-white/10 bg-[#FFFFFF] dark:bg-[#1F1B16] p-6 sm:p-10 shadow-warm-card">
            {submittedReference ? (
              <StepSuccess
                referenceNumber={submittedReference}
                patientName={formData.patientName}
                treatmentName={formData.treatmentName}
                whatsappNumber={formData.whatsapp}
                onResetForm={handleReset}
              />
            ) : (
              <>
                {currentStep === 1 && (
                  <Step1Personal
                    formData={formData}
                    errors={errors}
                    onUpdate={handleUpdate}
                    onNext={handleStep1Next}
                  />
                )}

                {currentStep === 2 && (
                  <Step2Medical
                    formData={formData}
                    errors={errors}
                    onUpdate={handleUpdate}
                    onNext={handleStep2Next}
                    onBack={() => setCurrentStep(1)}
                  />
                )}

                {currentStep === 3 && (
                  <Step3Reports
                    formData={formData}
                    onUpdate={handleUpdate}
                    onNext={handleStep3Next}
                    onBack={() => setCurrentStep(2)}
                  />
                )}

                {currentStep === 4 && (
                  <Step4Review
                    formData={formData}
                    isSubmitting={isSubmitting}
                    consentError={consentError}
                    onUpdate={handleUpdate}
                    onGoToStep={(step) => setCurrentStep(step)}
                    onSubmit={handleSubmit}
                    onBack={() => setCurrentStep(3)}
                  />
                )}
              </>
            )}
          </div>
        </div>

        {/* Right Column: Sticky Trust & WhatsApp Sidebar (Desktop) */}
        {!submittedReference && (
          <div className="hidden lg:block lg:col-span-4 sticky top-24">
            <TrustSidebar />
          </div>
        )}
      </div>
    </div>
  )
}
