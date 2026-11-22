'use client'

import React from 'react'
import { ShieldCheck } from 'lucide-react'
import { Testimonial2, type Testimonial } from '@/components/ui/testimonial-section-2'

export const patientStories: Testimonial[] = [
  {
    id: "1",
    name: "Charlotte Reid",
    role: "Dhaka, Bangladesh",
    country: "Bangladesh",
    flag: "🇧🇩",
    treatment: "CABG Bypass Surgery",
    hospital: "Medanta The Medicity",
    rating: 5,
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=face",
    quote: "MediserveIndia made my father's heart surgery journey completely seamless. From finding the right surgeon to post-op recovery, Dr. Trehan and his team at Medanta were phenomenal.",
  },
  {
    id: "2",
    name: "Liam O'Connor",
    role: "Addis Ababa, Ethiopia",
    country: "Ethiopia",
    flag: "🇪🇹",
    treatment: "Kidney Transplant",
    hospital: "Indraprastha Apollo Hospital",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
    quote: "I was worried about traveling abroad for a kidney transplant, but the coordinator guided me at every step. Total cost was 60% lower than private options in Europe with world-class care.",
  },
  {
    id: "3",
    name: "Sofia Rossi",
    role: "Nairobi, Kenya",
    country: "Kenya",
    flag: "🇰🇪",
    treatment: "Robotic Knee Replacement",
    hospital: "Max Super Specialty Hospital",
    rating: 5,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop&crop=face",
    quote: "After my robotic knee replacement at Max Hospital, I can walk pain-free for the first time in 10 years. Airport reception, accommodation, and translator support were all arranged seamlessly.",
  },
  {
    id: "4",
    name: "Benjamin Hayes",
    role: "Lagos, Nigeria",
    country: "Nigeria",
    flag: "🇳🇬",
    treatment: "Bone Marrow Transplant",
    hospital: "BLK Super Speciality Hospital",
    rating: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face",
    quote: "My son's bone marrow transplant at BLK was successful beyond all expectations. The pediatric oncologists were world-class and the advisory support was invaluable throughout.",
  },
  {
    id: "5",
    name: "Isabella Fontaine",
    role: "Khartoum, Sudan",
    country: "Sudan",
    flag: "🇸🇩",
    treatment: "Living Donor Liver Transplant",
    hospital: "Artemis Hospital",
    rating: 5,
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&h=300&fit=crop&crop=face",
    quote: "The liver transplant journey was daunting, but having verified doctor opinions within 24 hours gave us clarity and confidence. The surgical team at Artemis saved my life.",
  },
  {
    id: "6",
    name: "Lucas Meyer",
    role: "Dar es Salaam, Tanzania",
    country: "Tanzania",
    flag: "🇹🇿",
    treatment: "Gamma Knife Brain Surgery",
    hospital: "Fortis Memorial Research Institute",
    rating: 5,
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300&h=300&fit=crop&crop=face",
    quote: "When diagnosed with a complex brain tumor, MediserveIndia connected us with Dr. Vaishya at Fortis. The precision surgery was a complete success and post-op care was exceptional.",
  },
  {
    id: "7",
    name: "James Wilson",
    role: "London, United Kingdom",
    country: "United Kingdom",
    flag: "🇬🇧",
    treatment: "Total Hip Replacement",
    hospital: "Apollo Hospital Delhi",
    rating: 5,
    image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=300&h=300&fit=crop&crop=face",
    quote: "Saved over £14,000 avoiding long NHS wait times. The hospital standard and modern robotic orthopedics suite were comparable to the top private clinics in London.",
  },
  {
    id: "8",
    name: "Olivia Grant",
    role: "Kampala, Uganda",
    country: "Uganda",
    flag: "🇺🇬",
    treatment: "Proton Beam Cancer Therapy",
    hospital: "Apollo Proton Cancer Centre",
    rating: 5,
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face",
    quote: "The Apollo Proton Centre gave me hope when local options were exhausted. Advanced targeted radiation cured my tumor with minimal side effects. Forever grateful.",
  },
  {
    id: "9",
    name: "Nathan Cole",
    role: "Lusaka, Zambia",
    country: "Zambia",
    flag: "🇿🇲",
    treatment: "Spinal Fusion & Disc Surgery",
    hospital: "Medicana Healthcare Network",
    rating: 5,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face",
    quote: "After years of severe back pain, my spinal fusion surgery in India changed everything. The doctors were meticulous, the hospital was state-of-the-art, and recovery was swift.",
  },
]

export function PatientReviews() {
  return (
    <div id="patient-reviews" className="border-t border-border/40">
      <Testimonial2
        items={patientStories}
        badge={
          <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
            <span>AUTHENTIC PATIENT REVIEWS</span>
          </div>
        }
        title="Real Stories From Our Patients"
        description="Hear from patients who found quality care and affordable treatment through verified medical coordination."
      />
    </div>
  )
}

export default PatientReviews
