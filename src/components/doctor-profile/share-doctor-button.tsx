'use client'

import { useEffect, useRef, useState } from 'react'
import { Share2, Check, Copy, Mail, MessageCircle } from 'lucide-react'

interface ShareDoctorButtonProps {
  doctorName: string
  speciality: string
  hospitalName: string
  variant: 'hero' | 'bar'
}

export function ShareDoctorButton({
  doctorName,
  speciality,
  hospitalName,
  variant,
}: ShareDoctorButtonProps) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const copyTimerRef = useRef<number | null>(null)

  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  const getShareUrl = () => {
    if (typeof window === 'undefined') return ''
    return `${window.location.origin}${window.location.pathname}`
  }

  const shareText = `Check out ${doctorName} (${speciality}) at ${hospitalName} on MediserveIndia:`

  const handleTriggerClick = async () => {
    const isCoarsePointer =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(pointer: coarse)').matches

    if (isCoarsePointer && typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `${doctorName} | MediserveIndia`,
          text: shareText,
          url: getShareUrl(),
        })
        return
      } catch (err) {
        if ((err as DOMException)?.name === 'AbortError') return
      }
    }

    setOpen((prev) => !prev)
  }

  const handleCopyLink = async () => {
    const url = getShareUrl()
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = url
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }

    setCopied(true)
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current)
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false)
      setOpen(false)
    }, 1500)
  }

  const handleWhatsApp = () => {
    const url = getShareUrl()
    const message = `${shareText}\n${url}`
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
    setOpen(false)
  }

  const handleEmail = () => {
    const url = getShareUrl()
    const subject = `${doctorName} - ${speciality} | MediserveIndia`
    const body = `${shareText}\n\n${url}`
    window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setOpen(false)
  }

  const triggerClasses =
    variant === 'hero'
      ? 'w-full min-h-[42px] rounded-[10px] bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#164e63]'
      : 'shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] text-xs font-medium text-foreground bg-muted/40 hover:bg-muted border border-border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891b2]'

  const menuAlignClasses =
    variant === 'hero' ? 'left-0 right-0 mt-2' : 'right-0 mt-2 w-52'

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={handleTriggerClick}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={`Share ${doctorName}'s profile`}
        className={triggerClasses}
      >
        {copied ? (
          <>
            <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            <span>Link Copied</span>
          </>
        ) : (
          <>
            <Share2 className={variant === 'hero' ? 'h-4 w-4' : 'h-3.5 w-3.5'} aria-hidden="true" />
            <span>{variant === 'hero' ? 'Share Profile' : 'Share'}</span>
          </>
        )}
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Share options"
          className={`absolute z-50 ${menuAlignClasses} rounded-[12px] border border-border bg-card text-card-foreground shadow-xl p-1.5`}
        >
          <button
            type="button"
            role="menuitem"
            onClick={handleWhatsApp}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-[8px] text-xs font-medium text-left hover:bg-muted transition-colors cursor-pointer"
          >
            <MessageCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
            <span>Share on WhatsApp</span>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={handleCopyLink}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-[8px] text-xs font-medium text-left hover:bg-muted transition-colors cursor-pointer"
          >
            {copied ? (
              <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4 text-muted-foreground shrink-0" aria-hidden="true" />
            )}
            <span>{copied ? 'Link Copied!' : 'Copy Profile Link'}</span>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={handleEmail}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-[8px] text-xs font-medium text-left hover:bg-muted transition-colors cursor-pointer"
          >
            <Mail className="h-4 w-4 text-[#0891b2] dark:text-[#22d3ee] shrink-0" aria-hidden="true" />
            <span>Share via Email</span>
          </button>
        </div>
      )}
    </div>
  )
}
