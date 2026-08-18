import {
  Heart,
  Brain,
  Bone,
  Dna,
  Activity,
  Circle,
  Building2,
  Stethoscope,
  FileText,
  Calculator,
  Compass,
  Sparkles,
  ShieldCheck,
  Star,
  Users,
  Award,
} from 'lucide-react'

export interface MegaCategory {
  id: string
  title: string
  icon: typeof Heart
  color: string
  bgLight: string
  bgDark: string
  badge?: string
  startingPrice: string
  startingPriceUsd: string
  description: string
  links: { name: string; tag?: string }[]
}

export interface HospitalHighlight {
  id: string
  name: string
  city: string
  state: string
  accreditation: string
  beds: string
  speciality: string
  rating: string
  reviewCount: number
  badge?: string
}

export const treatmentCategories: MegaCategory[] = [
  {
    id: 'cardiology',
    title: 'Cardiology & Heart',
    icon: Heart,
    color: 'text-rose-600 dark:text-rose-400',
    bgLight: 'bg-rose-50 border-rose-200/70',
    bgDark: 'dark:bg-rose-950/40 dark:border-rose-900/40',
    badge: 'High Success Rate',
    startingPrice: '₹2,40,000',
    startingPriceUsd: '$3,100',
    description: 'Robotic bypass, valve repairs & catheter interventions by globally trained surgeons.',
    links: [
      { name: 'CABG Bypass Surgery', tag: 'Most Common' },
      { name: 'Coronary Angioplasty' },
      { name: 'Heart Valve Replacement (TAVR)' },
      { name: 'Pacemaker Implantation' },
      { name: 'Pediatric Cardiac Surgery', tag: 'Specialist' },
      { name: 'Heart Transplant Evaluation' },
    ],
  },
  {
    id: 'orthopedics',
    title: 'Orthopedics & Spine',
    icon: Bone,
    color: 'text-amber-600 dark:text-amber-400',
    bgLight: 'bg-amber-50 border-amber-200/70',
    bgDark: 'dark:bg-amber-950/40 dark:border-amber-900/40',
    badge: 'Fast Track Recovery',
    startingPrice: '₹1,80,000',
    startingPriceUsd: '$2,350',
    description: 'Robotic joint replacement, spinal decompression, and sports reconstruction.',
    links: [
      { name: 'Total Knee Replacement (Robotic)', tag: 'Popular' },
      { name: 'Total Hip Replacement' },
      { name: 'Spine Fusion & Disc Surgery' },
      { name: 'Minimally Invasive Spine' },
      { name: 'ACL & Arthroscopic Repair' },
      { name: 'Shoulder Joint Replacement' },
    ],
  },
  {
    id: 'oncology',
    title: 'Oncology & Cancer',
    icon: Activity,
    color: 'text-purple-600 dark:text-purple-400',
    bgLight: 'bg-purple-50 border-purple-200/70',
    bgDark: 'dark:bg-purple-950/40 dark:border-purple-900/40',
    badge: 'Precision Oncology',
    startingPrice: '₹1,50,000',
    startingPriceUsd: '$1,950',
    description: 'Proton beam therapy, CyberKnife, immunotherapy, and multidisciplinary tumor boards.',
    links: [
      { name: 'Proton Beam Radiotherapy', tag: 'Cutting-Edge' },
      { name: 'CyberKnife Robotic Radiosurgery' },
      { name: 'Breast & Gynecologic Cancer' },
      { name: 'Gastrointestinal Cancer Surgery' },
      { name: 'Bone Marrow Transplant (BMT)', tag: 'High Cure' },
      { name: 'Immunotherapy & Targeted Drugs' },
    ],
  },
  {
    id: 'transplants',
    title: 'Organ Transplants',
    icon: Dna,
    color: 'text-emerald-600 dark:text-emerald-400',
    bgLight: 'bg-emerald-50 border-emerald-200/70',
    bgDark: 'dark:bg-emerald-950/40 dark:border-emerald-900/40',
    badge: 'World-Leading Volume',
    startingPrice: '₹8,50,000',
    startingPriceUsd: '$11,000',
    description: 'Comprehensive living-donor liver, kidney, and bone marrow transplant units.',
    links: [
      { name: 'Living Donor Liver Transplant', tag: 'Gold Standard' },
      { name: 'Kidney (Renal) Transplant' },
      { name: 'Autologous & Allogeneic BMT' },
      { name: 'Heart & Lung Transplant' },
      { name: 'Pediatric Liver Transplant' },
      { name: 'ABO-Incompatible Kidney Care' },
    ],
  },
  {
    id: 'neurology',
    title: 'Neurology & Neurosurgery',
    icon: Brain,
    color: 'text-sky-600 dark:text-sky-400',
    bgLight: 'bg-sky-50 border-sky-200/70',
    bgDark: 'dark:bg-sky-950/40 dark:border-sky-900/40',
    badge: 'Micro-Neurosurgery',
    startingPrice: '₹2,90,000',
    startingPriceUsd: '$3,800',
    description: 'Brain tumor craniotomy, DBS for Parkinson’s, aneurysm coiling, and neuro-rehab.',
    links: [
      { name: 'Brain Tumor Craniotomy & Navigation' },
      { name: 'Deep Brain Stimulation (DBS)', tag: 'Parkinsons' },
      { name: 'Gamma Knife Non-Invasive Surgery' },
      { name: 'Cerebral Aneurysm Embolization' },
      { name: 'Pediatric Neurosurgery' },
      { name: 'Epilepsy Surgery Programs' },
    ],
  },
  {
    id: 'bariatric',
    title: 'Bariatric & GI Care',
    icon: Circle,
    color: 'text-orange-600 dark:text-orange-400',
    bgLight: 'bg-orange-50 border-orange-200/70',
    bgDark: 'dark:bg-orange-950/40 dark:border-orange-900/40',
    badge: 'Metabolic Health',
    startingPrice: '₹2,10,000',
    startingPriceUsd: '$2,750',
    description: 'Minimally invasive gastric sleeve, bypass, and advanced hepatobiliary operations.',
    links: [
      { name: 'Laparoscopic Sleeve Gastrectomy' },
      { name: 'Roux-en-Y Gastric Bypass', tag: 'Long-term' },
      { name: 'Robotic Bariatric Surgery' },
      { name: 'Hepatobiliary & Pancreatic Surgery' },
      { name: 'Advanced Therapeutic Endoscopy' },
      { name: 'Hernia & Colorectal Surgery' },
    ],
  },
]

export const hospitalHighlights: HospitalHighlight[] = [
  {
    id: 'medanta',
    name: 'Medanta — The Medicity',
    city: 'Gurugram',
    state: 'Delhi NCR',
    accreditation: 'JCI & NABH Certified',
    beds: '1,250+ Beds',
    speciality: 'Cardiology, Liver Transplant, Oncology',
    rating: '4.9',
    reviewCount: 2450,
    badge: 'Flagship Multi-Speciality',
  },
  {
    id: 'apollo-delhi',
    name: 'Indraprastha Apollo Hospital',
    city: 'New Delhi',
    state: 'Delhi NCR',
    accreditation: 'JCI & NABH Certified',
    beds: '1,000+ Beds',
    speciality: 'Multi-Organ Transplant, Oncology, Robotic Surgery',
    rating: '4.8',
    reviewCount: 3100,
    badge: 'Pioneer Transplant Center',
  },
  {
    id: 'fortis-fmri',
    name: 'Fortis Memorial Research Institute (FMRI)',
    city: 'Gurugram',
    state: 'Delhi NCR',
    accreditation: 'JCI & NABH Certified',
    beds: '1,000+ Beds',
    speciality: 'Neurosurgery, Bone Marrow, Robotic Surgery',
    rating: '4.9',
    reviewCount: 1890,
    badge: 'Next-Gen Robotic Hub',
  },
  {
    id: 'max-saket',
    name: 'Max Super Speciality Hospital',
    city: 'Saket',
    state: 'New Delhi',
    accreditation: 'NABH & NABL Certified',
    beds: '550+ Beds',
    speciality: 'Cardiology, Orthopedics, Cancer Care',
    rating: '4.8',
    reviewCount: 2150,
    badge: 'Top Clinical Outcomes',
  },
  {
    id: 'manipal-bengaluru',
    name: 'Manipal Hospital',
    city: 'Bengaluru',
    state: 'Karnataka',
    accreditation: 'JCI & NABH Certified',
    beds: '600+ Beds',
    speciality: 'Organ Transplants, Spine, IVF Center',
    rating: '4.8',
    reviewCount: 1720,
    badge: 'South India Hub',
  },
  {
    id: 'apollo-chennai',
    name: 'Apollo Hospitals Greams Road',
    city: 'Chennai',
    state: 'Tamil Nadu',
    accreditation: 'JCI & NABH Certified',
    beds: '600+ Beds',
    speciality: 'Proton Therapy, Heart, Kidney Care',
    rating: '4.9',
    reviewCount: 2840,
    badge: 'Asia Proton Leader',
  },
]

export const primaryNavItems = [
  { label: 'Treatments & Surgeries', href: '#procedures', type: 'mega-treatments' },
  { label: 'Accredited Hospitals', href: '#hospitals', type: 'mega-hospitals' },
  { label: 'Cost Calculator', href: '#cost-calculator', type: 'link', icon: Calculator },
  { label: 'Care Protocol', href: '#how-it-works', type: 'link', icon: Compass },
  { label: 'Patient Stories', href: '#testimonials', type: 'link', icon: Heart },
  { label: 'FAQ', href: '#faq', type: 'link', icon: FileText },
]
