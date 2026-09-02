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
  accentColor: string
  accentBg: string
  accentBorder: string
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
  specialityTags?: string[]
  rating: string
  reviewCount: number
  badge?: string
  colorTheme?: {
    gradient: string
    border: string
    badgeBg: string
    iconBg: string
    iconColor: string
    tagBg: string
  }
}

export const treatmentCategories: MegaCategory[] = [
  {
    id: 'cardiology',
    title: 'Cardiology & Heart',
    icon: Heart,
    accentColor: '#7a3dff',
    accentBg: 'bg-[#7a3dff]/10 text-[#7a3dff]',
    accentBorder: 'hover:border-[#7a3dff]/40',
    startingPrice: '₹2,40,000',
    startingPriceUsd: '$3,100',
    description: 'Robotic bypass, valve repairs & catheter interventions.',
    links: [
      { name: 'CABG Bypass Surgery', tag: 'Top' },
      { name: 'Coronary Angioplasty' },
      { name: 'Heart Valve Replacement (TAVR)' },
      { name: 'Pediatric Cardiac Surgery' },
    ],
  },
  {
    id: 'orthopedics',
    title: 'Orthopedics & Spine',
    icon: Bone,
    accentColor: '#3b89ff',
    accentBg: 'bg-[#3b89ff]/10 text-[#3b89ff]',
    accentBorder: 'hover:border-[#3b89ff]/40',
    startingPrice: '₹1,80,000',
    startingPriceUsd: '$2,350',
    description: 'Robotic joint replacement and spinal reconstruction.',
    links: [
      { name: 'Total Knee Replacement (Robotic)', tag: 'Popular' },
      { name: 'Total Hip Replacement' },
      { name: 'Spine Fusion & Disc Surgery' },
      { name: 'ACL & Arthroscopic Repair' },
    ],
  },
  {
    id: 'oncology',
    title: 'Oncology & Cancer',
    icon: Activity,
    accentColor: '#ed52cb',
    accentBg: 'bg-[#ed52cb]/10 text-[#ed52cb]',
    accentBorder: 'hover:border-[#ed52cb]/40',
    startingPrice: '₹1,50,000',
    startingPriceUsd: '$1,950',
    description: 'Proton beam therapy, CyberKnife & tumor boards.',
    links: [
      { name: 'Proton Beam Radiotherapy', tag: 'Advanced' },
      { name: 'CyberKnife Robotic Radiosurgery' },
      { name: 'Breast & Gynecologic Surgery' },
      { name: 'Bone Marrow Transplant (BMT)' },
    ],
  },
  {
    id: 'transplants',
    title: 'Organ Transplants',
    icon: Dna,
    accentColor: '#00d722',
    accentBg: 'bg-[#00d722]/15 text-[#00a81b] dark:text-[#00d722]',
    accentBorder: 'hover:border-[#00d722]/40',
    startingPrice: '₹8,50,000',
    startingPriceUsd: '$11,000',
    description: 'Living-donor liver, kidney, and lung transplant programs.',
    links: [
      { name: 'Living Donor Liver Transplant', tag: 'Flagship' },
      { name: 'Kidney (Renal) Transplant' },
      { name: 'Autologous & Allogeneic BMT' },
      { name: 'Heart & Lung Transplant' },
    ],
  },
  {
    id: 'neurology',
    title: 'Neurology & Neurosurgery',
    icon: Brain,
    accentColor: '#ff6b00',
    accentBg: 'bg-[#ff6b00]/10 text-[#ff6b00]',
    accentBorder: 'hover:border-[#ff6b00]/40',
    startingPrice: '₹2,90,000',
    startingPriceUsd: '$3,800',
    description: 'Brain tumor navigation, DBS for Parkinson’s & rehab.',
    links: [
      { name: 'Brain Tumor Craniotomy & Navigation' },
      { name: 'Deep Brain Stimulation (DBS)' },
      { name: 'Gamma Knife Radiosurgery' },
      { name: 'Cerebral Aneurysm Embolization' },
    ],
  },
  {
    id: 'bariatric',
    title: 'Bariatric & GI Care',
    icon: Circle,
    accentColor: '#7a3dff',
    accentBg: 'bg-[#7a3dff]/10 text-[#7a3dff]',
    accentBorder: 'hover:border-[#7a3dff]/40',
    startingPrice: '₹2,10,000',
    startingPriceUsd: '$2,750',
    description: 'Minimally invasive gastric sleeve, bypass, and endoscopy.',
    links: [
      { name: 'Laparoscopic Sleeve Gastrectomy' },
      { name: 'Roux-en-Y Gastric Bypass' },
      { name: 'Robotic Bariatric Surgery' },
      { name: 'Advanced Therapeutic Endoscopy' },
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
    specialityTags: ['Cardiology', 'Liver Transplant', 'Robotics'],
    rating: '4.9',
    reviewCount: 2450,
    badge: 'Flagship Multi-Speciality',
    colorTheme: {
      gradient: 'from-amber-500/10 via-orange-500/5 to-transparent',
      border: 'hover:border-amber-500/40 dark:hover:border-amber-400/40',
      badgeBg: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25',
      iconBg: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
      iconColor: 'text-amber-600 dark:text-amber-400',
      tagBg: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20',
    },
  },
  {
    id: 'apollo-delhi',
    name: 'Indraprastha Apollo Hospital',
    city: 'New Delhi',
    state: 'Delhi NCR',
    accreditation: 'JCI & NABH Certified',
    beds: '1,000+ Beds',
    speciality: 'Multi-Organ Transplant, Oncology, Robotic Surgery',
    specialityTags: ['Organ Transplant', 'Oncology', 'Robotics'],
    rating: '4.8',
    reviewCount: 3100,
    badge: 'Pioneer Transplant Center',
    colorTheme: {
      gradient: 'from-sky-500/10 via-blue-500/5 to-transparent',
      border: 'hover:border-sky-500/40 dark:hover:border-sky-400/40',
      badgeBg: 'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/25',
      iconBg: 'bg-sky-500/15 text-sky-600 dark:text-sky-400',
      iconColor: 'text-sky-600 dark:text-sky-400',
      tagBg: 'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/20',
    },
  },
  {
    id: 'fortis-fmri',
    name: 'Fortis Memorial Research Institute (FMRI)',
    city: 'Gurugram',
    state: 'Delhi NCR',
    accreditation: 'JCI & NABH Certified',
    beds: '1,000+ Beds',
    speciality: 'Neurosurgery, Bone Marrow, Robotic Surgery',
    specialityTags: ['Neurosurgery', 'BMT', 'CyberKnife'],
    rating: '4.9',
    reviewCount: 1890,
    badge: 'Next-Gen Robotic Hub',
    colorTheme: {
      gradient: 'from-emerald-500/10 via-teal-500/5 to-transparent',
      border: 'hover:border-emerald-500/40 dark:hover:border-emerald-400/40',
      badgeBg: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
      iconBg: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
      iconColor: 'text-emerald-600 dark:text-emerald-400',
      tagBg: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20',
    },
  },
  {
    id: 'max-saket',
    name: 'Max Super Speciality Hospital',
    city: 'Saket',
    state: 'New Delhi',
    accreditation: 'NABH & NABL Certified',
    beds: '550+ Beds',
    speciality: 'Cardiology, Orthopedics, Cancer Care',
    specialityTags: ['Cardiology', 'Orthopedics', 'Oncology'],
    rating: '4.8',
    reviewCount: 2150,
    badge: 'Top Clinical Outcomes',
    colorTheme: {
      gradient: 'from-violet-500/10 via-purple-500/5 to-transparent',
      border: 'hover:border-violet-500/40 dark:hover:border-violet-400/40',
      badgeBg: 'bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/25',
      iconBg: 'bg-violet-500/15 text-violet-600 dark:text-violet-400',
      iconColor: 'text-violet-600 dark:text-violet-400',
      tagBg: 'bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/20',
    },
  },
  {
    id: 'manipal-bengaluru',
    name: 'Manipal Hospital',
    city: 'Bengaluru',
    state: 'Karnataka',
    accreditation: 'JCI & NABH Certified',
    beds: '600+ Beds',
    speciality: 'Organ Transplants, Spine, IVF Center',
    specialityTags: ['Organ Transplant', 'Spine Care', 'IVF'],
    rating: '4.8',
    reviewCount: 1720,
    badge: 'South India Hub',
    colorTheme: {
      gradient: 'from-cyan-500/10 via-teal-500/5 to-transparent',
      border: 'hover:border-cyan-500/40 dark:hover:border-cyan-400/40',
      badgeBg: 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-500/25',
      iconBg: 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400',
      iconColor: 'text-cyan-600 dark:text-cyan-400',
      tagBg: 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-500/20',
    },
  },
  {
    id: 'apollo-chennai',
    name: 'Apollo Hospitals Greams Road',
    city: 'Chennai',
    state: 'Tamil Nadu',
    accreditation: 'JCI & NABH Certified',
    beds: '600+ Beds',
    speciality: 'Proton Therapy, Heart, Kidney Care',
    specialityTags: ['Proton Therapy', 'Cardiac', 'Nephrology'],
    rating: '4.9',
    reviewCount: 2840,
    badge: 'Asia Proton Leader',
    colorTheme: {
      gradient: 'from-rose-500/10 via-pink-500/5 to-transparent',
      border: 'hover:border-rose-500/40 dark:hover:border-rose-400/40',
      badgeBg: 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/25',
      iconBg: 'bg-rose-500/15 text-rose-600 dark:text-rose-400',
      iconColor: 'text-rose-600 dark:text-rose-400',
      tagBg: 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/20',
    },
  },
  {
    id: 'kokilaben-mumbai',
    name: 'Kokilaben Dhirubhai Ambani Hospital',
    city: 'Mumbai',
    state: 'Maharashtra',
    accreditation: 'JCI & NABH Certified',
    beds: '750+ Beds',
    speciality: 'Robotic Surgery, Oncology, Pediatric Cardiac',
    specialityTags: ['Robotic Surgery', 'Pediatric Cardiac', 'Oncology'],
    rating: '4.9',
    reviewCount: 2260,
    badge: 'Western India Flagship',
    colorTheme: {
      gradient: 'from-blue-500/10 via-indigo-500/5 to-transparent',
      border: 'hover:border-blue-500/40 dark:hover:border-blue-400/40',
      badgeBg: 'bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/25',
      iconBg: 'bg-blue-500/15 text-blue-600 dark:text-blue-400',
      iconColor: 'text-blue-600 dark:text-blue-400',
      tagBg: 'bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/20',
    },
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
