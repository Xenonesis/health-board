'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Phone, MessageCircle, ArrowUp, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function StickyContact() {
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [showCallBubble, setShowCallBubble] = useState(true)

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Floating action buttons - right side desktop */}
      <div className="fixed right-5 bottom-6 z-40 hidden md:flex flex-col gap-3">
        {/* Scroll to top (circular) */}
        {showScrollTop && (
          <Button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            size="icon"
            className="h-10 w-10 rounded-full bg-card hover:bg-accent text-foreground shadow-layered border border-border hover:border-foreground/50 hover:scale-115 active:scale-90 transition-all duration-200 cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="h-4 w-4" />
          </Button>
        )}

        {/* WhatsApp Floating */}
        <a
          href="https://wa.me/919810147453?text=Hello%20MediserveIndia%2C%20I%20need%20assistance%20with%20a%20medical%20inquiry."
          target="_blank"
          rel="noopener noreferrer"
          className="group relative h-11 w-11 rounded-full bg-[#00d722] hover:bg-[#00be1e] text-[#080808] shadow-layered flex items-center justify-center hover:scale-115 hover:shadow-[0_0_24px_rgba(0,215,34,0.6)] active:scale-90 transition-all duration-200 cursor-pointer"
          aria-label="WhatsApp Medical Desk"
        >
          <MessageCircle className="h-5 w-5" />
          {/* Tooltip (4px geometry) */}
          <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-foreground text-background text-xs font-medium px-3 py-1.5 rounded-[4px] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-layered">
            24/7 WhatsApp Desk
          </span>
        </a>

        {/* Call Desk Bubble */}
        {showCallBubble && (
          <a
            href="tel:+919810147453"
            className="group relative h-11 w-11 rounded-full bg-primary hover:bg-[#222222] text-primary-foreground shadow-layered flex items-center justify-center hover:scale-115 hover:shadow-[0_0_20px_rgba(0,0,0,0.35)] dark:hover:shadow-[0_0_20px_rgba(255,255,255,0.35)] active:scale-90 transition-all duration-200 cursor-pointer"
            aria-label="Call Hospital Coordinator"
          >
            <Phone className="h-4 w-4" />
            {/* Tooltip */}
            <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-card text-foreground text-xs font-mono font-medium px-3 py-1.5 rounded-[4px] shadow-layered whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-border">
              +91 981 014 7453
            </span>
            <button
              onClick={(e) => {
                e.preventDefault()
                setShowCallBubble(false)
              }}
              className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-foreground text-background flex items-center justify-center hover:opacity-80 cursor-pointer"
              aria-label="Dismiss"
            >
              <X className="h-2.5 w-2.5" />
            </button>
          </a>
        )}
      </div>

      {/* Mobile sticky bottom bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-background/95 backdrop-blur-xl border-t border-border grid grid-cols-3 divide-x divide-border shadow-layered pb-[env(safe-area-inset-bottom,0px)]">
        <a
          href="tel:+919810147453"
          className="flex flex-col items-center justify-center min-h-[52px] py-2 text-foreground hover:bg-accent active:scale-95 transition-all"
        >
          <Phone className="h-4 w-4 text-[#0891b2]" />
          <span className="text-[11px] font-medium mt-0.5">Call Desk</span>
        </a>
        <a
          href="https://wa.me/919810147453"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center min-h-[52px] py-2 text-foreground hover:bg-accent active:scale-95 transition-all"
        >
          <MessageCircle className="h-4 w-4 text-[#059669]" />
          <span className="text-[11px] font-medium mt-0.5">WhatsApp</span>
        </a>
        <Link
          href="/medical-inquiry"
          className="flex flex-col items-center justify-center min-h-[52px] py-2 bg-[#0891b2] hover:bg-[#0e7490] text-white font-semibold active:scale-95 transition-all"
        >
          <span className="text-xs">Submit Case</span>
        </Link>
      </div>
    </>
  )
}
