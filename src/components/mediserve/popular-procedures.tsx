'use client'

import React from 'react'
import Link from 'next/link'

// 1. Orthopedics (Fractured/joint bone)
function OrthopedicsIcon({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Top bone fragment */}
      <path
        d="M28 8C29.5 6.5 32 6.5 33.5 8C35 9.5 35 12 33.5 13.5L30 17L22 13L24 10C22.5 8.5 22.5 6 24 4.5C25.5 3 28 3 29.5 4.5"
        stroke="#475569"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Jagged fracture line */}
      <path
        d="M21 16.5L25 19.5L19 23L23 26"
        stroke="#0084d1"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Bottom bone fragment */}
      <path
        d="M17 26.5L20 30L16 35C14.5 36.5 12 36.5 10.5 35C9 33.5 9 31 10.5 29.5L14 26C12.5 24.5 12.5 22 14 20.5C15.5 19 18 19 19.5 20.5"
        stroke="#475569"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Accent fracture sparks */}
      <path d="M26 15L29 14" stroke="#0084d1" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M15 28L13 30" stroke="#0084d1" strokeWidth="1.75" strokeLinecap="round" />
      <circle cx="28" cy="22" r="1.25" fill="#0084d1" />
    </svg>
  )
}

// 2. Knee Replacement (Femur, tibia, knee joint with replacement circle implant)
function KneeReplacementIcon({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Femur shaft (upper leg) */}
      <path
        d="M16 10C16 7 24 7 24 10V18C24 20 20 20 20 22"
        stroke="#475569"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      {/* Knee joint replacement implant */}
      <circle cx="22" cy="24" r="5" stroke="#0084d1" strokeWidth="2" fill="#e0f2fe" className="dark:fill-sky-950/40" />
      <circle cx="22" cy="24" r="2" fill="#0084d1" />
      {/* Tibia & Fibula shaft (lower leg) */}
      <path
        d="M20 26V37C20 39 23 40 23 42H30C30 40 26 39 26 37V26"
        stroke="#475569"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Foot contour */}
      <path
        d="M30 42H35C36.5 42 36.5 44 35 44H20"
        stroke="#475569"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

// 3. Hip Replacement (Pelvis bone + femoral stem ball-and-socket implant)
function HipReplacementIcon({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Pelvis iliac crest curve */}
      <path
        d="M16 8C20 8 24 11 25 15C26 19 22 23 20 24"
        stroke="#475569"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 12C14 12 16 16 16 22"
        stroke="#475569"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      {/* Ball and socket prosthetic implant */}
      <circle cx="24" cy="24" r="4.5" stroke="#0084d1" strokeWidth="2" fill="#e0f2fe" className="dark:fill-sky-950/40" />
      <circle cx="24" cy="24" r="1.75" fill="#0084d1" />
      {/* Femoral stem and shaft */}
      <path
        d="M24 28.5L24 40C24 42 27 42 27 40L27 28.5"
        stroke="#475569"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M21 27L18 35"
        stroke="#0084d1"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

// 4. Spinal Surgery (Vertebrae column with surgical scalpel)
function SpinalSurgeryIcon({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Vertebrae blocks */}
      <rect x="8" y="7" width="10" height="5" rx="1.5" stroke="#475569" strokeWidth="1.75" />
      <rect x="8" y="15" width="10" height="5" rx="1.5" stroke="#475569" strokeWidth="1.75" />
      <rect x="8" y="23" width="10" height="5" rx="1.5" stroke="#475569" strokeWidth="1.75" />
      <rect x="8" y="31" width="10" height="5" rx="1.5" stroke="#475569" strokeWidth="1.75" />
      {/* Intervertebral discs */}
      <line x1="11" y1="12" x2="15" y2="12" stroke="#0084d1" strokeWidth="2" strokeLinecap="round" />
      <line x1="11" y1="20" x2="15" y2="20" stroke="#0084d1" strokeWidth="2" strokeLinecap="round" />
      <line x1="11" y1="28" x2="15" y2="28" stroke="#0084d1" strokeWidth="2" strokeLinecap="round" />
      {/* Scalpel pointing to spine */}
      <path
        d="M23 37L35 25L38 28L26 40L23 40L23 37Z"
        stroke="#475569"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path d="M23 40L19 40" stroke="#0084d1" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M28 32L32 36" stroke="#0084d1" strokeWidth="1.5" strokeLinecap="round" />
      {/* Incision indicator line */}
      <path d="M19 33L22 36" stroke="#0084d1" strokeWidth="1.75" strokeLinecap="round" strokeDasharray="1.5 2" />
    </svg>
  )
}

// 5. Oncology (Tumor / cancer cell with surface receptors)
function OncologyIcon({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Central cell body */}
      <circle cx="24" cy="24" r="8" stroke="#475569" strokeWidth="1.75" />
      {/* Inner nucleus */}
      <circle cx="24" cy="24" r="3.5" fill="#0084d1" fillOpacity="0.25" stroke="#0084d1" strokeWidth="1.5" />
      {/* Spikes / radiating antennas */}
      <path d="M24 16V10M24 32V38" stroke="#475569" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M16 24H10M32 24H38" stroke="#475569" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M18.3 18.3L14 14M29.7 29.7L34 34" stroke="#475569" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M29.7 18.3L34 14M18.3 29.7L14 34" stroke="#475569" strokeWidth="1.75" strokeLinecap="round" />
      {/* Surface receptor knobs */}
      <circle cx="24" cy="9" r="1.5" fill="#0084d1" />
      <circle cx="24" cy="39" r="1.5" fill="#0084d1" />
      <circle cx="9" cy="24" r="1.5" fill="#0084d1" />
      <circle cx="39" cy="24" r="1.5" fill="#0084d1" />
      <circle cx="13" cy="13" r="1.5" fill="#0084d1" />
      <circle cx="35" cy="35" r="1.5" fill="#0084d1" />
      <circle cx="35" cy="13" r="1.5" fill="#0084d1" />
      <circle cx="13" cy="35" r="1.5" fill="#0084d1" />
    </svg>
  )
}

// 6. Lung Cancer (Lungs anatomy with localized lesion target)
function LungCancerIcon({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Trachea & bronchi */}
      <path d="M24 6V18M24 18L19 23M24 18L29 23" stroke="#475569" strokeWidth="1.75" strokeLinecap="round" />
      {/* Left Lung lobe */}
      <path
        d="M19 21C16 19 12 21 11 25C10 29 10 37 14 41C18 43 21 38 21 32L19 21Z"
        stroke="#475569"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right Lung lobe */}
      <path
        d="M29 21C32 19 36 21 37 25C38 29 38 37 34 41C30 43 27 38 27 32L29 21Z"
        stroke="#475569"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Bronchial branches */}
      <path d="M16 26L14 31M32 26L34 31" stroke="#475569" strokeWidth="1.25" strokeLinecap="round" />
      {/* Highlighted Cancer nodule / Target in right lung */}
      <circle cx="33" cy="33" r="3.5" stroke="#0084d1" strokeWidth="1.75" fill="#e0f2fe" className="dark:fill-sky-950/40" />
      <circle cx="33" cy="33" r="1.5" fill="#0084d1" />
    </svg>
  )
}

// 7. Breast Cancer (Breast anatomical silhouette with nodule target)
function BreastCancerIcon({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Chest wall and breast contour */}
      <path
        d="M18 6V14C18 16 12 18 10 26C8 34 16 42 26 42C33 42 36 38 36 32C36 26 30 22 28 20"
        stroke="#475569"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Nipple / areola profile */}
      <path d="M8 26C6.5 26 6.5 28 8 28" stroke="#475569" strokeWidth="1.75" strokeLinecap="round" />
      {/* Internal tumor / lesion marker */}
      <circle cx="23" cy="31" r="4.5" stroke="#0084d1" strokeWidth="1.75" fill="#e0f2fe" className="dark:fill-sky-950/40" />
      <circle cx="23" cy="31" r="1.75" fill="#0084d1" />
      {/* Lymphatic duct lines */}
      <path d="M23 20C26 23 28 27 27 30" stroke="#0084d1" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 2" />
    </svg>
  )
}

// 8. Prostate Cancer (Prostate gland and bladder/urethra anatomy)
function ProstateCancerIcon({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Bladder base */}
      <path
        d="M14 12C18 8 30 8 34 12C36 15 36 19 32 21C28 22 20 22 16 21C12 19 12 15 14 12Z"
        stroke="#475569"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Prostate lobes surrounding urethra */}
      <path
        d="M16 24C12 25 12 33 17 35C21 36 22 34 22 30"
        stroke="#475569"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32 24C36 25 36 33 31 35C27 36 26 34 26 30"
        stroke="#475569"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Urethra lumen channel */}
      <path d="M24 16V40" stroke="#0084d1" strokeWidth="2" strokeLinecap="round" />
      {/* Prostate focal lesion */}
      <circle cx="16.5" cy="30" r="2.5" stroke="#0084d1" strokeWidth="1.5" fill="#0084d1" />
      <circle cx="31.5" cy="30" r="2.5" stroke="#0084d1" strokeWidth="1.5" fill="#0084d1" />
    </svg>
  )
}

// 9. Cardiology (Heart with ECG cardiac rhythm wave)
function CardiologyIcon({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Heart silhouette */}
      <path
        d="M24 39C24 39 38 29 38 18C38 11.5 32.5 7 26.5 8.5C24.8 9 24 10.5 24 10.5C24 10.5 23.2 9 21.5 8.5C15.5 7 10 11.5 10 18C10 29 24 39 24 39Z"
        stroke="#475569"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* ECG Pulse line across heart in signature blue */}
      <path
        d="M7 23H17L19.5 16L23 30L26.5 18L28.5 25L30.5 23H41"
        stroke="#0084d1"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

// 10. Angioplasty (Vessel walls + expandable stent / balloon catheter)
function AngioplastyIcon({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Left vessel wall with narrowing & widening */}
      <path
        d="M14 6C14 16 18 20 18 24C18 28 14 32 14 42"
        stroke="#475569"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      {/* Right vessel wall */}
      <path
        d="M34 6C34 16 30 20 30 24C30 28 34 32 34 42"
        stroke="#475569"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      {/* Angioplasty Stent mesh cylinder in center */}
      <rect
        x="20"
        y="16"
        width="8"
        height="16"
        rx="2"
        stroke="#0084d1"
        strokeWidth="1.75"
        fill="#e0f2fe"
        className="dark:fill-sky-950/40"
      />
      {/* Stent cross lattice lines */}
      <line x1="20" y1="18" x2="28" y2="22" stroke="#0084d1" strokeWidth="1.25" strokeLinecap="round" />
      <line x1="20" y1="22" x2="28" y2="26" stroke="#0084d1" strokeWidth="1.25" strokeLinecap="round" />
      <line x1="20" y1="26" x2="28" y2="30" stroke="#0084d1" strokeWidth="1.25" strokeLinecap="round" />
      <line x1="28" y1="18" x2="20" y2="22" stroke="#0084d1" strokeWidth="1.25" strokeLinecap="round" />
      <line x1="28" y1="22" x2="20" y2="26" stroke="#0084d1" strokeWidth="1.25" strokeLinecap="round" />
      <line x1="28" y1="26" x2="20" y2="30" stroke="#0084d1" strokeWidth="1.25" strokeLinecap="round" />
      {/* Guide catheter wire */}
      <line x1="24" y1="7" x2="24" y2="41" stroke="#0084d1" strokeWidth="1.5" strokeLinecap="round" />
      {/* Cross mark on top indicating blocked vs cleared */}
      <path d="M12 9L16 13M16 9L12 13" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

// 11. CABG (Coronary Artery Bypass Graft on Heart)
function CABGIcon({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Aorta arch on top */}
      <path
        d="M20 12V6C20 4.5 28 4.5 28 6V12"
        stroke="#475569"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      {/* Heart base chambers */}
      <path
        d="M24 39C24 39 37 30 37 19C37 14 33 11 28 11.5L24 13L20 11.5C15 11 11 14 11 19C11 30 24 39 24 39Z"
        stroke="#475569"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Bypass Graft 1: from aorta to left anterior artery */}
      <path
        d="M26 8C33 10 33 22 28 31"
        stroke="#0084d1"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Bypass Graft 2: secondary branching anastomoses */}
      <path
        d="M22 8C16 12 15 24 20 33"
        stroke="#0084d1"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Anastomosis suture points */}
      <circle cx="28" cy="31" r="1.5" fill="#0084d1" />
      <circle cx="20" cy="33" r="1.5" fill="#0084d1" />
    </svg>
  )
}

// 12. VSD Closure (Ventricular Septum Defect occluder patch repair)
function VSDClosureIcon({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Heart septal wall left column */}
      <path
        d="M17 14V38"
        stroke="#475569"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Heart septal wall right column */}
      <path
        d="M31 14V38"
        stroke="#475569"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* VSD Defect hole with double-umbrella occluder device in center */}
      <path
        d="M19 22H29C30.5 22 30.5 26 29 26H19C17.5 26 17.5 22 19 22Z"
        stroke="#0084d1"
        strokeWidth="1.75"
        fill="#e0f2fe"
        className="dark:fill-sky-950/40"
      />
      <line x1="24" y1="20" x2="24" y2="28" stroke="#0084d1" strokeWidth="2" strokeLinecap="round" />
      {/* Checkmark indicator for successful closure */}
      <path d="M13 10L16 13L21 7" stroke="#0084d1" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      {/* Cross mark for untreated flow */}
      <path d="M29 8L33 12M33 8L29 12" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" />
      {/* Repaired flow arrows */}
      <path d="M24 31V37M21 34L24 37L27 34" stroke="#0084d1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// 13. Neurology (Head profile with cerebral cortex brain folds)
function NeurologyIcon({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Human head profile */}
      <path
        d="M16 40V34C16 34 11 31 10 24C9 14 16 6 27 6C36 6 40 13 40 22C40 27 37 32 37 32L35 40"
        stroke="#475569"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Face profile outline */}
      <path
        d="M10 24H14L15 28H12L13 32"
        stroke="#475569"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Brain cerebrum gyri and sulci in medical blue */}
      <path
        d="M22 13C24 11 28 11 30 13C32 15 32 18 30 20C28 22 24 22 23 20"
        stroke="#0084d1"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20 18C18 20 18 24 20 26C22 28 26 28 28 26"
        stroke="#0084d1"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M25 24C28 24 33 24 34 20C35 17 33 15 31 15"
        stroke="#0084d1"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

// 14. Brain Tumor (Brain hemispheres with highlighted tumor lesion)
function BrainTumorIcon({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Left hemisphere lobes */}
      <path
        d="M24 10C21 7 15 7 12 11C9 15 9 20 11 24C9 28 10 34 14 37C17 39 21 38 24 36"
        stroke="#475569"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right hemisphere lobes */}
      <path
        d="M24 10C27 7 33 7 36 11C39 15 39 20 37 24C39 28 38 34 34 37C31 39 27 38 24 36"
        stroke="#475569"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Central fissure line */}
      <path d="M24 10V36" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" />
      {/* Internal convolutions */}
      <path d="M15 16C17 18 17 22 15 24M16 28C19 28 20 31 19 33" stroke="#475569" strokeWidth="1.25" strokeLinecap="round" />
      {/* Highlighted Tumor / Lesion focus in right hemisphere */}
      <circle cx="32" cy="22" r="4.5" stroke="#0084d1" strokeWidth="1.75" fill="#e0f2fe" className="dark:fill-sky-950/40" />
      <circle cx="32" cy="22" r="2" fill="#0084d1" />
      <path d="M32 15V17M32 27V29M25 22H27M37 22H39" stroke="#0084d1" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  )
}

// 15. Cerebral Aneurysm (Head profile with intracranial arterial aneurysm bubble)
function CerebralAneurysmIcon({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Head silhouette */}
      <path
        d="M16 40V34C16 34 11 31 10 24C9 14 16 6 27 6C36 6 40 13 40 22C40 27 37 32 37 32L35 40"
        stroke="#475569"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Intracranial artery */}
      <path
        d="M24 32V24C24 21 27 20 29 17"
        stroke="#475569"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      {/* Aneurysm sac dilatation */}
      <circle cx="27" cy="19" r="4" stroke="#0084d1" strokeWidth="2" fill="#e0f2fe" className="dark:fill-sky-950/40" />
      <circle cx="27" cy="19" r="1.5" fill="#0084d1" />
      {/* Vascular pulsation lines */}
      <path d="M21 16L19 14M21 22L19 24" stroke="#0084d1" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

// 16. Gamma Knife (Stereotactic radiosurgery scanner / couch apparatus)
function GammaKnifeIcon({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Radiosurgery Gantry Dome */}
      <path
        d="M10 28V18C10 12 16 8 24 8C32 8 38 12 38 18V28"
        stroke="#475569"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      {/* Stereotactic collimator helmet */}
      <path
        d="M17 22C17 18 20 15 24 15C28 15 31 18 31 22V26H17V22Z"
        stroke="#0084d1"
        strokeWidth="1.75"
        fill="#e0f2fe"
        className="dark:fill-sky-950/40"
      />
      {/* Gamma radiation beam focus lines */}
      <line x1="20" y1="12" x2="23" y2="19" stroke="#0084d1" strokeWidth="1.25" strokeLinecap="round" />
      <line x1="28" y1="12" x2="25" y2="19" stroke="#0084d1" strokeWidth="1.25" strokeLinecap="round" />
      {/* Patient couch table */}
      <rect x="6" y="28" width="36" height="5" rx="1.5" stroke="#475569" strokeWidth="1.75" />
      {/* Couch pedestal supports */}
      <path d="M12 33V40H36V33" stroke="#475569" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="24" y1="33" x2="24" y2="40" stroke="#0084d1" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

// 4 Columns × 4 Items Structured Exactly As Requested
const columns = [
  // Column 1: Orthopedics
  [
    {
      title: 'Orthopedics',
      speciality: 'Orthopedics',
      icon: OrthopedicsIcon,
    },
    {
      title: 'Knee Replacement',
      speciality: 'Orthopedics',
      icon: KneeReplacementIcon,
    },
    {
      title: 'Hip Replacement',
      speciality: 'Orthopedics',
      icon: HipReplacementIcon,
    },
    {
      title: 'Spinal Surgery',
      speciality: 'Orthopedics',
      icon: SpinalSurgeryIcon,
    },
  ],

  // Column 2: Oncology
  [
    {
      title: 'Oncology',
      speciality: 'Oncology',
      icon: OncologyIcon,
    },
    {
      title: 'Lung Cancer',
      speciality: 'Oncology',
      icon: LungCancerIcon,
    },
    {
      title: 'Breast Cancer',
      speciality: 'Oncology',
      icon: BreastCancerIcon,
    },
    {
      title: 'Prostate Cancer',
      speciality: 'Oncology',
      icon: ProstateCancerIcon,
    },
  ],

  // Column 3: Cardiology
  [
    {
      title: 'Cardiology',
      speciality: 'Cardiology',
      icon: CardiologyIcon,
    },
    {
      title: 'Angioplasty',
      speciality: 'Cardiology',
      icon: AngioplastyIcon,
    },
    {
      title: 'CABG',
      speciality: 'Cardiology',
      icon: CABGIcon,
    },
    {
      title: 'VSD Closure',
      speciality: 'Cardiology',
      icon: VSDClosureIcon,
    },
  ],

  // Column 4: Neurology
  [
    {
      title: 'Neurology',
      speciality: 'Neurology',
      icon: NeurologyIcon,
    },
    {
      title: 'Brain Tumor',
      speciality: 'Neurology',
      icon: BrainTumorIcon,
    },
    {
      title: 'Cerebral Aneurysm',
      speciality: 'Neurology',
      icon: CerebralAneurysmIcon,
    },
    {
      title: 'Gamma Knife',
      speciality: 'Neurology',
      icon: GammaKnifeIcon,
    },
  ],
]

export function PopularProcedures() {
  return (
    <section id="procedures" className="py-16 md:py-20 lg:py-24 bg-white dark:bg-[#0c0c0c] border-b border-border transition-colors">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Main Title — Distinctive Medical Cyan/Sky Blue Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-[34px] font-bold text-[#0084d1] dark:text-[#38bdf8] tracking-tight">
            Popular Procedures
          </h2>
        </div>

        {/* 4-Column Grid × 4 Rows of Medical Procedures */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 lg:gap-y-12">
          {columns.map((column, colIdx) => (
            <div key={colIdx} className="flex flex-col space-y-9">
              {column.map((item) => {
                const IconComponent = item.icon
                const doctorsHref = `/doctors?speciality=${encodeURIComponent(item.speciality)}`
                const hospitalsHref = `/hospitals?speciality=${encodeURIComponent(item.speciality)}`
                const treatmentHref = `/treatments?search=${encodeURIComponent(item.title)}`

                return (
                  <div
                    key={item.title}
                    className="group flex items-start gap-4 p-1 rounded-[6px] transition-all duration-200"
                  >
                    {/* Medical Line-Art Dual-Tone SVG Icon */}
                    <div className="shrink-0 transition-transform duration-300 ease-out group-hover:scale-110">
                      <IconComponent className="w-11 h-11 text-slate-700 dark:text-slate-200" />
                    </div>

                    {/* Content: Title and Doctor/Hospital Links */}
                    <div className="flex flex-col items-start leading-snug pt-0.5">
                      <Link
                        href={treatmentHref}
                        className="text-[17px] font-bold text-[#1f2937] dark:text-[#f1f5f9] group-hover:text-[#0084d1] dark:group-hover:text-sky-400 transition-colors"
                      >
                        {item.title}
                      </Link>

                      <div className="flex flex-col items-start gap-0.5 mt-1">
                        <Link
                          href={doctorsHref}
                          className="text-[13px] text-[#0084d1] dark:text-sky-400 hover:text-[#005f96] dark:hover:text-sky-300 hover:underline transition-colors"
                        >
                          Top Doctors
                        </Link>
                        <Link
                          href={hospitalsHref}
                          className="text-[13px] text-[#0084d1] dark:text-sky-400 hover:text-[#005f96] dark:hover:text-sky-300 hover:underline transition-colors"
                        >
                          Top Hospitals
                        </Link>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          ))}
        </div>

        {/* Red Centered CTA Button: View All Procedures */}
        <div className="mt-14 md:mt-16 flex justify-center">
          <Link
            href="/treatments"
            className="inline-flex items-center justify-center bg-[#d32f2f] hover:bg-[#b71c1c] text-white text-sm font-semibold px-8 py-3 rounded-[3px] shadow-sm hover:shadow-md transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
          >
            View All Procedures
          </Link>
        </div>
      </div>
    </section>
  )
}
