'use client'

import { useState } from 'react'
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
  Search,
} from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'
import { BrandLogo } from '@/components/ui/brand-logo'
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
    <header className="border-b border-border/70 dark:border-border/60 bg-background/85 dark:bg-background/90 backdrop-blur-xl sticky top-0 z-40 px-3 sm:px-5 lg:px-6 py-2 transition-colors shadow-[0_1px_3px_rgba(0,0,0,0.03)] dark:shadow-[0_1px_0_rgba(255,255,255,0.05)]">
      <div className="w-full max-w-[1720px] mx-auto flex items-center justify-between gap-2.5 xl:gap-4">
        {/* Left: Brand Identity, Module Navigation & Quick Search */}
        <div className="flex items-center gap-2.5 xl:gap-3 2xl:gap-4 shrink-0 min-w-0">
          <Link
            href="/admin"
            className="flex items-center gap-2 group focus-visible:outline-none shrink-0"
            title="Mediserve Case Coordinator Portal"
          >
            <BrandLogo size="sm" variant="icon" alt="MediserveCRM Logo" />
            <div className="leading-tight shrink-0">
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-sm tracking-tight text-foreground whitespace-nowrap">
                  Mediserve<span className="text-[#5a5a5a] dark:text-[#a3a3a3]">CRM</span>
                </span>
                <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 flex items-center gap-1 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  ACTIVE
                </span>
              </div>
            </div>
          </Link>

          {/* Global Quick Command Palette Trigger (Cmd+K / Ctrl+K) */}
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('open-command-palette'))}
            className="hidden xl:flex items-center gap-1.5 h-8 px-2.5 rounded-md bg-muted/50 hover:bg-muted border border-border/60 text-xs text-muted-foreground hover:text-foreground transition-all cursor-pointer group shadow-2xs shrink-0 whitespace-nowrap"
            title="Quick search leads, procedures, doctors (⌘K / Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground transition-colors shrink-0" />
            <span className="text-xs">Search...</span>
            <kbd className="inline-flex items-center gap-0.5 font-mono text-[10px] font-semibold text-muted-foreground bg-background px-1.5 py-0.5 rounded border border-border/80 shadow-2xs">
              ⌘K
            </kbd>
          </button>

          {/* Core Modules Segmented Navigation Bar */}
          <nav className="hidden lg:flex items-center p-0.5 rounded-lg bg-muted/60 dark:bg-muted/40 border border-border/50 text-xs gap-0.5 shrink-0">
            {navLinks.map((link) => {
              const Icon = link.icon
              const active = isLinkActive(link.href, link.exact)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'px-2.5 py-1.5 rounded-md font-medium transition-all flex items-center gap-1.5 text-xs whitespace-nowrap select-none shrink-0',
                    active
                      ? 'bg-background text-foreground shadow-2xs border border-border/70 font-semibold'
                      : 'text-muted-foreground hover:text-foreground hover:bg-background/40'
                  )}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{link.label}</span>
                </Link>
              )
            })}
          </nav>
        </div>

        {/* Right: Quick Links, Currency Pill, Theme Toggle & User Profile */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <Link
            href="/"
            target="_blank"
            className="hidden sm:flex h-8 px-2.5 rounded-md border border-border/70 bg-background hover:bg-accent text-xs text-muted-foreground hover:text-foreground items-center gap-1.5 transition-colors shadow-2xs whitespace-nowrap shrink-0"
            title="Open live public website in new tab"
          >
            <span>Live Portal</span>
            <ExternalLink className="h-3 w-3 opacity-60 shrink-0" />
          </Link>

          {/* 1-Click Segmented Currency Pill (USD / INR) */}
          <div className="flex items-center p-0.5 rounded-md bg-muted/60 border border-border/70 shrink-0" role="group" aria-label="Currency selection">
            <button
              type="button"
              onClick={() => setCurrency('USD')}
              className={cn(
                'px-2 py-1 rounded-[4px] font-mono text-[10px] font-medium transition-all cursor-pointer select-none whitespace-nowrap shrink-0',
                currency === 'USD'
                  ? 'bg-background text-foreground font-semibold shadow-2xs border border-border/50'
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
                'px-2 py-1 rounded-[4px] font-mono text-[10px] font-medium transition-all cursor-pointer select-none whitespace-nowrap shrink-0',
                currency === 'INR'
                  ? 'bg-background text-foreground font-semibold shadow-2xs border border-border/50'
                  : 'text-muted-foreground hover:text-foreground'
              )}
              aria-pressed={currency === 'INR'}
              title="Display in Indian Rupees (₹)"
            >
              ₹ INR
            </button>
          </div>

          <div className="shrink-0">
            <ThemeToggle />
          </div>

          {/* Admin User Profile Badge & Logout */}
          <div className="flex items-center gap-1.5 pl-1.5 sm:pl-2 border-l border-border/60 shrink-0">
            <div
              className="hidden md:flex items-center gap-2 h-8 px-2 rounded-md bg-muted/40 border border-border/50 text-xs shrink-0"
              title={`Logged in as ${adminEmail}`}
            >
              <div className="h-5 w-5 rounded bg-primary/10 border border-primary/20 text-primary flex items-center justify-center font-bold font-mono text-[9px] shrink-0">
                {adminName ? adminName.split(' ').map((n) => n[0]).slice(0, 2).join('') : 'AD'}
              </div>
              <div className="flex flex-col text-left leading-none shrink-0">
                <span className="font-semibold text-foreground text-[11px] truncate max-w-[100px] xl:max-w-[130px] whitespace-nowrap">
                  {adminName || 'Admin'}
                </span>
                <span className="text-[8.5px] font-mono text-muted-foreground mt-0.5 truncate max-w-[100px] whitespace-nowrap">
                  {adminRole || 'Super Admin'}
                </span>
              </div>
            </div>

            {/* Logout Button */}
            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="h-8 px-2.5 rounded-md bg-background hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30 text-muted-foreground border border-border/70 text-xs font-medium flex items-center gap-1.5 transition-all disabled:opacity-50 cursor-pointer shadow-2xs shrink-0 whitespace-nowrap"
              title="Log out of Admin CRM"
            >
              {isLoggingOut ? (
                <span className="h-3.5 w-3.5 border-2 border-foreground/30 border-t-foreground rounded-full animate-spin shrink-0" />
              ) : (
                <LogOut className="h-3.5 w-3.5 shrink-0" />
              )}
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>
      {/* Mobile / Tablet Sub-Navigation Bar */}
      <div className="lg:hidden flex items-center gap-1 overflow-x-auto pt-2 pb-1 border-t border-border/60 mt-2 -mx-4 px-4 text-xs scrollbar-none">
        {navLinks.map((link) => {
          const Icon = link.icon
          const active = isLinkActive(link.href, link.exact)
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'px-2.5 py-1.5 rounded-md font-medium whitespace-nowrap flex items-center gap-1.5 shrink-0 text-xs transition-all border',
                active
                  ? 'bg-background text-foreground shadow-2xs border-border/80 font-semibold'
                  : 'text-muted-foreground hover:text-foreground bg-muted/40 border-border/40'
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{link.label}</span>
            </Link>
          )
        })}
      </div>
    </header>
  )
}
