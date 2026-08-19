export interface FooterLinkItem {
  label: string
  href: string
}

export interface FooterColumn {
  title: string
  items: FooterLinkItem[]
}

export const footerColumns: FooterColumn[] = [
  {
    title: 'About Mediserve',
    items: [
      { label: 'About Our Mission', href: '/about' },
      { label: 'Clinical Standards', href: '/about' },
      { label: 'Contact Helpdesk', href: '/contact' },
      { label: '24/7 Care Protocol', href: '/#how-it-works' },
      { label: 'Patient Testimonials', href: '/#testimonials' },
      { label: 'Frequently Asked Questions', href: '/#faq' },
    ],
  },
  {
    title: 'Public Directories',
    items: [
      { label: 'Accredited Hospitals', href: '/hospitals' },
      { label: 'Specialist Doctors', href: '/doctors' },
      { label: 'Treatments & Surgeries', href: '/treatments' },
      { label: 'Medical Guides & Blog', href: '/blog' },
      { label: 'Patient Portal Login', href: '/portal/login' },
      { label: 'Track Case Status', href: '/portal/status' },
      { label: 'Staff Admin Portal', href: '/admin' },
    ],
  },
  {
    title: 'Top Procedures',
    items: [
      { label: 'Cardiology & Bypass', href: '/treatments' },
      { label: 'Total Knee Replacement', href: '/treatments' },
      { label: 'Organ Transplants (Liver/Kidney)', href: '/treatments' },
      { label: 'Oncology & Radiation', href: '/treatments' },
      { label: 'Robotic Spine Surgery', href: '/treatments' },
      { label: 'Bariatric & Weight Loss', href: '/treatments' },
    ],
  },
  {
    title: 'Accredited Centers',
    items: [
      { label: 'Delhi NCR Super-Specialty', href: '/hospitals' },
      { label: 'Gurgaon Medical Hub', href: '/hospitals' },
      { label: 'Mumbai Tertiary Hospitals', href: '/hospitals' },
      { label: 'Chennai Clinical Centers', href: '/hospitals' },
      { label: 'Bengaluru Heart Institutes', href: '/hospitals' },
      { label: 'NABH / JCI Directory', href: '/hospitals' },
    ],
  },
]

export const accreditedBadges = ['JCI Accredited', 'NABH Certified', 'ISQua Member', 'NABL Labs', 'MTQUA Gold Standard']