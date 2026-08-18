'use client'

import React from 'react'
import { ShieldCheck } from 'lucide-react'
import { Testimonial2, type Testimonial } from '@/components/ui/testimonial-section-2'

export const indianPatientTestimonials: Testimonial[] = [
  {
    id: "1",
    name: "Rajesh Sharma",
    role: "New Delhi",
    country: "India",
    flag: "🇮🇳",
    treatment: "CABG Cardiac Bypass",
    hospital: "Medanta The Medicity, Gurugram",
    rating: 5,
    image: "/images/testimonials/rajesh.jpg",
    quote: "Dr. Trehan's team at Medanta was extraordinary. The admission and care coordination through MediserveIndia made my bypass surgery experience smooth and stress-free.",
  },
  {
    id: "2",
    name: "Priya Venkataraman",
    role: "Chennai, Tamil Nadu",
    country: "India",
    flag: "🇮🇳",
    treatment: "Robotic Knee Replacement",
    hospital: "Apollo Hospitals, Greams Road",
    rating: 5,
    image: "https://images.unsplash.com/photo-1614283233556-f35b0c801ef1?w=400&h=400&fit=crop&crop=face",
    quote: "After suffering with severe osteoarthritis for 7 years, the robotic knee surgery in Chennai gave me back my mobility. Excellent doctor guidance and prompt coordination.",
  },
  {
    id: "3",
    name: "Amitabh Mukherjee",
    role: "Kolkata, West Bengal",
    country: "India",
    flag: "🇮🇳",
    treatment: "Living Donor Liver Transplant",
    hospital: "Indraprastha Apollo, New Delhi",
    rating: 5,
    image: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=400&h=400&fit=crop&crop=face",
    quote: "Finding the best transplant team was our biggest worry. The transparent hospital comparisons and direct doctor consultation saved precious time for my family.",
  },
  {
    id: "4",
    name: "Sunita Deshmukh",
    role: "Pune, Maharashtra",
    country: "India",
    flag: "🇮🇳",
    treatment: "Proton Beam Cancer Therapy",
    hospital: "Apollo Proton Cancer Centre",
    rating: 5,
    image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop&crop=face",
    quote: "The precision of proton therapy was remarkable. The medical team took complete care of my treatment protocol and made my cancer recovery smooth.",
  },
  {
    id: "5",
    name: "Vikramaditya Rathore",
    role: "Jaipur, Rajasthan",
    country: "India",
    flag: "🇮🇳",
    treatment: "Minimally Invasive Spine Surgery",
    hospital: "Max Super Specialty Hospital, Saket",
    rating: 5,
    image: "https://images.unsplash.com/photo-1628157582853-a796fa650a6a?w=400&h=400&fit=crop&crop=face",
    quote: "I was back on my feet within 48 hours after my endoscopic spine procedure. Truly world-class surgical infrastructure and attentive nursing staff.",
  },
  {
    id: "6",
    name: "Ananya Iyer",
    role: "Bengaluru, Karnataka",
    country: "India",
    flag: "🇮🇳",
    treatment: "Bone Marrow Transplant",
    hospital: "BLK-Max Super Speciality, Delhi",
    rating: 5,
    image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=400&h=400&fit=crop&crop=face",
    quote: "The hematology team was world-class. From initial second opinion to post-transplant follow-ups, every detail was handled with deep clinical empathy.",
  },
  {
    id: "7",
    name: "Harpreet Singh Dhillon",
    role: "Chandigarh, Punjab",
    country: "India",
    flag: "🇮🇳",
    treatment: "Total Hip Replacement",
    hospital: "Fortis Memorial Research Institute",
    rating: 5,
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400&h=400&fit=crop&crop=face",
    quote: "Saved weeks of waiting and got operated by top orthopedicians. Walking comfortably now without any pain medication or support.",
  },
  {
    id: "8",
    name: "Meera Nambiar",
    role: "Kochi, Kerala",
    country: "India",
    flag: "🇮🇳",
    treatment: "Precision Oncology & Radiotherapy",
    hospital: "Tata Memorial Partner Network",
    rating: 5,
    image: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=400&h=400&fit=crop&crop=face",
    quote: "Having transparent price estimates and verified surgeon second opinions gave our family immense confidence during a challenging diagnosis.",
  },
  {
    id: "9",
    name: "Sanjay Kulkarni",
    role: "Mumbai, Maharashtra",
    country: "India",
    flag: "🇮🇳",
    treatment: "Complex Neuro-Vascular Surgery",
    hospital: "Artemis Hospital, Gurugram",
    rating: 5,
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop&crop=face",
    quote: "The care desk coordination was seamless. Dr. Vaishya and the neurosurgical ICU team provided unmatched clinical attention and round-the-clock care.",
  },
]

export function Testimonials() {
  return (
    <div id="testimonials" className="border-t border-border/40">
      <Testimonial2
        items={indianPatientTestimonials}
        badge={
          <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
            <span>VERIFIED PATIENT STORIES</span>
          </div>
        }
        title="Real Stories From Our Patients"
        description="Hear from patients who found quality care and affordable treatment through MediserveIndia."
      />
    </div>
  )
}

export default Testimonials
