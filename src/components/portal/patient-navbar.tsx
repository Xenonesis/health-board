'use client'

import React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ShieldCheck,
  LogOut,
  ArrowLeft,
  MessageCircle,
  FileText,
  Clock,
  User,
} from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'

interface PatientNavbarProps {
  patientName?: string
  referenceNumber?: string
  email?: string
}

export function PatientNavbar({ patientName, referenceNumber, email }: PatientNavbarProps) {
  const router = useRouter()

  const handleLogout = async () => {
    try {
      await fetch('/api/patient/auth/logout', { method: 'POST' })
      router.push('/portal/login')
      router.refresh()
    } catch {
      router.push('/portal/login')
    }
  }

  return (
    <header className="border-b border-[#d8d8d8] dark:border-[#262626] bg-background/95 backdrop-blur-md sticky top-0 z-30 px-4 sm:px-8 py-3.5">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-6">
          <Link href="/portal" className="flex items-center gap-2.5 group focus-visible:outline-none">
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

          {/* Navigation links */}
          <nav className="hidden md:flex items-center gap-1.5 text-xs font-medium">
            <Link
              href="/portal"
              className="px-3 py-1.5 rounded-[4px] bg-muted text-foreground border border-border transition-colors font-semibold"
            >
              My Cases
            </Link>
            <Link
              href="/portal/status"
              className="px-3 py-1.5 rounded-[4px] text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
            >
              Track Case ID
            </Link>
            <Link
              href="/medical-inquiry"
              className="px-3 py-1.5 rounded-[4px] text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
            >
              Submit New Inquiry
            </Link>
          </nav>
        </div>

        {/* Right side status & actions */}
        <div className="flex items-center gap-3">
          {/* WhatsApp Direct Concierge */}
          <a
            href={`https://wa.me/919810147453?text=Hello%20MediserveIndia%2C%20I%20am%20logged%20into%20Patient%20Portal%20for%20Case%20%23${referenceNumber || 'General'}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 h-8 px-3 rounded-[4px] bg-[#008f17]/10 dark:bg-[#00d722]/15 text-[#008f17] dark:text-[#00d722] border border-[#008f17]/30 text-xs font-medium hover:bg-[#008f17]/20 transition-colors"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>24/7 Coordinator Desk</span>
          </a>

          <ThemeToggle />

          {/* Patient Profile & Logout */}
          <div className="flex items-center gap-2 pl-2 border-l border-border">
            <div className="hidden sm:block text-right">
              <div className="text-xs font-semibold text-foreground truncate max-w-[120px]">
                {patientName || 'Patient'}
              </div>
              <div className="text-[10px] font-mono text-muted-foreground">
                {referenceNumber ? `#${referenceNumber}` : email || 'Active'}
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="h-8 px-2.5 rounded-[4px] border border-border bg-background hover:bg-accent text-xs font-medium text-muted-foreground hover:text-foreground flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Sign Out"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
