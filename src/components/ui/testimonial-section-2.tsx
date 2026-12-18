"use client"

import React, { useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { X, Star, Quote } from "lucide-react"

export interface Testimonial {
  id: string
  name: string
  role: string
  image: string
  quote: string
  rating?: number
  country?: string
  treatment?: string
  hospital?: string
  flag?: string
}

export const defaultTestimonials: Testimonial[] = [
  {
    id: "1",
    name: "James Wilson",
    role: "London, United Kingdom",
    country: "United Kingdom",
    flag: "🇬🇧",
    treatment: "Total Hip Replacement",
    hospital: "Apollo Hospitals, Chennai",
    rating: 5,
    image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&h=400&fit=crop&crop=face",
    quote: "Saved over £14,000 avoiding long NHS wait times. The hospital standard and modern robotic orthopedics suite were comparable to the top private clinics in London.",
  },
  {
    id: "2",
    name: "Aisha Mohammed",
    role: "Dhaka, Bangladesh",
    country: "Bangladesh",
    flag: "🇧🇩",
    treatment: "CABG Cardiac Bypass Surgery",
    hospital: "Medanta The Medicity, Gurugram",
    rating: 5,
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face",
    quote: "MediserveIndia made my father's cardiac surgery journey completely stress-free. From coordinating doctor opinions to hospital admission under Dr. Trehan, everything was smooth and transparent.",
  },
  {
    id: "3",
    name: "Daniel Bekele",
    role: "Addis Ababa, Ethiopia",
    country: "Ethiopia",
    flag: "🇪🇹",
    treatment: "Living Donor Kidney Transplant",
    hospital: "Indraprastha Apollo Hospital, New Delhi",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
    quote: "I was guided at every step for my kidney transplant in India. Total cost was 60% lower than options in Europe with internationally certified clinical quality and zero stress.",
  },
  {
    id: "4",
    name: "Grace Wanjiku",
    role: "Nairobi, Kenya",
    country: "Kenya",
    flag: "🇰🇪",
    treatment: "Robotic Knee Replacement",
    hospital: "Max Super Specialty Hospital, Saket",
    rating: 5,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=face",
    quote: "After my bilateral robotic knee replacement at Max Hospital, I was walking pain-free within 48 hours. Airport reception, accommodation, and translator support were all arranged seamlessly.",
  },
  {
    id: "5",
    name: "Emeka Obi",
    role: "Lagos, Nigeria",
    country: "Nigeria",
    flag: "🇳🇬",
    treatment: "Bone Marrow Transplant",
    hospital: "BLK-Max Super Speciality Hospital, New Delhi",
    rating: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face",
    quote: "Our medical advisor was available 24/7 on WhatsApp. The pediatric BMT team at BLK was world-class and the transparent cost estimate saved our family from unexpected hospital bills.",
  },
  {
    id: "6",
    name: "Fatima Al-Rashid",
    role: "Dubai, UAE",
    country: "United Arab Emirates",
    flag: "🇦🇪",
    treatment: "Proton Beam Cancer Therapy",
    hospital: "Apollo Proton Cancer Centre, Chennai",
    rating: 5,
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face",
    quote: "The Apollo Proton Centre gave me hope when local options were exhausted. Advanced targeted radiation cured my tumor with minimal side effects. Forever grateful.",
  },
  {
    id: "7",
    name: "Ahmed Hassan",
    role: "Muscat, Oman",
    country: "Oman",
    flag: "🇴🇲",
    treatment: "Living Donor Liver Transplant",
    hospital: "Artemis Hospital, Gurugram",
    rating: 5,
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=face",
    quote: "The liver transplant journey was daunting, but having verified doctor opinions within 24 hours gave us clarity and confidence. The surgical team at Artemis saved my life.",
  },
  {
    id: "8",
    name: "Fatuma Said",
    role: "Dar es Salaam, Tanzania",
    country: "Tanzania",
    flag: "🇹🇿",
    treatment: "Gamma Knife Brain Surgery",
    hospital: "Fortis Memorial Research Institute, Gurugram",
    rating: 5,
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=400&fit=crop&crop=face",
    quote: "When diagnosed with a complex brain tumor, MediserveIndia connected us with Fortis. The precision surgery was a complete success and post-op care was exceptional.",
  },
  {
    id: "9",
    name: "Sarah Mitchell",
    role: "New York, United States",
    country: "United States",
    flag: "🇺🇸",
    treatment: "Minimally Invasive Spine Surgery",
    hospital: "Manipal Hospital, Bengaluru",
    rating: 5,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face",
    quote: "I was back on my feet within 48 hours after my endoscopic spine procedure. Truly world-class surgical infrastructure and attentive nursing staff.",
  },
]

export interface TestimonialSectionProps {
  items?: Testimonial[]
  title?: React.ReactNode
  badge?: React.ReactNode
  description?: React.ReactNode
  className?: string
}

export function Testimonial2({
  items = defaultTestimonials,
  title = "Real Stories From Our Patients",
  badge,
  description = "Hear from patients who found quality care and affordable treatment through MediserveIndia.",
  className = "",
}: TestimonialSectionProps) {
  const [selected, setSelected] = useState<Testimonial | null>(null)

  const activeItems = items && items.length > 0 ? items : defaultTestimonials

  const rowSize = Math.max(1, Math.ceil(activeItems.length / 3))
  const row1 = activeItems.slice(0, rowSize)
  const row2 = activeItems.slice(rowSize, rowSize * 2)
  const row3 = activeItems.slice(rowSize * 2)

  return (
    <section
      className={`relative w-full py-20 lg:py-28 overflow-hidden bg-background text-foreground border-b border-border transition-colors ${className}`}
      aria-label="Testimonials"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12 space-y-3">
        {badge && (
          <div className="inline-flex items-center gap-1.5 mb-2">
            {badge}
          </div>
        )}
        <h2 className="font-display-lg text-foreground text-balance">
          {title}
        </h2>
        {description && (
          <p className="text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed text-balance">
            {description}
          </p>
        )}
      </div>

      {/* Main Container acting as the viewport */}
      <div className="relative w-full">
        {/* Fades */}
        <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-36 bg-gradient-to-r from-background to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-36 bg-gradient-to-l from-background to-transparent z-20 pointer-events-none" />

        {/* Content Rows */}
        <div className="relative z-10 flex flex-col gap-5 py-6 items-center justify-center overflow-hidden">
          {[row1, row2, row3].filter((r) => r.length > 0).map((row, rowIndex) => (
            <motion.div
              key={rowIndex}
              className="flex items-center gap-4 min-w-max"
              animate={{
                x: rowIndex % 2 === 0 ? ["0%", "-25%"] : ["-25%", "0%"],
              }}
              transition={{
                duration: 50,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {[...row, ...row, ...row, ...row].map((testimonial, i) => (
                <Capsule
                  key={`${testimonial.id}-${i}`}
                  testimonial={testimonial}
                  onClick={() => setSelected(testimonial)}
                />
              ))}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal Dialog (8px geometry, Level 4 shadow) */}
      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ type: 'spring', stiffness: 350, damping: 28 }}
              className="relative w-full max-w-lg bg-card text-card-foreground p-8 rounded-[8px] border border-border shadow-modal z-50"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground rounded-[4px] hover:bg-accent transition-colors cursor-pointer"
                aria-label="Close testimonial"
              >
                <X size={18} />
              </button>

              <div className="flex flex-col items-center text-center space-y-5">
                <Quote className="w-8 h-8 text-muted-foreground/30" />

                {selected.rating && (
                  <div className="flex items-center gap-1">
                    {Array.from({ length: selected.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                )}

                <p className="text-base font-normal leading-relaxed text-foreground">
                  &ldquo;{selected.quote}&rdquo;
                </p>

                <div className="flex items-center gap-4 pt-4 border-t border-border w-full justify-center">
                  <div className="relative w-12 h-12 rounded-[4px] overflow-hidden border border-border shrink-0">
                    <Image
                      src={selected.image}
                      alt={selected.name}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="text-left">
                    <h4 className="font-semibold text-sm text-foreground flex items-center gap-1.5">
                      <span>{selected.name}</span>
                      {selected.flag && <span>{selected.flag}</span>}
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      {selected.role || selected.country}
                    </p>
                    {(selected.treatment || selected.hospital) && (
                      <p className="text-[11px] font-mono text-foreground font-medium mt-0.5">
                        {selected.treatment} {selected.hospital ? `· ${selected.hospital}` : ""}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
function Capsule({
  testimonial,
  onClick,
}: {
  testimonial: Testimonial
  onClick: () => void
}) {
  return (
    <div
      onClick={onClick}
      className="group flex items-center gap-3.5 p-3.5 pr-6 rounded-[8px] bg-card hover:bg-card hover:border-primary/50 dark:hover:border-primary/40 hover:shadow-[0_16px_36px_-8px_rgba(0,0,0,0.15)] dark:hover:shadow-[0_16px_36px_-8px_rgba(0,0,0,0.65)] hover:-translate-y-1.5 hover:scale-105 border border-border cursor-pointer transition-all duration-300 ease-out shadow-none active:scale-95"
    >
      <div className="relative w-11 h-11 rounded-[6px] overflow-hidden border border-border group-hover:border-primary/50 shrink-0 transition-colors shadow-2xs">
        <Image
          src={testimonial.image}
          alt={testimonial.name}
          fill
          className="object-cover object-top group-hover:scale-115 group-hover:brightness-105 transition-all duration-500 ease-out"
          sizes="44px"
        />
      </div>
      <div className="flex flex-col items-start leading-tight">
        <span className="text-xs font-semibold text-foreground flex items-center gap-1 group-hover:text-primary transition-colors">
          <span>{testimonial.name}</span>
          {testimonial.flag && <span className="text-xs">{testimonial.flag}</span>}
        </span>
        <span className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5">
          {testimonial.role || testimonial.treatment || testimonial.country}
        </span>
      </div>
    </div>
  )
}

export default Testimonial2
