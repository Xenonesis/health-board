'use client'

import React, { useState, useEffect } from 'react'
import { PulseFitHero } from '@/components/ui/pulse-fit-hero'
import { useQuoteStore } from '@/lib/quote-store'
import { HeroStats } from '@/components/lyfboat/hero-stats'
import { useRouter } from 'next/navigation'
import { formatPrice } from '@/lib/utils'

interface ProcedureItem {
  id: string
  name: string
  category: string
  description: string
  image: string
  startingPrice: number
  duration: string
}

const DEFAULT_PROGRAMS = [
  {
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=80",
    category: "CARDIOLOGY",
    title: "Cardiac Bypass & Valve Surgery",
    subtitle: "Apollo & Fortis Network · From ₹3,73,500 ($4,500)",
  },
  {
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&auto=format&fit=crop&q=80",
    category: "ORTHOPEDICS",
    title: "Robotic Joint Replacement",
    subtitle: "Max Healthcare & Manipal · From ₹3,73,500 ($4,500)",
  },
  {
    image: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=800&auto=format&fit=crop&q=80",
    category: "ONCOLOGY",
    title: "Proton Beam & Cancer Surgery",
    subtitle: "Tata Memorial & Apollo Proton · From ₹29,05,000 ($35,000)",
  },
  {
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&auto=format&fit=crop&q=80",
    category: "NEURO & SPINE",
    title: "Minimally Invasive Spine Surgery",
    subtitle: "Medanta The Medicity · From ₹6,22,500 ($7,500)",
  },
  {
    image: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=800&auto=format&fit=crop&q=80",
    category: "TRANSPLANTS",
    title: "Living Donor Liver & Kidney",
    subtitle: "Gleneagles & Fortis · 95%+ High Success Rate",
  },
]

export function Hero() {
  const { openModal } = useQuoteStore()
  const router = useRouter()
  const [programs, setPrograms] = useState(DEFAULT_PROGRAMS)

  useEffect(() => {
    let cancelled = false
    fetch('/api/procedures?limit=6')
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled && data.procedures && Array.isArray(data.procedures) && data.procedures.length > 0) {
          const mapped = data.procedures.slice(0, 6).map((p: ProcedureItem) => ({
            image: p.image || "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&auto=format&fit=crop&q=80",
            category: p.category.toUpperCase(),
            title: p.name,
            subtitle: `From ${formatPrice(p.startingPrice, 'INR')} (~$${p.startingPrice.toLocaleString()}) · ${p.duration}`,
            onClick: () => openModal(p.name),
          }))
          setPrograms(mapped)
        }
      })
      .catch((err) => {
        console.warn('Hero dynamic procedures load fallback:', err)
      })
    return () => {
      cancelled = true
    }
  }, [openModal])

  return (
    <div className="relative border-b border-border bg-background">
      <PulseFitHero
        showHeader={false}
        pillBadge={{
          text: "NABH & JCI Hospital Network",
          highlight: "Zero Patient Advisory Fees",
        }}
        title={
          <>
            World-class medical care in India,{' '}
            <span className="text-primary underline decoration-primary/30 underline-offset-8">transparent</span> and simplified.
          </>
        }
        subtitle="Compare accredited JCI & NABH tertiary hospitals, receive verified surgeon opinions within 24 hours, and get transparent price estimates with zero paperwork stress."
        primaryAction={{
          label: "Get Free Doctor Opinion",
          onClick: () => openModal(),
        }}
        secondaryAction={{
          label: "Compare Hospital Costs",
          onClick: () => {
            const el = document.getElementById('cost-calculator')
            if (el) {
              el.scrollIntoView({ behavior: 'smooth' })
            } else {
              router.push('/medical-inquiry')
            }
          },
        }}
        disclaimer="*Free advisory service · Direct hospital billing with zero markup"
        socialProof={{
          avatars: [
            "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face",
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
            "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
            "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&crop=face",
          ],
          text: "Join 12,500+ international patients guided across 45+ countries",
        }}
        programs={programs}
      />

      {/* Trust & SLA Verification Stats Strip */}
      <div className="container mx-auto px-4 sm:px-6 py-8 border-t border-border/60">
        <HeroStats />
      </div>
    </div>
  )
}
