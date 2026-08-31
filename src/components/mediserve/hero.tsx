'use client'

import React, { useState, useEffect } from 'react'
import { PulseFitHero } from '@/components/ui/pulse-fit-hero'
import { useQuoteStore } from '@/lib/quote-store'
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

export const SPECIALTY_PROGRAMS = [
  {
    id: "cardiology",
    image: "/images/section images/cardiology-banner.webp",
    fallbackImage: "/images/section images/cardiology-banner.jpeg",
    category: "CARDIOLOGY",
    title: "Cardiology & Heart Surgery",
    subtitle: "Apollo & Fortis Network · Advanced Cardiac Care",
  },
  {
    id: "oncology",
    image: "/images/section images/oncology-banner.webp",
    fallbackImage: "/images/section images/oncology-banner.jpeg",
    category: "ONCOLOGY",
    title: "Oncology & Cancer Care",
    subtitle: "Tata Memorial & Apollo Proton · Precision Oncology",
  },
  {
    id: "cosmetic-surgery",
    image: "/images/section images/cosmetic-surgery-banner.webp",
    fallbackImage: "/images/section images/cosmetic-surgery-banner.jpeg",
    category: "COSMETIC SURGERY",
    title: "Cosmetic & Plastic Surgery",
    subtitle: "Board-Certified Aesthetic Surgeons",
  },
  {
    id: "gastroenterology",
    image: "/images/section images/gastroenterology-banner.webp",
    fallbackImage: "/images/section images/gastroenterology-banner.jpeg",
    category: "GASTROENTEROLOGY",
    title: "Bariatric & Gastroenterology",
    subtitle: "Laparoscopic Weight Loss & GI Care",
  },
  {
    id: "ophthalmology",
    image: "/images/section images/ophthalmology-banner.webp",
    fallbackImage: "/images/section images/ophthalmology-banner.jpeg",
    category: "OPHTHALMOLOGY",
    title: "Ophthalmology & Eye Surgery",
    subtitle: "SMILE, LASIK & Retinal Surgery",
  },
  {
    id: "organ-transplant",
    image: "/images/section images/organ-transplant-banner.webp",
    fallbackImage: "/images/section images/organ-transplant-banner.jpeg",
    category: "TRANSPLANTS",
    title: "Organ Transplants (Liver, Kidney, Heart)",
    subtitle: "Living Donor Excellence · High Success Rates",
  },
  {
    id: "orthopaedics",
    image: "/images/section images/orthopaedics-banner.webp",
    fallbackImage: "/images/section images/orthopaedics-banner.jpeg",
    category: "ORTHOPAEDICS",
    title: "Robotic Joint Replacement",
    subtitle: "Max Healthcare & Manipal · Knee & Hip Surgery",
  },
  {
    id: "ivf-fertility",
    image: "/images/section images/ivf-fertility-banner.webp",
    fallbackImage: "/images/section images/ivf-fertility-banner.jpeg",
    category: "IVF & FERTILITY",
    title: "IVF & Advanced Fertility Care",
    subtitle: "ICSI, PGT-A & High Clinical Pregnancy Rates",
  },
  {
    id: "neuro-spine",
    image: "/images/section images/neuro-spine-banner.webp",
    fallbackImage: "/images/section images/neuro-spine-banner.jpeg",
    category: "NEURO & SPINE",
    title: "Spine & Neuro Surgery",
    subtitle: "Medanta The Medicity · Minimally Invasive Spine",
  },
  {
    id: "dental-surgery",
    image: "/images/section images/dental-surgery-banner.webp",
    fallbackImage: "/images/section images/dental-surgery-banner.jpeg",
    category: "DENTAL CARE",
    title: "Dental Implants & Smile Restoration",
    subtitle: "All-on-4 Implants & Full Mouth Rehabilitation",
  },
  {
    id: "urology-nephrology",
    image: "/images/section images/urology-nephrology-banner.webp",
    fallbackImage: "/images/section images/urology-nephrology-banner.jpeg",
    category: "UROLOGY",
    title: "Urology & Kidney Care",
    subtitle: "Laser Stone Removal & Robotic Prostatectomy",
  },
  {
    id: "pediatric-cardiac",
    image: "/images/section images/pediatric-cardiac-banner.webp",
    fallbackImage: "/images/section images/pediatric-cardiac-banner.jpeg",
    category: "PEDIATRICS",
    title: "Pediatric Care & Pediatric Cardiac",
    subtitle: "Congenital Heart Defect & Neonatal Surgery",
  },
  {
    id: "bone-marrow-transplant",
    image: "/images/section images/bone-marrow-transplant-banner.webp",
    fallbackImage: "/images/section images/bone-marrow-transplant-banner.jpeg",
    category: "HEMATOLOGY",
    title: "Bone Marrow & Stem Cell Transplant",
    subtitle: "Autologous & Allogeneic BMT Center",
  },
  {
    id: "ent-cochlear",
    image: "/images/section images/ent-cochlear-banner.webp",
    fallbackImage: "/images/section images/ent-cochlear-banner.jpeg",
    category: "ENT CARE",
    title: "ENT & Cochlear Implant Surgery",
    subtitle: "Hearing Restoration & Endoscopic Sinus",
  },
]

export function Hero() {
  const { openModal } = useQuoteStore()
  const router = useRouter()

  const programs = SPECIALTY_PROGRAMS.map((item) => ({
    ...item,
    onClick: () => openModal(item.title),
  }))

  return (
    <div className="relative border-b border-border bg-background">
      <PulseFitHero
        showHeader={false}
        pillBadge={{
          text: "NABH & JCI Hospital Network",
          highlight: "Zero Patient Advisory Fees",
        }}
        title="30 Years of Helping Patients Access Treatment in India."
        subtitle="Helping international patients find the right specialists, accredited JCI & NABH tertiary hospitals, and transparent treatment options in India with expert guidance and end-to-end support."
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
        disclaimer="*Free patient advisory service · Direct hospital billing with zero markup"
        socialProof={{
          avatars: [
            "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face",
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
            "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
            "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&crop=face",
          ],
          text: "Trusted by 12,500+ international patients across 45+ countries",
        }}
        programs={programs}
      />
    </div>
  )
}
