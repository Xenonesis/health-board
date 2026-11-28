'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Phone,
  Mail,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Clock,
  Activity,
  CheckCircle2,
  Lock
} from 'lucide-react'
import { useCurrencyStore } from '@/lib/currency-store'
import { cn } from '@/lib/utils'

export function TopBar() {
  const { currency, setCurrency } = useCurrencyStore()
  const [isHoveredSla, setIsHoveredSla] = useState(false)

  return (
    <div className="hidden md:block w-full bg-[#090d16] text-slate-300 text-xs border-b border-slate-800/80 transition-colors relative z-40 select-none">
      
      {/* 1. Desktop & Tablet View (md and above) */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="hidden md:flex items-center justify-between h-9.5 text-[11.5px]">
          
          {/* Left: Hotline & Records Email with Micro-Hover Animations */}
          <div className="flex items-center gap-3.5 sm:gap-4">
            
            {/* Phone Link */}
            <motion.a
              href="tel:+919810147453"
              aria-label="Direct Patient Care Desk Hotline"
              className="flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors font-medium group py-1"
              whileHover={{ x: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
              <div className="w-5 h-5 rounded-full bg-slate-800/90 border border-slate-700 flex items-center justify-center group-hover:bg-[#0891b2] group-hover:border-[#0891b2] transition-colors">
                <Phone className="h-2.8 w-2.8 text-[#22d3ee] group-hover:text-white transition-colors" aria-hidden="true" />
              </div>
              <span className="font-mono tabular-nums tracking-tight font-semibold">+91 981 014 7453</span>
              <span className="text-[10px] text-slate-400 font-normal hidden xl:inline-block ml-0.5">
                (24/7 International Desk)
              </span>
            </motion.a>

            <span className="text-slate-700 select-none">|</span>

            {/* Email Link */}
            <motion.a
              href="mailto:care@mediserveindia.com"
              aria-label="Email Medical Records"
              className="flex items-center gap-1.5 text-slate-400 hover:text-slate-200 transition-colors font-medium group py-1"
              whileHover={{ x: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
              <Mail className="h-3 w-3 text-slate-500 group-hover:text-blue-400 transition-colors shrink-0" aria-hidden="true" />
              <span className="font-mono text-[11px] hidden lg:inline">care@mediserveindia.com</span>
              <span className="font-mono text-[11px] lg:hidden">Email Desk</span>
            </motion.a>

          </div>

          {/* Center: Live Doctor Review Status Badge with Animated Glowing Pulse */}
          <div 
            className="relative hidden lg:flex items-center"
            onMouseEnter={() => setIsHoveredSla(true)}
            onMouseLeave={() => setIsHoveredSla(false)}
          >
            <motion.div 
              className="flex items-center gap-2 px-3 py-0.5 rounded-full bg-slate-900/90 border border-slate-800 hover:border-emerald-500/40 text-[11px] shadow-2xs cursor-default transition-colors duration-300"
              whileHover={{ scale: 1.02 }}
            >
              {/* Radar Pulsing Emerald Dot */}
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 duration-1000" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
              </span>
              
              <span className="text-slate-400 font-normal">Doctor Panel:</span>
              <span className="font-bold text-emerald-400 tracking-wide">Online</span>
              <span className="text-slate-700 select-none">•</span>
              
              <span className="font-mono text-[10px] font-medium text-slate-300 flex items-center gap-1">
                <Clock className="w-3 h-3 text-slate-400" />
                <span>&lt; 24h Turnaround SLA</span>
              </span>
            </motion.div>

            {/* Hover Tooltip Details */}
            <AnimatePresence>
              {isHoveredSla && (
                <motion.div
                  initial={{ opacity: 0, y: 4, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-[10.5px] text-slate-200 shadow-xl whitespace-nowrap z-50 flex items-center gap-2 pointer-events-none"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>14 Senior Specialists on active digital review shift</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right: Portal Access & Fluid Animated Currency Toggle */}
          <div className="flex items-center gap-3.5 text-[11px]">
            
            {/* Quick Links */}
            <div className="flex items-center gap-3">
              <Link
                href="/portal/status"
                className="text-slate-400 hover:text-white font-medium transition-colors hover:underline underline-offset-4 decoration-slate-600"
              >
                Track Case
              </Link>
              
              <span className="text-slate-700 select-none">•</span>
              
              <Link
                href="/admin/login"
                className="text-slate-200 hover:text-blue-400 font-medium transition-colors flex items-center gap-1 group"
              >
                <Lock className="w-2.8 h-2.8 text-slate-500 group-hover:text-blue-400 transition-colors" />
                <span>Staff / Patient Portal</span>
              </Link>
            </div>

            <span className="text-slate-700 select-none">|</span>

            {/* Fluid Segmented Currency Switcher with Framer Motion Animated Slider */}
            <div 
              className="relative flex items-center p-0.5 rounded-lg bg-slate-900 border border-slate-800 shadow-inner"
              role="group" 
              aria-label="Currency selection"
            >
              {/* USD Button */}
              <button
                type="button"
                onClick={() => setCurrency('USD')}
                className={cn(
                  'relative z-10 px-2.5 py-0.5 rounded-md font-mono text-[10px] font-bold transition-colors cursor-pointer select-none',
                  currency === 'USD' ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                )}
                aria-pressed={currency === 'USD'}
                title="Display prices in USD ($)"
              >
                {currency === 'USD' && (
                  <motion.div
                    layoutId="active-topbar-currency"
                    className="absolute inset-0 bg-blue-600 rounded-md shadow-xs -z-10"
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  />
                )}
                $ USD
              </button>

              {/* INR Button */}
              <button
                type="button"
                onClick={() => setCurrency('INR')}
                className={cn(
                  'relative z-10 px-2.5 py-0.5 rounded-md font-mono text-[10px] font-bold transition-colors cursor-pointer select-none',
                  currency === 'INR' ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                )}
                aria-pressed={currency === 'INR'}
                title="Display prices in INR (₹)"
              >
                {currency === 'INR' && (
                  <motion.div
                    layoutId="active-topbar-currency"
                    className="absolute inset-0 bg-blue-600 rounded-md shadow-xs -z-10"
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  />
                )}
                ₹ INR
              </button>
            </div>

          </div>

        </div>
      </div>

      {/* 2. Mobile View (< md) with Full Responsiveness */}
      <div className="md:hidden px-3.5 py-1.5 flex items-center justify-between gap-2 text-[11px] bg-[#070e1b]">
        
        {/* Left: Quick Call / Live Indicator */}
        <div className="flex items-center gap-2">
          <a
            href="tel:+919810147453"
            className="flex items-center gap-1.5 font-mono text-slate-200 hover:text-white font-semibold"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>+91 981 014 7453</span>
          </a>
        </div>

        {/* Right: Currency Toggle + Track Link */}
        <div className="flex items-center gap-2">
          
          <Link
            href="/portal/status"
            className="text-[10px] font-medium text-slate-400 hover:text-white transition-colors"
          >
            Track
          </Link>

          <span className="text-slate-700">•</span>

          {/* Compact Currency Switcher */}
          <div className="flex items-center p-0.5 rounded-md bg-slate-900 border border-slate-800 text-[10px]">
            <button
              type="button"
              onClick={() => setCurrency('USD')}
              className={cn(
                'px-1.5 py-0.5 rounded font-mono font-bold transition-colors cursor-pointer',
                currency === 'USD' ? 'bg-blue-600 text-white' : 'text-slate-400'
              )}
            >
              $
            </button>
            <button
              type="button"
              onClick={() => setCurrency('INR')}
              className={cn(
                'px-1.5 py-0.5 rounded font-mono font-bold transition-colors cursor-pointer',
                currency === 'INR' ? 'bg-blue-600 text-white' : 'text-slate-400'
              )}
            >
              ₹
            </button>
          </div>

        </div>

      </div>

    </div>
  )
}
