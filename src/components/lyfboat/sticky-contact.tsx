'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Phone, MessageCircle, ArrowUp, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useQuoteStore } from '@/lib/quote-store'

export function StickyContact() {
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [showCallBubble, setShowCallBubble] = useState(true)
  const { openModal } = useQuoteStore()

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 600)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Floating action buttons - right side */}
      <div className="fixed right-4 bottom-6 z-50 flex flex-col gap-3">
        {/* Scroll to top */}
        {showScrollTop && (
          <Button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            size="icon"
            className="h-11 w-11 rounded-full bg-[#1E1A14] dark:bg-slate-700 hover:bg-black text-white shadow-warm-card border border-[#EFECE6]/20"
            aria-label="Scroll to top"
          >
            <ArrowUp className="h-5 w-5" />
          </Button>
        )}

        {/* Chat / WhatsApp */}
        <a
          href="https://wa.me/919810147453?text=Hello%20MediserveIndia%2C%20I%20need%20assistance%20with%20a%20medical%20inquiry."
          target="_blank"
          rel="noopener noreferrer"
          className="group relative h-12 w-12 lg:h-14 lg:w-14 rounded-full bg-[#2D5A43] hover:bg-[#234734] text-white shadow-sage flex items-center justify-center transition-all hover:scale-105"
          aria-label="WhatsApp Medical Desk"
        >
          <MessageCircle className="h-6 w-6" />
          {/* Tooltip */}
          <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-[#1E1A14] text-white text-xs font-medium px-3 py-1.5 rounded-full whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-warm-card">
            24/7 WhatsApp Desk
          </span>
        </a>

        {/* Call */}
        {showCallBubble && (
          <a
            href="tel:+919810147453"
            className="group relative h-12 w-12 lg:h-14 lg:w-14 rounded-full bg-[#E85D42] hover:bg-[#DE5238] text-white shadow-coral flex items-center justify-center transition-all hover:scale-105"
            aria-label="Call Hospital Coordinator"
          >
            <Phone className="h-5 w-5" />
            {/* Tooltip / dismissable bubble */}
            <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-white dark:bg-[#1F1B16] text-[#1E1A14] dark:text-[#F4F0E8] text-xs font-semibold px-3.5 py-2 rounded-2xl shadow-warm-card whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-[#EFECE6] dark:border-white/10 font-mono">
              +91 98101 47453
            </span>
            <button
              onClick={(e) => { e.preventDefault(); setShowCallBubble(false) }}
              className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-[#1E1A14] text-white flex items-center justify-center hover:bg-black"
              aria-label="Dismiss"
            >
              <X className="h-3 w-3" />
            </button>
          </a>
        )}
      </div>

      {/* Mobile sticky bottom bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md dark:bg-[#1F1B16]/95 border-t border-[#EFECE6] dark:border-white/10 grid grid-cols-3 divide-x divide-[#EFECE6] dark:divide-white/10 shadow-warm-card">
        <a
          href="tel:+919810147453"
          className="flex flex-col items-center justify-center py-2.5 text-[#1E1A14] dark:text-[#F4F0E8]"
        >
          <Phone className="h-4 w-4 text-[#E85D42]" />
          <span className="text-[10px] font-semibold mt-0.5">Call Desk</span>
        </a>
        <a
          href="https://wa.me/919810147453"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2.5 text-[#1E1A14] dark:text-[#F4F0E8]"
        >
          <MessageCircle className="h-4 w-4 text-[#2D5A43]" />
          <span className="text-[10px] font-semibold mt-0.5">WhatsApp</span>
        </a>
        <Link
          href="/medical-inquiry"
          className="flex flex-col items-center justify-center py-2.5 bg-[#E85D42] text-white font-bold"
        >
          <span className="text-xs">Submit Case</span>
        </Link>
      </div>
    </>
  )
}
