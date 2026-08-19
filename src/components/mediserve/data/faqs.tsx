import { HelpCircle, Stethoscope, CreditCard, Plane, Shield } from 'lucide-react'

export interface FAQ {
  id: string
  category: string
  question: string
  answer: string
}

export const faqs: FAQ[] = [
  // General
  { id: 'g1', category: 'General', question: 'What is medical tourism and how does MediserveIndia help?', answer: 'Medical tourism is traveling to another country for medical treatment. MediserveIndia connects you with verified, accredited hospitals worldwide, offering price comparisons, expert medical opinions, teleconsultation, and 24/7 patient assistance — all free of charge.' },
  { id: 'g2', category: 'General', question: 'Is MediserveIndia a medical service provider?', answer: 'No, MediserveIndia is a medical advisory and discount platform. We connect patients with top hospitals abroad, negotiate discounted rates, and provide end-to-end support. We do not provide medical treatment directly.' },
  { id: 'g3', category: 'General', question: 'How does MediserveIndia make money?', answer: 'MediserveIndia earns a commission from partner hospitals when patients choose to proceed with treatment. There is absolutely no charge to patients for our advisory and comparison services.' },
  { id: 'g4', category: 'General', question: 'Is my personal information safe with MediserveIndia?', answer: 'Absolutely. We follow strict data protection protocols and HIPAA guidelines. Your medical records and personal information are encrypted and never shared without your explicit consent.' },

  // Treatments
  { id: 't1', category: 'Treatments', question: 'What treatments are available through MediserveIndia?', answer: 'We cover over 50 treatments including knee replacement, hip replacement, heart bypass, angioplasty, cancer treatment, liver transplant, kidney transplant, hair transplant, dental implants, bariatric surgery, spine surgery, IVF, cosmetic surgery, and more.' },
  { id: 't2', category: 'Treatments', question: 'How do I choose the right treatment and hospital?', answer: 'Our expert medical advisors help you assess your condition, recommend suitable treatment options, and match you with the best hospitals based on your medical needs, budget, and preferences. You can compare hospitals side-by-side using our comparison tool.' },
  { id: 't3', category: 'Treatments', question: 'Can I get a second opinion before treatment?', answer: 'Yes! We offer free expert medical opinions from our network of specialists. Upload your reports, and our medical team will provide a second opinion to help you make an informed decision.' },
  { id: 't4', category: 'Treatments', question: 'How do I know which treatment I need?', answer: 'If you are unsure about the specific treatment, share your medical reports with our team. Our medical advisors will review your case and recommend the most appropriate treatment options.' },

  // Costs & Payments
  { id: 'c1', category: 'Costs & Payments', question: 'How much can I save with medical tourism?', answer: 'Indian patients save 30-50% compared to other metro hospitals — with EMI options available from partner banks. International patients save 50-80% compared to US/UK prices. For example, a knee replacement costing ₹6,00,000 in top Indian hospitals compares to $35,000 in the US, with equally high standards of care.' },
  { id: 'c2', category: 'Costs & Payments', question: 'What does the treatment cost include?', answer: 'The quoted cost usually includes the surgical procedure, hospital stay, surgeon fees, anesthesia, nursing care, and standard medications. Some packages may also include airport transfers, local transportation, and accommodation for the patient.' },
  { id: 'c3', category: 'Costs & Payments', question: 'Are there any hidden charges?', answer: 'No. We provide transparent pricing with a detailed breakdown. Our cost calculator gives you a comprehensive estimate including medical costs, accommodation, companion expenses, and logistics.' },
  { id: 'c4', category: 'Costs & Payments', question: 'How do I pay for my treatment?', answer: 'Payment is made directly to the hospital. Most hospitals accept international wire transfers, credit cards, and some also offer financing options. Your MediserveIndia advisor will guide you through the payment process.' },

  // Travel & Stay
  { id: 'tr1', category: 'Travel & Stay', question: 'How long do I need to stay abroad for treatment?', answer: 'The duration varies by procedure. For surgeries like knee replacement, plan for 10-14 days including pre-op preparation, surgery, and initial recovery. Our team helps you plan the entire stay.' },
  { id: 'tr2', category: 'Travel & Stay', question: 'Can a companion travel with me?', answer: 'Yes, most patients bring 1-2 companions. Our packages include companion accommodation options, and hospitals often provide facilities for attendants.' },
  { id: 'tr3', category: 'Travel & Stay', question: 'What about follow-up care after returning home?', answer: 'Hospitals provide detailed discharge summaries and follow-up instructions. Many offer virtual follow-up consultations. We coordinate with local doctors in your home country for continued care.' },
  { id: 'tr4', category: 'Travel & Stay', question: 'Do you help with travel arrangements?', answer: 'Yes! Our patient support team assists with visa invitation letters, airport transfers, accommodation booking, and local transportation. We make your medical travel seamless.' },

  // Quality & Safety
  { id: 'q1', category: 'Quality & Safety', question: 'Are the hospitals accredited and reliable?', answer: 'All partner hospitals are carefully vetted and accredited by international bodies like JCI (Joint Commission International) or national accreditation bodies like NABH. We verify credentials, success rates, and patient reviews.' },
  { id: 'q2', category: 'Quality & Safety', question: 'What if something goes wrong during treatment?', answer: 'Partner hospitals have comprehensive medical liability insurance and protocols for managing complications. Your MediserveIndia advisor remains available 24/7 to assist with any concerns.' },
  { id: 'q3', category: 'Quality & Safety', question: 'Do the doctors speak English?', answer: 'Yes, all our partner hospitals have English-speaking doctors and international patient coordinators. Many hospitals also provide translation services for other languages.' },
  { id: 'q4', category: 'Quality & Safety', question: 'How do you verify hospital quality?', answer: 'We conduct thorough due diligence including verification of accreditations, review of success rates, analysis of patient feedback, hospital site visits, and continuous quality monitoring.' },
]

export const categories = ['All', 'General', 'Treatments', 'Costs & Payments', 'Travel & Stay', 'Quality & Safety']

export const categoryIcons: Record<string, React.ReactNode> = {
  'General': <HelpCircle className="h-4 w-4" />,
  'Treatments': <Stethoscope className="h-4 w-4" />,
  'Costs & Payments': <CreditCard className="h-4 w-4" />,
  'Travel & Stay': <Plane className="h-4 w-4" />,
  'Quality & Safety': <Shield className="h-4 w-4" />,
}