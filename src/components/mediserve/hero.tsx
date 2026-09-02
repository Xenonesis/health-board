'use client'

import React from 'react'
import { CinematicTrustHero } from './cinematic-trust-hero'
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
  return <CinematicTrustHero />
}
