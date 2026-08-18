'use client'

import React, { useState, useEffect, useTransition } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import {
  Heart,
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
  Hospital,
  Building2,
  PhoneCall,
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
    <div className="min-h-screen bg-[#FBF9F5] dark:bg-[#12100E] text-[#1E1A14] dark:text-[#F4F0E8] flex flex-col justify-between selection:bg-[#E85D42]/20 selection:text-[#E85D42]">
      {/* Top Header Strip */}
      <header className="border-b border-[#EFECE6] dark:border-white/10 bg-white/60 dark:bg-[#181512]/60 backdrop-blur-md sticky top-0 z-20 px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2.5 group focus-visible:outline-none"
        >
          <div className="h-9 w-9 rounded-xl bg-[#E85D42] text-white flex items-center justify-center shadow-coral transition-transform group-hover:scale-105">
            <Heart className="h-5 w-5 fill-current" />
          </div>
          <div className="leading-tight">
            <div className="font-bold text-base tracking-tight text-[#1E1A14] dark:text-white">
              Mediserve<span className="text-[#E85D42]">India</span>
            </div>
            <div className="text-[10px] uppercase font-mono tracking-wider text-[#6E675F] dark:text-[#A69E94]">
              Staff & Coordinator Portal
            </div>
          </div>
        </Link>

        <Link
          href="/"
          className="text-xs font-medium text-[#6E675F] dark:text-[#A69E94] hover:text-[#1E1A14] dark:hover:text-white flex items-center gap-1.5 transition-colors px-3 py-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/5"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#E85D42]" />
          <span>Back to Main Site</span>
        </Link>
      </header>

      {/* Main Authentication Container */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 my-6 sm:my-10">
        <div className="w-full max-w-md space-y-6 animate-in fade-in slide-in-from-bottom-3 duration-200">
          
          {/* Card Frame */}
          <div className="bg-white dark:bg-[#181512] rounded-3xl border border-[#EFECE6] dark:border-white/10 shadow-[0_12px_40px_rgba(30,26,20,0.06)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.3)] p-6 sm:p-8 relative overflow-hidden">
            
            {/* Ambient Coral Glow */}
            <div className="absolute -top-16 -right-16 w-36 h-36 bg-[#E85D42]/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-36 h-36 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

            {/* Header / Lock Badge */}
            <div className="text-center space-y-2 mb-6">
              <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-[#E85D42]/10 text-[#E85D42] mb-1 ring-1 ring-[#E85D42]/20">
                <Lock className="h-7 w-7" />
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-[#1E1A14] dark:text-white">
                Admin Authentication
              </h1>
              <p className="text-xs text-[#6E675F] dark:text-[#A69E94] max-w-xs mx-auto">
                Sign in to manage patient cases, partner hospitals, and doctor inquiries.
              </p>
            </div>

            {/* Quick Demo Helper Box */}
            <div className="mb-6 p-3.5 rounded-2xl bg-amber-500/10 dark:bg-amber-400/5 border border-amber-500/20 text-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-amber-900 dark:text-amber-300 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider">
                  <KeyRound className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                  Default Admin Credentials
                </span>
                <button
                  type="button"
                  onClick={handleQuickFill}
                  className="px-2.5 py-1 rounded-full bg-amber-500/20 hover:bg-amber-500/30 text-amber-900 dark:text-amber-200 font-bold text-[11px] transition-colors flex items-center gap-1"
                >
                  <Sparkles className="h-3 w-3" />
                  <span>1-Click Auto Fill</span>
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[11px] font-mono pt-1 text-[#6E675F] dark:text-[#A69E94] border-t border-amber-500/15">
                <div>
                  <span className="text-[#1E1A14] dark:text-white font-medium">ID:</span> admin
                </div>
                <div>
                  <span className="text-[#1E1A14] dark:text-white font-medium">Pass:</span> MediserveAdmin@2026
                </div>
              </div>
            </div>

            {/* Error Notification */}
            {error && (
              <div className="mb-5 p-3.5 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-700 dark:text-red-400 text-xs flex items-start gap-2.5 animate-in fade-in duration-150">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <div className="leading-snug">{error}</div>
              </div>
            )}

            {/* Success State */}
            {isSuccess && (
              <div className="mb-5 p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs flex items-center gap-2.5 animate-in fade-in duration-150">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span className="font-semibold">Access granted. Redirecting to Lead CRM...</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Admin ID / Email */}
              <div className="space-y-1.5">
                <label
                  htmlFor="admin-id"
                  className="block text-xs font-bold uppercase tracking-wider text-[#6E675F] dark:text-[#A69E94]"
                >
                  Admin ID or Email
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#A69E94]">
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
                    className="w-full h-11 pl-10 pr-3.5 rounded-2xl bg-[#F8F6F1] dark:bg-[#201C18] border border-[#E4E0D6] dark:border-white/10 text-xs font-medium text-[#1E1A14] dark:text-white placeholder:text-[#A69E94] focus:outline-none focus:ring-2 focus:ring-[#E85D42] focus:border-transparent transition-all disabled:opacity-50"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="admin-pass"
                    className="block text-xs font-bold uppercase tracking-wider text-[#6E675F] dark:text-[#A69E94]"
                  >
                    Password
                  </label>
                  <span className="text-[10px] text-[#A69E94]">Case-sensitive</span>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#A69E94]">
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
                    className="w-full h-11 pl-10 pr-10 rounded-2xl bg-[#F8F6F1] dark:bg-[#201C18] border border-[#E4E0D6] dark:border-white/10 text-xs font-medium text-[#1E1A14] dark:text-white placeholder:text-[#A69E94] focus:outline-none focus:ring-2 focus:ring-[#E85D42] focus:border-transparent transition-all disabled:opacity-50"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    tabIndex={-1}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#A69E94] hover:text-[#1E1A14] dark:hover:text-white transition-colors"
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
                    className="h-4 w-4 rounded border-[#E4E0D6] dark:border-white/20 text-[#E85D42] focus:ring-[#E85D42]"
                  />
                  <span className="text-xs text-[#6E675F] dark:text-[#A69E94]">
                    Keep me signed in for 30 days
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading || isSuccess}
                className="w-full h-12 rounded-2xl bg-[#E85D42] hover:bg-[#DE5238] active:scale-[0.99] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-coral transition-all disabled:opacity-60 disabled:cursor-not-allowed mt-2"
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
            <div className="mt-6 pt-5 border-t border-[#EFECE6] dark:border-white/10 flex items-center justify-center gap-4 text-[11px] text-[#6E675F] dark:text-[#A69E94]">
              <div className="flex items-center gap-1.5 font-medium">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>256-Bit SSL Encrypted</span>
              </div>
              <span className="text-[#E4E0D6] dark:text-white/20">•</span>
              <div className="flex items-center gap-1.5 font-medium">
                <Hospital className="h-3.5 w-3.5 text-[#E85D42]" />
                <span>NABH &amp; JCI Partner</span>
              </div>
            </div>
          </div>

          {/* Quick Support Footnote */}
          <div className="text-center text-xs text-[#6E675F] dark:text-[#A69E94] space-y-1">
            <p>Authorized access only. All coordinator actions are logged for HIPAA/NABH compliance.</p>
            <p className="text-[11px]">
              Need staff access assistance?{' '}
              <a
                href="mailto:support@mediserveindia.com"
                className="text-[#E85D42] hover:underline font-semibold"
              >
                Contact System Admin
              </a>
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-4 text-center text-xs text-[#6E675F] dark:text-[#A69E94] border-t border-[#EFECE6] dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>&copy; 2026 MediserveIndia Healthcare Facilitation Network. All rights reserved.</span>
          <span className="font-mono text-[10px]">Portal Version 2.4.0-Enterprise</span>
        </div>
      </footer>
    </div>
  )
}
