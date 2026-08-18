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
    name: "Rajesh Sharma",
    role: "New Delhi",
    country: "India",
    flag: "🇮🇳",
    treatment: "CABG Cardiac Bypass",
    hospital: "Medanta The Medicity",
    rating: 5,
    image: "/images/testimonials/rajesh.jpg",
    quote: "Dr. Trehan's team at Medanta was extraordinary. The admission and care coordination made my bypass surgery experience smooth and stress-free.",
  },
  {
    id: "2",
    name: "Priya Venkataraman",
    role: "Chennai",
    country: "India",
    flag: "🇮🇳",
    treatment: "Robotic Knee Replacement",
    hospital: "Apollo Hospitals",
    rating: 5,
    image: "https://images.unsplash.com/photo-1614283233556-f35b0c801ef1?w=400&h=400&fit=crop&crop=face",
    quote: "After suffering with severe osteoarthritis for 7 years, the robotic knee surgery in Chennai gave me back my mobility.",
  },
  {
    id: "3",
    name: "Amitabh Mukherjee",
    role: "Kolkata",
    country: "India",
    flag: "🇮🇳",
    treatment: "Living Donor Liver Transplant",
    hospital: "Indraprastha Apollo",
    rating: 5,
    image: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=400&h=400&fit=crop&crop=face",
    quote: "Finding the best transplant team was our biggest worry. The transparent hospital comparisons saved precious time for my family.",
  },
  {
    id: "4",
    name: "Sunita Deshmukh",
    role: "Pune",
    country: "India",
    flag: "🇮🇳",
    treatment: "Proton Beam Cancer Therapy",
    hospital: "Apollo Proton Cancer Centre",
    rating: 5,
    image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop&crop=face",
    quote: "The precision of proton therapy was remarkable. The medical team took complete care of my treatment protocol.",
  },
  {
    id: "5",
    name: "Vikramaditya Rathore",
    role: "Jaipur",
    country: "India",
    flag: "🇮🇳",
    treatment: "Minimally Invasive Spine Surgery",
    hospital: "Max Super Specialty Hospital",
    rating: 5,
    image: "https://images.unsplash.com/photo-1628157582853-a796fa650a6a?w=400&h=400&fit=crop&crop=face",
    quote: "I was back on my feet within 48 hours after my endoscopic spine procedure. Truly world-class surgical infrastructure.",
  },
  {
    id: "6",
    name: "Ananya Iyer",
    role: "Bengaluru",
    country: "India",
    flag: "🇮🇳",
    treatment: "Bone Marrow Transplant",
    hospital: "BLK-Max Super Speciality",
    rating: 5,
    image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=400&h=400&fit=crop&crop=face",
    quote: "The hematology team was world-class. From initial second opinion to post-transplant follow-ups, every detail was handled with deep care.",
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
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.15 }}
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
      className="group flex items-center gap-3.5 p-3 pr-6 rounded-[8px] bg-card hover:bg-accent border border-border cursor-pointer transition-colors shadow-none"
    >
      <div className="relative w-10 h-10 rounded-[4px] overflow-hidden border border-border shrink-0">
        <Image
          src={testimonial.image}
          alt={testimonial.name}
          fill
          className="object-cover object-top"
          sizes="40px"
        />
      </div>
      <div className="flex flex-col items-start leading-tight">
        <span className="text-xs font-semibold text-foreground flex items-center gap-1">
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
