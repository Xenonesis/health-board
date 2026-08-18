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
} from 'lucide-react'

export interface MegaCategory {
  title: string
  icon: typeof Heart
  startingPrice: string
  links: string[]
}

export interface HospitalHighlight {
  name: string
  city: string
  accreditation: string
  beds: string
  speciality: string
}

export const treatmentCategories: MegaCategory[] = [
  {
    title: 'Cardiology & Heart',
    icon: Heart,
    startingPrice: 'From ₹2,40,000 ($3,100)',
    links: ['CABG Bypass Surgery', 'Coronary Angioplasty', 'Heart Valve Replacement', 'TAVR Procedure', 'Pacemaker Implantation', 'Pediatric Cardiac Care'],
  },
  {
    title: 'Orthopedics & Joint',
    icon: Bone,
    startingPrice: 'From ₹1,80,000 ($2,350)',
    links: ['Total Knee Replacement', 'Hip Replacement Surgery', 'Spine Fusion Surgery', 'Robotic Joint Surgery', 'ACL Reconstruction', 'Disc Replacement'],
  },
  {
    title: 'Oncology & Cancer',
    icon: Activity,
    startingPrice: 'From ₹1,50,000 ($1,950)',
    links: ['Proton Beam Therapy', 'CyberKnife Radiosurgery', 'Breast Cancer Surgery', 'Lung Cancer Oncology', 'Bone Marrow Transplant', 'Targeted Immunotherapy'],
  },
  {
    title: 'Organ Transplants',
    icon: Dna,
    startingPrice: 'From ₹8,50,000 ($11,000)',
    links: ['Living Donor Liver Transplant', 'Kidney Transplant Surgery', 'Bone Marrow Transplant (BMT)', 'Heart Transplant', 'Lung Transplant Evaluation'],
  },
  {
    title: 'Neurology & Spine',
    icon: Brain,
    startingPrice: 'From ₹2,90,000 ($3,800)',
    links: ['Brain Tumor Surgery', 'Deep Brain Stimulation (DBS)', 'Gamma Knife Radiosurgery', 'Minimally Invasive Spine', 'Cervical Disc Surgery'],
  },
  {
    title: 'Bariatric & GI Surgery',
    icon: Circle,
    startingPrice: 'From ₹2,10,000 ($2,750)',
    links: ['Gastric Bypass Surgery', 'Sleeve Gastrectomy', 'Robotic Bariatric Surgery', 'Gastrointestinal Oncology', 'Endoscopic Procedures'],
  },
]

export const hospitalHighlights: HospitalHighlight[] = [
  {
    name: 'Medanta — The Medicity',
    city: 'Gurugram, Delhi NCR',
    accreditation: 'JCI & NABH Accredited',
    beds: '1,250+ Beds',
    speciality: 'Cardiology, Liver Transplant, Oncology',
  },
  {
    name: 'Indraprastha Apollo Hospital',
    city: 'New Delhi',
    accreditation: 'JCI & NABH Accredited',
    beds: '1,000+ Beds',
    speciality: 'Multi-Organ Transplant, Oncology, Robotic Surgery',
  },
  {
    name: 'Fortis Memorial Research Institute',
    city: 'Gurugram, Delhi NCR',
    accreditation: 'JCI & NABH Accredited',
    beds: '1,000+ Beds',
    speciality: 'Neurosurgery, Bone Marrow, Robotic Surgery',
  },
  {
    name: 'Max Super Speciality Hospital',
    city: 'Saket, New Delhi',
    accreditation: 'NABH & NABL Certified',
    beds: '550+ Beds',
    speciality: 'Cardiology, Orthopedics, Cancer Care',
  },
  {
    name: 'Manipal Hospital',
    city: 'Bengaluru & Delhi',
    accreditation: 'JCI & NABH Accredited',
    beds: '600+ Beds',
    speciality: 'Organ Transplants, Spine, IVF Center',
  },
  {
    name: 'Apollo Hospitals Greams Road',
    city: 'Chennai',
    accreditation: 'JCI & NABH Accredited',
    beds: '600+ Beds',
    speciality: 'Proton Therapy, Heart, Kidney Care',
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
