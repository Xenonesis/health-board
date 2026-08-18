'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import {
  LogOut,
  Plus,
  ExternalLink,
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
    <header className="border-b border-[#d8d8d8] dark:border-[#262626] bg-background/95 backdrop-blur-md sticky top-0 z-30 px-4 sm:px-8 py-3 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left: Brand Identity */}
        <div className="flex items-center gap-6">
          <Link
            href="/admin/leads"
            className="flex items-center gap-2.5 group focus-visible:outline-none"
          >
            <div className="h-9 w-9 rounded-[4px] bg-[#080808] dark:bg-white text-white dark:text-[#080808] flex items-center justify-center font-bold text-sm">
              M
            </div>
            <div className="leading-tight">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-base tracking-tight text-foreground">
                  Mediserve<span className="text-[#5a5a5a] dark:text-[#a3a3a3]">CRM</span>
                </span>
                <span className="text-[9px] font-medium px-1.5 py-0.5 rounded-[2px] bg-[#00d722]/15 text-emerald-800 dark:text-[#00d722] border border-[#00d722]/30 font-mono">
                  STAFF ACTIVE
                </span>
              </div>
              <div className="text-[10px] uppercase font-mono tracking-wider text-muted-foreground">
                International Patient Desk
              </div>
            </div>
          </Link>

          {/* Quick Nav Links */}
          <nav className="hidden md:flex items-center gap-1.5 pl-4 border-l border-[#d8d8d8] dark:border-[#262626] text-xs">
            <Link
              href="/admin/leads"
              className={`px-3 py-1.5 rounded-[4px] font-medium transition-colors border ${
                pathname.startsWith('/admin/leads')
                  ? 'bg-[#080808] dark:bg-white text-white dark:text-[#080808] border-[#080808] dark:border-white'
                  : 'text-muted-foreground hover:text-foreground hover:bg-accent border-transparent'
              }`}
            >
              Patient Inquiries
            </Link>
            <Link
              href="/"
              target="_blank"
              className="px-3 py-1.5 rounded-[4px] text-muted-foreground hover:text-foreground hover:bg-accent transition-colors flex items-center gap-1 font-medium"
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
            className="hidden sm:flex h-9 px-3.5 rounded-[4px] bg-[#080808] dark:bg-white hover:bg-[#222222] dark:hover:bg-[#eaeaea] text-white dark:text-[#080808] text-xs font-medium items-center gap-1.5 transition-colors shadow-sm"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>New Case</span>
          </Link>

          {/* Logged-in Admin Card */}
          <div className="hidden lg:flex items-center gap-2.5 px-3 py-1.5 rounded-[4px] bg-muted border border-[#d8d8d8] dark:border-[#262626] text-xs">
            <div className="h-6 w-6 rounded-[2px] bg-[#080808] dark:bg-white text-white dark:text-[#080808] flex items-center justify-center font-semibold font-mono text-[10px]">
              AD
            </div>
            <div className="leading-none text-left">
              <div className="font-semibold text-foreground text-[11px] truncate max-w-[150px]">
                {adminEmail}
              </div>
              <div className="text-[9px] text-muted-foreground font-mono mt-0.5 flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00d722]" />
                <span>{adminRole}</span>
              </div>
            </div>
          </div>

          {/* Logout Button */}
          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="h-9 px-3 rounded-[4px] bg-background hover:bg-accent text-muted-foreground hover:text-foreground border border-[#d8d8d8] dark:border-[#262626] text-xs font-medium flex items-center gap-1.5 transition-colors disabled:opacity-50 cursor-pointer"
            title="Log out of Admin CRM"
          >
            {isLoggingOut ? (
              <span className="h-3.5 w-3.5 border-2 border-foreground/30 border-t-foreground rounded-full animate-spin" />
            ) : (
              <LogOut className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  )
}
