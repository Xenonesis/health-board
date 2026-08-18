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
      <div className="fixed right-4 bottom-6 z-40 hidden md:flex flex-col gap-3">
        {/* Scroll to top */}
        {showScrollTop && (
          <Button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            size="icon"
            className="h-11 w-11 rounded-full bg-card dark:bg-card hover:bg-secondary text-foreground shadow-warm-card border border-border transition-all"
            aria-label="Scroll to top"
          >
            <ArrowUp className="h-5 w-5" />
          </Button>
        )}

        {/* WhatsApp Floating */}
        <a
          href="https://wa.me/919810147453?text=Hello%20MediserveIndia%2C%20I%20need%20assistance%20with%20a%20medical%20inquiry."
          target="_blank"
          rel="noopener noreferrer"
          className="group relative h-12 w-12 lg:h-13 lg:w-13 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg flex items-center justify-center transition-all hover:scale-105"
          aria-label="WhatsApp Medical Desk"
        >
          <MessageCircle className="h-6 w-6" />
          {/* Tooltip */}
          <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-foreground text-background text-xs font-semibold px-3 py-1.5 rounded-full whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-warm-card font-sans">
            24/7 WhatsApp Desk
          </span>
        </a>

        {/* Call */}
        {showCallBubble && (
          <a
            href="tel:+919810147453"
            className="group relative h-12 w-12 lg:h-13 lg:w-13 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-coral flex items-center justify-center transition-all hover:scale-105"
            aria-label="Call Hospital Coordinator"
          >
            <Phone className="h-5 w-5" />
            {/* Tooltip */}
            <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-card text-foreground text-xs font-semibold px-3.5 py-2 rounded-2xl shadow-warm-card whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-border font-mono">
              +91 981 014 7453
            </span>
            <button
              onClick={(e) => {
                e.preventDefault()
                setShowCallBubble(false)
              }}
              className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-foreground text-background flex items-center justify-center hover:opacity-80"
              aria-label="Dismiss"
            >
              <X className="h-3 w-3" />
            </button>
          </a>
        )}
      </div>

      {/* Mobile sticky bottom bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-card/95 backdrop-blur-lg border-t border-border grid grid-cols-3 divide-x divide-border shadow-warm-card">
        <a
          href="tel:+919810147453"
          className="flex flex-col items-center justify-center py-2.5 text-foreground hover:bg-secondary/60 transition-colors"
        >
          <Phone className="h-4 w-4 text-primary" />
          <span className="text-[10px] font-semibold mt-0.5">Call Desk</span>
        </a>
        <a
          href="https://wa.me/919810147453"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2.5 text-foreground hover:bg-secondary/60 transition-colors"
        >
          <MessageCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          <span className="text-[10px] font-semibold mt-0.5">WhatsApp</span>
        </a>
        <Link
          href="/medical-inquiry"
          className="flex flex-col items-center justify-center py-2.5 bg-primary hover:bg-primary/90 text-primary-foreground font-bold transition-colors"
        >
          <span className="text-xs">Submit Case</span>
        </Link>
      </div>
    </>
  )
}
