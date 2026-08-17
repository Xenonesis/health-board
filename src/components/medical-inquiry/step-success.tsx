'use client'

import * as React from 'react'
import {
  CheckCircle2,
  Copy,
  Check,
  MessageCircle,
  Clock,
  ShieldCheck,
  Building2,
  PhoneCall,
  Home,
  FileText,
} from 'lucide-react'
import { createWhatsAppChatUrl } from '@/lib/inquiry-schema'
import Link from 'next/link'

interface StepSuccessProps {
  referenceNumber: string
  patientName: string
  treatmentName: string
  whatsappNumber: string
  onResetForm: () => void
}

export function StepSuccess({
  referenceNumber,
  patientName,
  treatmentName,
  whatsappNumber,
  onResetForm,
}: StepSuccessProps) {
  const [copied, setCopied] = React.useState(false)

  // MediserveIndia WhatsApp Desk number
  const supportWhatsAppNumber = '+919810147453'
  const whatsappUrl = createWhatsAppChatUrl(
    supportWhatsAppNumber,
    referenceNumber,
    patientName,
    treatmentName
  )

  const handleCopy = () => {
    navigator.clipboard.writeText(referenceNumber)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  return (
    <div className="space-y-6 text-center py-4 sm:py-6">
      {/* Confirmed Icon Animation */}
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 ring-8 ring-emerald-50 dark:ring-emerald-950/30">
        <CheckCircle2 className="h-10 w-10 stroke-[2.5]" aria-hidden="true" />
      </div>

      {/* Main Title & Subtitle */}
      <div className="space-y-2 max-w-lg mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
          Your Medical Inquiry Has Been Submitted
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          Thank you for contacting MediserveIndia. Our patient assistance team will review your information and medical reports.
        </p>
      </div>

      {/* Reference Number Card */}
      <div className="max-w-md mx-auto p-5 rounded-2xl border border-sky-200 dark:border-sky-900/60 bg-gradient-to-b from-sky-50/80 to-white dark:from-slate-900 dark:to-slate-900/90 shadow-sm space-y-2">
        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          Your Inquiry Reference Code
        </span>
        <div className="flex items-center justify-center gap-2">
          <span className="font-mono text-xl sm:text-2xl font-bold text-sky-700 dark:text-sky-400 tracking-wider">
            {referenceNumber}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy Inquiry Reference"
            className="p-1.5 rounded-lg border border-sky-300 dark:border-sky-800 bg-white dark:bg-slate-800 text-sky-700 dark:text-sky-300 hover:bg-sky-50 dark:hover:bg-slate-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            {copied ? (
              <Check className="h-4 w-4 text-emerald-600" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </button>
        </div>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          Save this reference code for follow-ups with our medical team.
        </p>
      </div>

      {/* Primary WhatsApp Direct CTA */}
      <div className="max-w-md mx-auto space-y-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full h-12 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          <span>Chat With Us on WhatsApp</span>
        </a>

        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
          Click above to instantly open WhatsApp with your prefilled case reference.
        </p>
      </div>

      {/* Next steps grid */}
      <div className="max-w-xl mx-auto pt-6 border-t border-slate-200 dark:border-slate-800 grid gap-3 sm:grid-cols-3 text-left">
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
          <div className="flex items-center gap-2 text-sky-600 font-semibold text-xs">
            <Clock className="h-4 w-4" />
            <span>24h Response</span>
          </div>
          <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
            Our doctors will analyze your case and provide an initial assessment.
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
          <div className="flex items-center gap-2 text-sky-600 font-semibold text-xs">
            <Building2 className="h-4 w-4" />
            <span>Hospital Quotes</span>
          </div>
          <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
            We obtain personalized price estimates from top accredited hospitals in India.
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
          <div className="flex items-center gap-2 text-sky-600 font-semibold text-xs">
            <ShieldCheck className="h-4 w-4" />
            <span>Visa &amp; Travel</span>
          </div>
          <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
            Full visa invitation letter assistance and airport transfer coordination.
          </p>
        </div>
      </div>

      {/* Action Footer */}
      <div className="max-w-md mx-auto pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          type="button"
          onClick={onResetForm}
          className="w-full sm:w-auto h-10 px-5 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium text-xs transition-colors flex items-center justify-center gap-2"
        >
          <FileText className="h-3.5 w-3.5" />
          <span>Submit Another Inquiry</span>
        </button>

        <Link
          href="/"
          className="w-full sm:w-auto h-10 px-5 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium text-xs transition-colors flex items-center justify-center gap-2"
        >
          <Home className="h-3.5 w-3.5" />
          <span>Return to Homepage</span>
        </Link>
      </div>
    </div>
  )
}
