'use client'

import * as React from 'react'
import { useSearchParams } from 'next/navigation'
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
import { AlertCircle, X, ShieldCheck, Stethoscope } from 'lucide-react'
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
  preferredHospitalName: 'No Preference',
  preferredCity: 'No Preference',
  travelTimeline: 'Just exploring options',
  additionalNotes: '',

  // Step 3: Reports
  reports: [],

  // Step 4: Consent
  consentConfirmed: false,
}

export function MedicalInquiryContainer() {
  const searchParams = useSearchParams()
  const requestedDoctor = searchParams ? searchParams.get('doctor') : null
  const requestedSpeciality = searchParams ? searchParams.get('speciality') : null
  const requestedHospital = searchParams ? searchParams.get('hospital') : null
  const requestedTreatment = searchParams ? searchParams.get('treatment') : null

  const [currentStep, setCurrentStep] = React.useState<number>(1)
  const [highestStep, setHighestStep] = React.useState<number>(1)
  const [formData, setFormData] = React.useState<InquiryFormData>(INITIAL_FORM_DATA)
  const [errors, setErrors] = React.useState<Record<string, string>>({})
  const [consentError, setConsentError] = React.useState<string | undefined>(undefined)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [serverError, setServerError] = React.useState<string | null>(null)
  const [submittedReference, setSubmittedReference] = React.useState<string | null>(null)

  // 1. Load saved non-sensitive draft or URL query overrides on mount
  React.useEffect(() => {
    try {
      const saved = localStorage.getItem(DRAFT_STORAGE_KEY)
      let initialData = { ...INITIAL_FORM_DATA }
      if (saved) {
        const parsed = JSON.parse(saved)
        initialData = { ...initialData, ...parsed }
      }

      // Pre-populate URL query parameters if present
      if (requestedDoctor || requestedSpeciality || requestedHospital || requestedTreatment) {
        if (requestedSpeciality || requestedTreatment) {
          initialData.treatmentName = requestedSpeciality || requestedTreatment || initialData.treatmentName
        }
        if (requestedHospital) {
          initialData.preferredHospitalName = requestedHospital
        }
        if (requestedDoctor && !initialData.additionalNotes) {
          initialData.additionalNotes = `Requesting direct case review from ${requestedDoctor} (${requestedSpeciality || 'Specialist'})`
        }
      }

      setFormData({
        ...initialData,
        consentConfirmed: false,
      })
    } catch {
      // ignore
    }
  }, [requestedDoctor, requestedSpeciality, requestedHospital, requestedTreatment])
  // 2. Persist draft changes
  React.useEffect(() => {
    if (!submittedReference) {
      try {
        const draftToSave = {
          ...formData,
          consentConfirmed: false,
        }
        localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draftToSave))
      } catch {
        // ignore
      }
    }
  }, [formData, submittedReference])

  // Update form fields helper
  const handleUpdate = (fields: Partial<InquiryFormData>) => {
    setFormData((prev) => ({ ...prev, ...fields }))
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

      try {
        localStorage.removeItem(DRAFT_STORAGE_KEY)
      } catch {
        // ignore
      }

      setSubmittedReference(data.referenceNumber)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : "We couldn't submit your inquiry. Your information has been preserved. Please try again."
      setServerError(message)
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
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      {/* Page Title & Trust Header */}
      {!submittedReference && (
        <div className="mb-10 sm:mb-14 text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 mb-2">
            <ShieldCheck className="h-3.5 w-3.5 text-foreground" />
            <span className="eyebrow-uppercase text-[#5a5a5a] dark:text-[#a3a3a3]">
              PATIENTS, NOT PAPERWORK
            </span>
          </div>
          <h1 className="font-display-xl text-foreground text-balance">
            Get Medical Assistance in India
          </h1>
          <p className="text-base text-muted-foreground leading-relaxed max-w-xl mx-auto text-balance">
            Share your medical history and diagnostic reports securely. Our medical board obtains direct surgeon opinions and transparent hospital quotes for you.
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
          {/* Requested Doctor Consultation Banner */}
          {requestedDoctor && !submittedReference && (
            <div className="p-4 rounded-[6px] border border-primary/30 bg-primary/5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-[4px] bg-primary text-primary-foreground flex items-center justify-center shrink-0 shadow-xs">
                  <Stethoscope className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono font-bold text-primary uppercase tracking-wider">
                    Direct Case Review Requested
                  </div>
                  <div className="text-sm font-bold text-foreground">
                    {requestedDoctor}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {requestedSpeciality ? `${requestedSpeciality}` : 'Clinical Specialist'}{' '}
                    {requestedHospital ? `· ${requestedHospital}` : ''}
                  </div>
                </div>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-medium bg-emerald-500/10 px-2.5 py-1 rounded-[4px] border border-emerald-500/20">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Assigned Case Review</span>
              </div>
            </div>
          )}

          {/* Server Error Alert Banner */}
          {serverError && (
            <div
              role="alert"
              aria-live="polite"
              className="p-4 rounded-[4px] border border-destructive/20 bg-destructive/10 text-xs sm:text-sm text-destructive flex items-start justify-between gap-3"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed font-medium">{serverError}</p>
              </div>
              <button
                type="button"
                onClick={() => setServerError(null)}
                className="text-destructive hover:opacity-80"
                aria-label="Dismiss error"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Form Card Container (8px geometry, hairline border) */}
          <div className="rounded-[8px] border border-border bg-card p-6 sm:p-10 shadow-none">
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
