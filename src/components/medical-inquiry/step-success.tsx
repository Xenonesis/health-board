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
  ArrowRight,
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
    <div className="space-y-8 text-center py-4 sm:py-6 animate-in fade-in duration-200">
      {/* Success Badge & Header */}
      <div className="space-y-3">
        <div className="h-14 w-14 rounded-[4px] bg-muted border border-border text-foreground flex items-center justify-center mx-auto">
          <CheckCircle2 className="h-7 w-7 text-foreground" />
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[2px] bg-muted text-foreground text-xs font-mono font-medium border border-border">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>Case Registered with Doctor Panel</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-semibold text-foreground">
          Thank You, {patientName || 'Patient'}!
        </h2>
        <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
          Your inquiry for <strong className="text-foreground">{treatmentName || 'medical treatment'}</strong> has been securely transmitted to our accredited hospital specialist panels.
        </p>
      </div>

      {/* Case Reference Card (8px geometry) */}
      <div className="p-6 rounded-[8px] bg-card border border-border max-w-md mx-auto text-left space-y-4 shadow-none">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono font-medium uppercase tracking-wider text-muted-foreground">
            Official Case Reference ID
          </span>
          <span className="text-[11px] font-mono text-foreground font-medium">
            Active Case
          </span>
        </div>

        <div className="flex items-center justify-between p-3.5 rounded-[4px] bg-muted/60 border border-border">
          <span className="font-mono text-lg font-semibold tracking-wider text-foreground">
            {referenceNumber}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] bg-background border border-border text-xs font-medium text-foreground hover:bg-accent transition-colors cursor-pointer"
            aria-label="Copy Reference Number"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-foreground" />
                <span className="text-foreground">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        <div className="space-y-2 text-xs text-muted-foreground pt-2 border-t border-border">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-foreground shrink-0" />
            <span>Guaranteed coordinator response within <strong>24 hours</strong>.</span>
          </div>
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-foreground shrink-0" />
            <span>Quotes requested from JCI &amp; NABH partner hospitals.</span>
          </div>
        </div>
      </div>

      {/* Next Steps Card */}
      <div className="p-6 rounded-[8px] bg-muted/40 border border-border max-w-md mx-auto text-left space-y-3">
        <h3 className="eyebrow-uppercase-sm text-foreground flex items-center gap-2">
          <FileText className="h-4 w-4" />
          <span>What to Expect Next</span>
        </h3>
        <ol className="list-decimal list-inside space-y-2 text-xs text-muted-foreground leading-relaxed">
          <li>Our medical director evaluates your scans and diagnosis.</li>
          <li>We obtain itemized surgery packages from 2–3 hospital specialties.</li>
          <li>Your coordinator shares hospital comparisons directly on WhatsApp: <strong className="text-foreground">{whatsappNumber}</strong>.</li>
        </ol>
      </div>

      {/* Action Buttons (4px geometry) */}
      <div className="space-y-3 max-w-md mx-auto">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full h-11 px-6 rounded-[4px] bg-primary hover:bg-[#222222] text-primary-foreground font-medium text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <MessageCircle className="h-4 w-4" />
          <span>Connect with Coordinator on WhatsApp Now</span>
          <ArrowRight className="h-4 w-4" />
        </a>

        <div className="flex gap-2">
          <Link
            href="/"
            className="flex-1 h-10 rounded-[4px] bg-background hover:bg-accent border border-border text-foreground font-medium text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Home className="h-4 w-4" />
            <span>Return to Home</span>
          </Link>

          <button
            type="button"
            onClick={onResetForm}
            className="flex-1 h-10 rounded-[4px] bg-background hover:bg-accent border border-border text-foreground font-medium text-xs flex items-center justify-center transition-colors cursor-pointer"
          >
            <span>Submit Another Case</span>
          </button>
        </div>
      </div>
    </div>
  )
}
