'use client'

import { useEffect, useState } from 'react'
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
            className="h-11 w-11 rounded-full bg-slate-800 dark:bg-slate-700 hover:bg-slate-900 dark:hover:bg-slate-600 text-white shadow-lg"
            aria-label="Scroll to top"
          >
            <ArrowUp className="h-5 w-5" />
          </Button>
        )}

        {/* Chat / WhatsApp */}
        <button
          onClick={() => openModal()}
          className="group relative h-12 w-12 lg:h-14 lg:w-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg flex items-center justify-center transition-all hover:scale-110"
          aria-label="Chat with us"
        >
          <MessageCircle className="h-6 w-6" />
          <span className="absolute inset-0 rounded-full animate-pulse-ring" />
          {/* Tooltip */}
          <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-slate-900 text-white text-xs font-medium px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Chat with us
          </span>
        </button>

        {/* Call */}
        {showCallBubble && (
          <a
            href="tel:+919810147453"
            className="group relative h-12 w-12 lg:h-14 lg:w-14 rounded-full bg-sky-500 hover:bg-sky-600 text-white shadow-lg flex items-center justify-center transition-all hover:scale-110"
            aria-label="Call us"
          >
            <Phone className="h-5 w-5" />
            <span className="absolute inset-0 rounded-full animate-pulse-ring" />
            {/* Tooltip / dismissable bubble */}
            <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-xs font-semibold px-3 py-2 rounded-lg shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-slate-100 dark:border-slate-700">
              Call: +91 981 014 7453
            </span>
            <button
              onClick={(e) => { e.preventDefault(); setShowCallBubble(false) }}
              className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600"
              aria-label="Dismiss"
            >
              <X className="h-3 w-3" />
            </button>
          </a>
        )}
      </div>

      {/* Mobile sticky bottom bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 grid grid-cols-3 divide-x divide-slate-100 dark:divide-slate-800 shadow-lg">
        <a
          href="tel:+919810147453"
          className="flex flex-col items-center justify-center py-2.5 text-slate-700 dark:text-slate-200 hover:text-sky-600 dark:hover:text-sky-400"
        >
          <Phone className="h-5 w-5" />
          <span className="text-[10px] font-medium mt-0.5">Call</span>
        </a>
        <a
          href="#teleconsultation"
          className="flex flex-col items-center justify-center py-2.5 text-slate-700 dark:text-slate-200 hover:text-sky-600 dark:hover:text-sky-400"
        >
          <MessageCircle className="h-5 w-5" />
          <span className="text-[10px] font-medium mt-0.5">Chat</span>
        </a>
        <button
          onClick={() => openModal()}
          className="flex flex-col items-center justify-center py-2.5 bg-gradient-to-r from-sky-500 to-sky-600 text-white"
        >
          <span className="text-xs font-bold">Get Quote</span>
        </button>
      </div>
    </>
  )
}
