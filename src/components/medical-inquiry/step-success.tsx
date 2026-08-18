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
    <div className="space-y-8 text-center py-4 sm:py-6">
      {/* Confirmed Icon */}
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-[#2D5A43]/10 text-[#2D5A43] dark:text-[#366A50] ring-8 ring-[#2D5A43]/5">
        <CheckCircle2 className="h-10 w-10 stroke-[2.5]" aria-hidden="true" />
      </div>

      {/* Main Title & Subtitle */}
      <div className="space-y-2.5 max-w-lg mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#1E1A14] dark:text-[#F4F0E8] tracking-tight">
          Medical Inquiry Received
        </h2>
        <p className="text-xs sm:text-sm text-[#6E675F] dark:text-[#A69E94] leading-relaxed">
          Your diagnostic details and medical history have been encrypted and submitted to our specialized physician coordination desk.
        </p>
      </div>

      {/* Reference Number Card */}
      <div className="max-w-md mx-auto p-6 rounded-3xl border border-[#EFECE6] dark:border-white/10 bg-[#FAF8F4] dark:bg-black/20 shadow-subtle space-y-2.5">
        <span className="text-[11px] font-mono font-bold text-[#6E675F] dark:text-[#A69E94] uppercase tracking-wider">
          Case Reference Number
        </span>
        <div className="flex items-center justify-center gap-2.5">
          <span className="font-mono text-2xl sm:text-3xl font-bold text-[#E85D42] dark:text-[#EB5A3C] tracking-wider">
            {referenceNumber}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy Inquiry Reference"
            className="p-2 rounded-xl border border-[#EFECE6] dark:border-white/10 bg-white dark:bg-[#1F1B16] text-[#1E1A14] dark:text-[#F4F0E8] hover:bg-[#F2EFE9] transition-colors"
          >
            {copied ? (
              <Check className="h-4 w-4 text-[#2D5A43]" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </button>
        </div>
        <p className="text-[11px] text-[#6E675F] dark:text-[#A69E94]">
          Quote this reference during your WhatsApp consultation.
        </p>
      </div>

      {/* Primary WhatsApp Direct CTA */}
      <div className="max-w-md mx-auto space-y-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full h-12 px-6 rounded-full bg-[#2D5A43] hover:bg-[#234734] active:scale-[0.98] text-white font-bold text-xs shadow-sage transition-all flex items-center justify-center gap-2.5"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          <span>Chat With Us on WhatsApp</span>
        </a>

        <p className="text-xs text-[#6E675F] dark:text-[#A69E94] leading-relaxed">
          Opens instant chat with your pre-filled inquiry reference code.
        </p>
      </div>

      {/* Next steps grid */}
      <div className="max-w-xl mx-auto pt-6 border-t border-[#EFECE6] dark:border-white/10 grid gap-3 sm:grid-cols-3 text-left">
        <div className="p-4 rounded-2xl bg-[#FAF8F4] dark:bg-white/5 border border-[#EFECE6] dark:border-white/10 space-y-1">
          <div className="flex items-center gap-2 text-[#E85D42] font-semibold text-xs">
            <Clock className="h-4 w-4" />
            <span>24h Review</span>
          </div>
          <p className="text-[11px] text-[#6E675F] dark:text-[#A69E94] leading-relaxed">
            Leading hospital specialists assess your condition.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-[#FAF8F4] dark:bg-white/5 border border-[#EFECE6] dark:border-white/10 space-y-1">
          <div className="flex items-center gap-2 text-[#2D5A43] font-semibold text-xs">
            <Building2 className="h-4 w-4" />
            <span>Hospital Quotes</span>
          </div>
          <p className="text-[11px] text-[#6E675F] dark:text-[#A69E94] leading-relaxed">
            Transparent price estimates from accredited centers in India.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-[#FAF8F4] dark:bg-white/5 border border-[#EFECE6] dark:border-white/10 space-y-1">
          <div className="flex items-center gap-2 text-[#E85D42] font-semibold text-xs">
            <ShieldCheck className="h-4 w-4" />
            <span>Travel Care</span>
          </div>
          <p className="text-[11px] text-[#6E675F] dark:text-[#A69E94] leading-relaxed">
            Complimentary visa letter and airport pickup support.
          </p>
        </div>
      </div>

      {/* Action Footer */}
      <div className="max-w-md mx-auto pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          type="button"
          onClick={onResetForm}
          className="w-full sm:w-auto h-10 px-5 rounded-full border border-[#EFECE6] dark:border-white/10 hover:bg-[#F2EFE9] text-[#1E1A14] dark:text-[#F4F0E8] font-semibold text-xs transition-colors flex items-center justify-center gap-2"
        >
          <FileText className="h-3.5 w-3.5" />
          <span>Submit Another Inquiry</span>
        </button>

        <Link
          href="/"
          className="w-full sm:w-auto h-10 px-5 rounded-full border border-[#EFECE6] dark:border-white/10 hover:bg-[#F2EFE9] text-[#1E1A14] dark:text-[#F4F0E8] font-semibold text-xs transition-colors flex items-center justify-center gap-2"
        >
          <Home className="h-3.5 w-3.5" />
          <span>Return to Homepage</span>
        </Link>
      </div>
    </div>
  )
}
