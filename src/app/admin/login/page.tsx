'use client'

import React, { useState, useTransition } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import {
  Lock,
  User,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  KeyRound,
  ArrowLeft,
  Building2,
} from 'lucide-react'

export default function AdminLoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirectParam = searchParams.get('redirect') || '/admin/leads'

  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isSuccess, setIsSuccess] = useState(false)
  const [isPending, startTransition] = useTransition()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const isLoading = isPending || isSubmitting

  const handleQuickFill = () => {
    setIdentifier('admin@mediserveindia.com')
    setPassword('MediserveAdmin@2026')
    setError(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!identifier.trim() || !password.trim()) {
      setError('Please fill in both your Admin ID and Password.')
      return
    }

    setIsSubmitting(true)

    try {
      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          identifier: identifier.trim(),
          password: password.trim(),
          rememberMe,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Authentication failed. Please check your credentials.')
        setIsSubmitting(false)
        return
      }

      setIsSuccess(true)
      setIsSubmitting(false)

      startTransition(() => {
        router.push(redirectParam)
        router.refresh()
      })
    } catch (err: any) {
      console.error('Login error:', err)
      setError('A network error occurred. Please check your connection and try again.')
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between">
      {/* Top Header Strip */}
      <header className="border-b border-[#d8d8d8] dark:border-[#262626] bg-background/95 backdrop-blur-md sticky top-0 z-20 px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2.5 group focus-visible:outline-none"
        >
          <div className="h-9 w-9 rounded-[4px] bg-[#080808] dark:bg-white text-white dark:text-[#080808] flex items-center justify-center font-bold text-sm">
            M
          </div>
          <div className="leading-tight">
            <div className="font-semibold text-base tracking-tight text-foreground">
              Mediserve<span className="text-[#5a5a5a] dark:text-[#a3a3a3]">India</span>
            </div>
            <div className="text-[10px] uppercase font-mono tracking-wider text-muted-foreground">
              Staff & Coordinator Portal
            </div>
          </div>
        </Link>

        <Link
          href="/"
          className="text-xs font-medium text-muted-foreground hover:text-foreground flex items-center gap-1.5 transition-colors px-3 py-1.5 rounded-[4px] hover:bg-accent border border-transparent hover:border-[#d8d8d8] dark:hover:border-[#262626]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Main Site</span>
        </Link>
      </header>

      {/* Main Authentication Container */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 my-6 sm:my-10">
        <div className="w-full max-w-md space-y-6 animate-in fade-in duration-200">
          
          {/* Card Frame */}
          <div className="bg-card rounded-[8px] border border-[#d8d8d8] dark:border-[#262626] shadow-layered p-6 sm:p-8 relative overflow-hidden">
            
            {/* Header / Lock Badge */}
            <div className="text-center space-y-2 mb-6">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-[4px] bg-[#080808] dark:bg-white text-white dark:text-[#080808] mb-1">
                <Lock className="h-5 w-5" />
              </div>
              <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                Admin Authentication
              </h1>
              <p className="text-xs text-muted-foreground max-w-xs mx-auto">
                Sign in to manage patient cases, partner hospitals, and doctor inquiries.
              </p>
            </div>

            {/* Quick Demo Helper Box */}
            <div className="mb-6 p-3.5 rounded-[4px] bg-muted border border-[#d8d8d8] dark:border-[#262626] text-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-foreground flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider">
                  <KeyRound className="h-3.5 w-3.5 text-muted-foreground" />
                  Default Credentials
                </span>
                <button
                  type="button"
                  onClick={handleQuickFill}
                  className="px-2.5 py-1 rounded-[4px] bg-[#080808] dark:bg-white text-white dark:text-[#080808] font-medium text-[10px] transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <Sparkles className="h-3 w-3" />
                  <span>1-Click Auto Fill</span>
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[11px] font-mono pt-1 text-muted-foreground border-t border-[#d8d8d8] dark:border-[#262626]">
                <div>
                  <span className="text-foreground font-medium">ID:</span> admin
                </div>
                <div>
                  <span className="text-foreground font-medium">Pass:</span> MediserveAdmin@2026
                </div>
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
                <span className="font-semibold">Access granted. Redirecting to Lead CRM...</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Admin ID / Email */}
              <div className="space-y-1.5">
                <label
                  htmlFor="admin-id"
                  className="block text-[11px] font-medium uppercase tracking-wider text-muted-foreground font-mono"
                >
                  Admin ID or Email
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-muted-foreground">
                    <User className="h-4 w-4" />
                  </div>
                  <input
                    id="admin-id"
                    type="text"
                    required
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="admin or admin@mediserveindia.com"
                    autoComplete="username"
                    disabled={isLoading || isSuccess}
                    className="w-full h-10 pl-10 pr-3.5 rounded-[4px] bg-background border border-[#d8d8d8] dark:border-[#262626] text-xs font-medium text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-[#080808] dark:focus:border-white transition-all disabled:opacity-50"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="admin-pass"
                    className="block text-[11px] font-medium uppercase tracking-wider text-muted-foreground font-mono"
                  >
                    Password
                  </label>
                  <span className="text-[10px] text-muted-foreground font-mono">Case-sensitive</span>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-muted-foreground">
                    <Lock className="h-4 w-4" />
                  </div>
                  <input
                    id="admin-pass"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    autoComplete="current-password"
                    disabled={isLoading || isSuccess}
                    className="w-full h-10 pl-10 pr-10 rounded-[4px] bg-background border border-[#d8d8d8] dark:border-[#262626] text-xs font-medium text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-[#080808] dark:focus:border-white transition-all disabled:opacity-50"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    tabIndex={-1}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    disabled={isLoading || isSuccess}
                    className="h-4 w-4 rounded-[2px] border-[#d8d8d8] dark:border-[#262626] text-[#080808] focus:ring-[#080808]"
                  />
                  <span className="text-xs text-muted-foreground">
                    Keep me signed in for 30 days
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading || isSuccess}
                className="w-full h-11 rounded-[4px] bg-[#080808] dark:bg-white hover:bg-[#222222] dark:hover:bg-[#eaeaea] text-white dark:text-[#080808] font-medium text-xs flex items-center justify-center gap-2 transition-colors disabled:opacity-60 disabled:cursor-not-allowed mt-2 shadow-sm cursor-pointer"
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Verifying Credentials...</span>
                  </div>
                ) : isSuccess ? (
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Authorized</span>
                  </div>
                ) : (
                  <>
                    <span>Sign In to Admin CRM</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>

            {/* Security Badge Ribbon */}
            <div className="mt-6 pt-5 border-t border-[#d8d8d8] dark:border-[#262626] flex items-center justify-center gap-4 text-[11px] text-muted-foreground">
              <div className="flex items-center gap-1.5 font-medium">
                <ShieldCheck className="h-3.5 w-3.5 text-foreground" />
                <span>256-Bit SSL Encrypted</span>
              </div>
              <span className="text-border">•</span>
              <div className="flex items-center gap-1.5 font-medium">
                <Building2 className="h-3.5 w-3.5 text-foreground" />
                <span>NABH &amp; JCI Partner</span>
              </div>
            </div>
          </div>

          {/* Quick Support Footnote */}
          <div className="text-center text-xs text-muted-foreground space-y-1">
            <p>Authorized access only. All coordinator actions are logged for HIPAA/NABH compliance.</p>
            <p className="text-[11px]">
              Need staff access assistance?{' '}
              <a
                href="mailto:support@mediserveindia.com"
                className="text-foreground hover:underline font-medium"
              >
                Contact System Admin
              </a>
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-4 text-center text-xs text-muted-foreground border-t border-[#d8d8d8] dark:border-[#262626]">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>&copy; 2026 MediserveIndia Healthcare Facilitation Network. All rights reserved.</span>
          <span className="font-mono text-[10px]">Portal Version 2.4.0-Enterprise</span>
        </div>
      </footer>
    </div>
  )
}
