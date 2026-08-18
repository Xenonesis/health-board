'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import {
  Heart,
  LogOut,
  User,
  ShieldCheck,
  Plus,
  ExternalLink,
  Users,
  Building2,
  FileSpreadsheet,
  CheckCircle2,
} from 'lucide-react'

interface AdminNavbarProps {
  adminEmail?: string
  adminName?: string
  adminRole?: string
}

export function AdminNavbar({
  adminEmail = 'admin@mediserveindia.com',
  adminName = 'Case Coordinator Admin',
  adminRole = 'Super Administrator',
}: AdminNavbarProps) {
  const router = useRouter()
  const pathname = usePathname()
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const handleLogout = async () => {
    setIsLoggingOut(true)
    try {
      await fetch('/api/admin/auth/logout', { method: 'POST' })
      router.push('/admin/login')
      router.refresh()
    } catch (err) {
      console.error('Logout error:', err)
      setIsLoggingOut(false)
    }
  }

  return (
    <header className="border-b border-[#EFECE6] dark:border-white/10 bg-white/75 dark:bg-[#181512]/75 backdrop-blur-md sticky top-0 z-30 px-4 sm:px-8 py-3 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left: Brand Identity */}
        <div className="flex items-center gap-6">
          <Link
            href="/admin/leads"
            className="flex items-center gap-2.5 group focus-visible:outline-none"
          >
            <div className="h-9 w-9 rounded-xl bg-[#E85D42] text-white flex items-center justify-center shadow-coral transition-transform group-hover:scale-105">
              <Heart className="h-5 w-5 fill-current" />
            </div>
            <div className="leading-tight">
              <div className="flex items-center gap-2">
                <span className="font-bold text-base tracking-tight text-[#1E1A14] dark:text-white">
                  Mediserve<span className="text-[#E85D42]">CRM</span>
                </span>
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-mono">
                  STAFF ACTIVE
                </span>
              </div>
              <div className="text-[10px] uppercase font-mono tracking-wider text-[#6E675F] dark:text-[#A69E94]">
                International Patient Desk
              </div>
            </div>
          </Link>

          {/* Quick Nav Links */}
          <nav className="hidden md:flex items-center gap-1.5 pl-4 border-l border-[#EFECE6] dark:border-white/10 text-xs">
            <Link
              href="/admin/leads"
              className={`px-3 py-1.5 rounded-full font-medium transition-colors ${
                pathname.startsWith('/admin/leads')
                  ? 'bg-[#E85D42]/10 text-[#E85D42] font-semibold'
                  : 'text-[#6E675F] dark:text-[#A69E94] hover:text-[#1E1A14] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              Patient Inquiries
            </Link>
            <Link
              href="/"
              target="_blank"
              className="px-3 py-1.5 rounded-full text-[#6E675F] dark:text-[#A69E94] hover:text-[#1E1A14] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors flex items-center gap-1 font-medium"
            >
              <span>Live Portal</span>
              <ExternalLink className="h-3 w-3 opacity-60" />
            </Link>
          </nav>
        </div>

        {/* Right: User Profile & Actions */}
        <div className="flex items-center gap-3">
          {/* Create Inquiry Button */}
          <Link
            href="/medical-inquiry"
            className="hidden sm:flex h-9 px-3.5 rounded-full bg-[#E85D42] hover:bg-[#DE5238] active:scale-[0.98] text-white text-xs font-bold items-center gap-1.5 shadow-coral transition-all"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>New Case</span>
          </Link>

          {/* Logged-in Admin Card */}
          <div className="hidden lg:flex items-center gap-2.5 px-3 py-1.5 rounded-2xl bg-[#F5F2EB] dark:bg-[#201C18] border border-[#E4E0D6] dark:border-white/10 text-xs">
            <div className="h-7 w-7 rounded-xl bg-[#E85D42]/15 text-[#E85D42] flex items-center justify-center font-bold font-mono text-xs">
              AD
            </div>
            <div className="leading-none text-left">
              <div className="font-bold text-[#1E1A14] dark:text-white text-[11px] truncate max-w-[150px]">
                {adminEmail}
              </div>
              <div className="text-[9px] text-emerald-700 dark:text-emerald-400 font-medium mt-0.5 flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>{adminRole}</span>
              </div>
            </div>
          </div>

          {/* Logout Button */}
          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="h-9 px-3 rounded-full bg-red-50 dark:bg-red-950/30 hover:bg-red-100 dark:hover:bg-red-900/40 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800 text-xs font-semibold flex items-center gap-1.5 transition-colors disabled:opacity-50"
            title="Log out of Admin CRM"
          >
            {isLoggingOut ? (
              <span className="h-3.5 w-3.5 border-2 border-red-600/30 border-t-red-600 rounded-full animate-spin" />
            ) : (
              <LogOut className="h-3.5 w-3.5 text-red-600 dark:text-red-400" />
            )}
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  )
}
