'use client'

import React, { useState, useTransition } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import {
  Lock,
  User,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ArrowLeft,
  Search,
  MessageCircle,
} from 'lucide-react'

export default function PatientLoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirectParam = searchParams.get('redirect') || '/portal'

  const [identifier, setIdentifier] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isSuccess, setIsSuccess] = useState(false)
  const [isPending, startTransition] = useTransition()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const isLoading = isPending || isSubmitting

  const handleQuickFill = () => {
    setIdentifier('patient@mediserveindia.com')
    setError(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!identifier.trim()) {
      setError('Please enter your Case Reference ID or registered Email.')
      return
    }

    setIsSubmitting(true)

    try {
      const res = await fetch('/api/patient/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: identifier.trim() }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Medical case not found. Please verify your reference ID.')
        setIsSubmitting(false)
        return
      }

      setIsSuccess(true)
      setIsSubmitting(false)

      startTransition(() => {
        router.push(redirectParam)
        router.refresh()
      })
    } catch {
      setError('A network error occurred. Please check your connection and try again.')
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between">
      {/* Header */}
      <header className="border-b border-[#d8d8d8] dark:border-[#262626] bg-background/95 backdrop-blur-md sticky top-0 z-20 px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group focus-visible:outline-none">
          <div className="h-9 w-9 rounded-[4px] bg-[#080808] dark:bg-white text-white dark:text-[#080808] flex items-center justify-center font-bold text-sm">
            M
          </div>
          <div className="leading-tight">
            <div className="font-semibold text-base tracking-tight text-foreground">
              Mediserve<span className="text-[#5a5a5a] dark:text-[#a3a3a3]">Portal</span>
            </div>
            <div className="text-[10px] uppercase font-mono tracking-wider text-muted-foreground">
              International Patient Desk
            </div>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            href="/portal/status"
            className="text-xs font-medium text-muted-foreground hover:text-foreground hidden sm:block"
          >
            Quick Status Lookup →
          </Link>
          <Link
            href="/"
            className="text-xs font-medium text-muted-foreground hover:text-foreground flex items-center gap-1.5 transition-colors px-3 py-1.5 rounded-[4px] hover:bg-accent border border-transparent hover:border-[#d8d8d8] dark:hover:border-[#262626]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Main Site</span>
          </Link>
        </div>
      </header>

      {/* Main Authentication Container */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 my-6 sm:my-10">
        <div className="w-full max-w-md space-y-6 animate-in fade-in duration-200">
          <div className="bg-card rounded-[8px] border border-[#d8d8d8] dark:border-[#262626] shadow-layered p-6 sm:p-8 relative overflow-hidden">
            {/* Header / Lock Badge */}
            <div className="text-center space-y-2 mb-6">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-[4px] bg-[#080808] dark:bg-white text-white dark:text-[#080808] mb-1">
                <User className="h-5 w-5" />
              </div>
              <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                Patient Case Access
              </h1>
              <p className="text-xs text-muted-foreground max-w-xs mx-auto">
                Sign in to view your doctor evaluations, hospital quotations, and treatment travel schedule.
              </p>
            </div>

            {/* Quick Demo Helper Box */}
            <div className="mb-6 p-3.5 rounded-[4px] bg-muted border border-[#d8d8d8] dark:border-[#262626] text-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-foreground flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider">
                  <Sparkles className="h-3.5 w-3.5 text-muted-foreground" />
                  Instant Access Option
                </span>
                <button
                  type="button"
                  onClick={handleQuickFill}
                  className="px-2.5 py-1 rounded-[4px] bg-[#080808] dark:bg-white text-white dark:text-[#080808] font-medium text-[10px] transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <span>1-Click Fill</span>
                </button>
              </div>
              <div className="text-[11px] font-mono pt-1 text-muted-foreground border-t border-[#d8d8d8] dark:border-[#262626]">
                Enter either your <strong className="text-foreground">Case Reference ID</strong> (e.g. MSI-2026-XXXXXX) or registered email.
              </div>
            </div>

            {/* Error Notification */}
            {error && (
              <div className="mb-5 p-3.5 rounded-[4px] bg-red-500/10 border border-red-500/30 text-red-700 dark:text-red-400 text-xs flex items-start gap-2.5 animate-in fade-in duration-150">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <div className="leading-snug">{error}</div>
              </div>
            )}

            {/* Success State */}
            {isSuccess && (
              <div className="mb-5 p-3.5 rounded-[4px] bg-[#00d722]/15 border border-[#00d722]/40 text-emerald-800 dark:text-[#00d722] text-xs flex items-center gap-2.5 animate-in fade-in duration-150">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00d722]" />
                <span className="font-semibold">Case verified. Opening Patient Dashboard...</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="case-id"
                  className="block text-[11px] font-medium uppercase tracking-wider text-muted-foreground font-mono"
                >
                  Case Reference Number or Email
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-muted-foreground">
                    <Search className="h-4 w-4" />
                  </div>
                  <input
                    id="case-id"
                    type="text"
                    required
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="e.g. MSI-2026-9481 or your email"
                    disabled={isLoading || isSuccess}
                    className="w-full h-10 pl-10 pr-3.5 rounded-[4px] bg-background border border-[#d8d8d8] dark:border-[#262626] text-xs font-medium text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-[#080808] dark:focus:border-white transition-all disabled:opacity-50 font-mono"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading || isSuccess}
                className="w-full h-11 rounded-[4px] bg-[#080808] dark:bg-white hover:bg-[#222222] dark:hover:bg-[#eaeaea] text-white dark:text-[#080808] font-medium text-xs flex items-center justify-center gap-2 transition-colors disabled:opacity-60 disabled:cursor-not-allowed mt-2 shadow-sm cursor-pointer"
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Verifying Case Dossier...</span>
                  </div>
                ) : (
                  <>
                    <span>Access Patient Portal</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
              <span>Have not submitted a case yet?</span>
              <Link href="/medical-inquiry" className="text-foreground hover:underline font-semibold">
                Submit Inquiry →
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
