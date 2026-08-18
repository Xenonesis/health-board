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
    <div className="space-y-8 text-center py-4 sm:py-6 animate-in fade-in duration-300">
      {/* Success Badge & Header */}
      <div className="space-y-3">
        <div className="h-16 w-16 rounded-3xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center mx-auto shadow-subtle">
          <CheckCircle2 className="h-8 w-8 text-emerald-700 dark:text-emerald-400" />
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 text-xs font-mono font-bold border border-emerald-200 dark:border-emerald-800/40">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>Case Registered with Doctor Panel</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold text-foreground font-display">
          Thank You, {patientName || 'Patient'}!
        </h2>
        <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
          Your inquiry for <strong className="text-foreground">{treatmentName || 'medical treatment'}</strong> has been securely transmitted to our accredited hospital specialist panels.
        </p>
      </div>

      {/* Case Reference Card */}
      <div className="p-6 sm:p-7 rounded-3xl bg-card border border-border shadow-warm-card max-w-md mx-auto text-left space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">
            Official Case Reference ID
          </span>
          <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400 font-semibold">
            Active Case
          </span>
        </div>

        <div className="flex items-center justify-between p-3.5 rounded-2xl bg-secondary border border-border">
          <span className="font-mono text-lg sm:text-xl font-bold tracking-wider text-foreground">
            {referenceNumber}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-card border border-border text-xs font-semibold text-foreground hover:bg-accent hover:text-primary transition-colors shadow-subtle"
            aria-label="Copy Reference Number"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
                <span className="text-emerald-700 dark:text-emerald-400">Copied!</span>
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
            <Clock className="h-4 w-4 text-primary shrink-0" />
            <span>Guaranteed coordinator response within <strong>24 hours</strong>.</span>
          </div>
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
            <span>Quotes requested from JCI &amp; NABH partner hospitals.</span>
          </div>
        </div>
      </div>

      {/* Next Steps Card */}
      <div className="p-6 rounded-3xl bg-secondary/60 border border-border max-w-md mx-auto text-left space-y-3">
        <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-foreground flex items-center gap-2">
          <FileText className="h-4 w-4 text-primary" />
          <span>What to Expect Next</span>
        </h3>
        <ol className="list-decimal list-inside space-y-2 text-xs text-muted-foreground leading-relaxed">
          <li>Our medical director evaluates your scans and diagnosis.</li>
          <li>We obtain itemized surgery packages from 2–3 hospital specialties.</li>
          <li>Your coordinator shares hospital comparisons directly on WhatsApp: <strong className="text-foreground">{whatsappNumber}</strong>.</li>
        </ol>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3 max-w-md mx-auto">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full h-13 px-6 rounded-full bg-emerald-700 hover:bg-emerald-800 active:translate-y-[1px] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sage transition-colors"
        >
          <MessageCircle className="h-4 w-4" />
          <span>Connect with Coordinator on WhatsApp Now</span>
          <ArrowRight className="h-4 w-4" />
        </a>

        <div className="flex gap-2">
          <Link
            href="/"
            className="flex-1 h-11 rounded-full bg-card hover:bg-secondary border border-border text-foreground font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
          >
            <Home className="h-4 w-4" />
            <span>Return to Home</span>
          </Link>

          <button
            type="button"
            onClick={onResetForm}
            className="flex-1 h-11 rounded-full bg-card hover:bg-secondary border border-border text-foreground font-semibold text-xs flex items-center justify-center transition-colors"
          >
            <span>Submit Another Case</span>
          </button>
        </div>
      </div>
    </div>
  )
}
