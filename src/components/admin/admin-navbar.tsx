'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Inbox,
  Users,
  Building2,
  Stethoscope,
  Activity,
  FileText,
  Settings,
  LogOut,
  ExternalLink,
  Plus,
} from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'
import { useCurrencyStore } from '@/lib/currency-store'
import { cn } from '@/lib/utils'

interface AdminNavbarProps {
  adminEmail?: string
  adminName?: string
  adminRole?: string
}

const navLinks = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/admin/leads', label: 'Leads', icon: Inbox },
  { href: '/admin/patients', label: 'Patients', icon: Users },
  { href: '/admin/hospitals', label: 'Hospitals', icon: Building2 },
  { href: '/admin/doctors', label: 'Doctors', icon: Stethoscope },
  { href: '/admin/treatments', label: 'Treatments', icon: Activity },
  { href: '/admin/cms', label: 'CMS', icon: FileText },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
]

export function AdminNavbar({
  adminEmail = 'admin@mediserveindia.com',
  adminName = 'Case Coordinator Admin',
  adminRole = 'Super Administrator',
}: AdminNavbarProps) {
  const router = useRouter()
  const pathname = usePathname()
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const { currency, setCurrency } = useCurrencyStore()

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

  const isLinkActive = (href: string, exact = false) => {
    if (exact) return pathname === href
    return pathname === href || pathname.startsWith(href + '/')
  }

  return (
    <header className="border-b border-[#d8d8d8] dark:border-[#262626] bg-background/95 backdrop-blur-md sticky top-0 z-40 px-4 sm:px-6 lg:px-8 py-2.5 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left: Brand Identity & Module Nav */}
        <div className="flex items-center gap-6">
          <Link
            href="/admin"
            className="flex items-center gap-2.5 group focus-visible:outline-none shrink-0"
          >
            <div className="h-8 w-8 rounded-[4px] bg-[#080808] dark:bg-white text-white dark:text-[#080808] flex items-center justify-center font-bold text-xs">
              M
            </div>
            <div className="leading-tight">
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-sm tracking-tight text-foreground">
                  Mediserve<span className="text-[#5a5a5a] dark:text-[#a3a3a3]">CRM</span>
                </span>
                <span className="text-[8px] font-medium px-1 py-0.2 rounded-[2px] bg-[#00d722]/15 text-emerald-800 dark:text-[#00d722] border border-[#00d722]/30 font-mono">
                  ACTIVE
                </span>
              </div>
            </div>
          </Link>

          {/* Core Modules Navigation Bar */}
          <nav className="hidden md:flex items-center gap-1 pl-3 border-l border-[#d8d8d8] dark:border-[#262626] text-xs">
            {navLinks.map((link) => {
              const Icon = link.icon
              const active = isLinkActive(link.href, link.exact)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-[4px] font-medium transition-all flex items-center gap-1.5 border ${
                    active
                      ? 'bg-[#080808] dark:bg-white text-white dark:text-[#080808] border-[#080808] dark:border-white shadow-xs font-semibold'
                      : 'text-muted-foreground hover:text-foreground hover:bg-accent border-transparent'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{link.label}</span>
                </Link>
              )
            })}
          </nav>
        </div>

        {/* Right: Quick Links, Theme Toggle & User Actions */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/"
            target="_blank"
            className="hidden sm:flex h-8 px-2.5 rounded-[4px] border border-border bg-background hover:bg-accent text-xs text-muted-foreground hover:text-foreground items-center gap-1 transition-colors"
          >
            <span>Live Website</span>
            <ExternalLink className="h-3 w-3 opacity-60" />
          </Link>

          {/* 1-Click Segmented Currency Pill (USD / INR) */}
          <div className="flex items-center p-0.5 rounded-[4px] bg-muted border border-border" role="group" aria-label="Currency selection">
            <button
              type="button"
              onClick={() => setCurrency('USD')}
              className={cn(
                'px-2 py-1 rounded-[2px] font-mono text-[10px] font-medium transition-all cursor-pointer select-none',
                currency === 'USD'
                  ? 'bg-[#080808] dark:bg-white text-white dark:text-[#080808] font-semibold shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              )}
              aria-pressed={currency === 'USD'}
              title="Display in US Dollars ($)"
            >
              $ USD
            </button>
            <button
              type="button"
              onClick={() => setCurrency('INR')}
              className={cn(
                'px-2 py-1 rounded-[2px] font-mono text-[10px] font-medium transition-all cursor-pointer select-none',
                currency === 'INR'
                  ? 'bg-[#080808] dark:bg-white text-white dark:text-[#080808] font-semibold shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              )}
              aria-pressed={currency === 'INR'}
              title="Display in Indian Rupees (₹)"
            >
              ₹ INR
            </button>
          </div>

          <ThemeToggle />

          {/* Logged-in Admin Badge */}
          <div className="hidden lg:flex items-center gap-2 px-2.5 py-1 rounded-[4px] bg-muted border border-[#d8d8d8] dark:border-[#262626] text-xs">
            <div className="h-5 w-5 rounded-[2px] bg-[#080808] dark:bg-white text-white dark:text-[#080808] flex items-center justify-center font-semibold font-mono text-[9px]">
              AD
            </div>
            <span className="font-semibold text-foreground text-[11px] truncate max-w-[120px]">
              {adminEmail}
            </span>
          </div>

          {/* Logout Button */}
          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="h-8 px-2.5 rounded-[4px] bg-background hover:bg-accent text-muted-foreground hover:text-foreground border border-[#d8d8d8] dark:border-[#262626] text-xs font-medium flex items-center gap-1.5 transition-colors disabled:opacity-50 cursor-pointer"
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

      {/* Mobile Sub-Navigation Bar */}
      <div className="md:hidden flex items-center gap-1 overflow-x-auto pt-2 pb-1 border-t border-border mt-2 -mx-4 px-4 text-xs">
        {navLinks.map((link) => {
          const Icon = link.icon
          const active = isLinkActive(link.href, link.exact)
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`px-2.5 py-1 rounded-[4px] font-medium whitespace-nowrap flex items-center gap-1 shrink-0 border ${
                active
                  ? 'bg-[#080808] dark:bg-white text-white dark:text-[#080808] border-[#080808] dark:border-white'
                  : 'text-muted-foreground hover:text-foreground bg-muted border-border'
              }`}
            >
              <Icon className="h-3 w-3" />
              <span>{link.label}</span>
            </Link>
          )
        })}
      </div>
    </header>
  )
}
