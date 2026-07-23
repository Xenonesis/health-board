import { Menu, X, ChevronDown, Search, User, Stethoscope, Building2, FileText, Heart, Info, Phone, Video } from 'lucide-react'

export const navItems = [
  { label: 'Live Tele Consultations', href: '#teleconsultation', icon: Video, highlight: true },
  { label: 'Hospitals', href: '#hospitals', icon: Building2 },
  { label: 'Doctors', href: '#doctors', icon: Stethoscope },
  { label: 'Procedures', href: '#procedures', icon: Heart,
    mega: {
      categories: [
        {
          title: 'Bariatric Surgery',
          links: ['Gastric Ballooning', 'Gastric Band Surgery', 'Sleeve Gastrectomy', 'Gastric Bypass Surgery']
        },
        {
          title: 'Cardiology',
          links: ['CABG Surgery', 'Coronary Angioplasty', 'Heart Valve Replacement', 'Pacemaker Implantation', 'TAVR Procedure', 'TOF Surgery']
        },
        {
          title: 'Transplants',
          links: ['Bone Marrow Transplant', 'Kidney Transplant', 'Liver Transplant', 'Hair Transplant', 'Lung Transplant']
        },
        {
          title: 'Neurology',
          links: ['Brain Tumor Surgery', 'Cyberknife Treatment', 'Deep Brain Stimulation', 'Gamma Knife', 'Spinal Fusion Surgery']
        },
        {
          title: 'Oncology',
          links: ['Breast Cancer Treatment', 'Lung Cancer Treatment', 'Prostate Cancer Treatment', 'Proton Beam Therapy']
        },
        {
          title: 'Orthopedics',
          links: ['Hip Replacement', 'Knee Replacement', 'ACL Reconstruction', 'Spinal Fusion Surgery']
        }
      ]
    }
  },
  { label: 'Testimonials', href: '#testimonials', icon: Heart },
  { label: 'Knowledge Center', href: '#articles', icon: FileText },
  { label: 'About Us', href: '#about', icon: Info },
]