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
  rating: string
  reviewCount: number
  badge?: string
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
