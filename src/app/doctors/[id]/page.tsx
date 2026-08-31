import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  Stethoscope,
  Building2,
  MapPin,
  Star,
  Award,
  ShieldCheck,
  Clock,
  FileText,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  Phone,
  Calendar,
  Users,
  ChevronRight,
  Sparkles,
  HeartPulse,
  Share2,
} from 'lucide-react'
import { db } from '@/lib/db'
import { TopBar } from '@/components/mediserve/top-bar'
import { Header } from '@/components/mediserve/header'
import { Footer } from '@/components/mediserve/footer'
import { StickyContact } from '@/components/mediserve/sticky-contact'
import { QuoteModal } from '@/components/mediserve/quote-modal'
import { DoctorReviewForm } from './doctor-review-form'

interface Doctor {
  id: string
  name: string
  speciality: string
  hospital: string
  location: string
  image: string
  experience: number
  rating: number
  reviews: number
  qualifications: string
  about: string
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  let doctor: Doctor | null = (await db.doctor.findUnique({ where: { id } })) as unknown as Doctor | null

  if (!doctor) {
    const all = (await db.doctor.findMany()) as unknown as Doctor[]
    doctor = all.find(
      (d) =>
        d.id === id ||
        d.name.toLowerCase() === decodeURIComponent(id).toLowerCase() ||
        d.name.toLowerCase().replace(/[^a-z0-9]/g, '-') === id.toLowerCase()
    ) || null
  }

  if (!doctor) {
    return {
      title: 'Doctor Profile | MediserveIndia',
      description: 'Consult with leading specialist doctors in India.',
    }
  }

  return {
    title: `${doctor.name} - ${doctor.speciality} Specialist | MediserveIndia`,
    description: `Consult with ${doctor.name}, senior ${doctor.speciality} specialist at ${doctor.hospital}, ${doctor.location}. ${doctor.experience}+ years of experience. Request a free medical opinion and treatment cost estimate.`,
    openGraph: {
      title: `${doctor.name} | ${doctor.speciality} at ${doctor.hospital}`,
      description: `${doctor.experience}+ years of clinical experience. Rating: ${doctor.rating}/5.0 based on ${doctor.reviews} verified patient reviews.`,
      images: [doctor.image],
      type: 'profile',
    },
  }
}

export default async function DoctorProfilePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  let doctor: Doctor | null = (await db.doctor.findUnique({ where: { id } })) as unknown as Doctor | null

  if (!doctor) {
    const all = (await db.doctor.findMany()) as unknown as Doctor[]
    doctor = all.find(
      (d) =>
        d.id === id ||
        d.name.toLowerCase() === decodeURIComponent(id).toLowerCase() ||
        d.name.toLowerCase().replace(/[^a-z0-9]/g, '-') === id.toLowerCase()
    ) || null
  }

  if (!doctor) {
    notFound()
  }

  // Related doctors in same speciality or hospital
  const allDoctors = (await db.doctor.findMany()) as unknown as Doctor[]
  const relatedDoctors = allDoctors
    .filter((d) => d.id !== doctor!.id && (d.speciality === doctor!.speciality || d.hospital === doctor!.hospital))
    .slice(0, 3)

  // Specialty specific key focus areas
  const getSpecialityProcedures = (spec: string) => {
    switch (spec.toLowerCase()) {
      case 'cardiology':
        return [
          'Coronary Artery Bypass Grafting (CABG)',
          'Robotic Minimally Invasive Heart Surgery',
          'Pediatric Cardiac Defect Repairs (VSD / ASD / TOF)',
          'Heart Valve Replacement & Repair (TAVI / TAVR)',
          'Angioplasty & Complex Stenting',
        ]
      case 'oncology':
        return [
          'Robotic Surgical Oncology',
          'Complex Organ-Preserving Resections',
          'Head & Neck Oncology Reconstructions',
          'Breast Cancer Conservation & Reconstruction',
          'Multidisciplinary Tumor Board Evaluation',
        ]
      case 'orthopedics':
        return [
          'Robotic Total Knee Replacement',
          'Anterior Total Hip Replacement',
          'Revision Joint Surgeries & Arthroscopy',
          'Complex Spine Decompression & Fusion',
          'Sports Injury Ligament Reconstruction (ACL/PCL)',
        ]
      case 'neurology':
        return [
          'Gamma Knife & CyberKnife Stereotactic Radiosurgery',
          'Deep Brain Stimulation (DBS) for Parkinson’s',
          'Minimally Invasive Endoscopic Brain Tumor Surgery',
          'Cerebrovascular Aneurysm Clipping & Coiling',
          'Spinal Cord Decompression & Disc Surgery',
        ]
      case 'transplants':
        return [
          'Living Donor Liver Transplantation',
          'Cadaveric & Paired Kidney Transplantation',
          'Pediatric Organ Transplants',
          'Pre-Transplant Immunological Profiling',
          'Post-Transplant Recovery & Immunosuppression Management',
        ]
      case 'bariatric surgery':
        return [
          'Laparoscopic Sleeve Gastrectomy',
          'Roux-en-Y Gastric Bypass (RYGB)',
          'Mini Gastric Bypass & Metabolic Surgery',
          'Revision Bariatric Procedures',
          'Endoscopic Intragastric Balloon Placement',
        ]
      case 'cosmetic surgery':
        return [
          'High-Definition Liposuction & Body Contouring',
          'Aesthetic & Functional Rhinoplasty',
          'Deep Plane Facelift & Neck Lift',
          'Breast Augmentation, Reduction & Lift',
          'Post-Bariatric Body Lift & Skin Resection',
        ]
      default:
        return [
          'Advanced Surgical Interventions',
          'Comprehensive Diagnostic Assessment',
          'Minimally Invasive & Laparoscopic Techniques',
          'Second Opinion & Clinical Management Plans',
        ]
    }
  }

  const procedures = getSpecialityProcedures(doctor.speciality)

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      {/* Sticky Top Navigation */}
      <div className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-xl shadow-layered">
        <TopBar />
        <Header />
      </div>

      <main className="flex-1 pb-16">
        {/* Breadcrumbs */}
        <div className="border-b border-border bg-[#fafafa] dark:bg-[#0c0c0c] py-3">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <nav className="flex items-center gap-2 text-xs text-muted-foreground">
              <Link href="/" className="hover:text-foreground transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3 w-3" />
              <Link href="/doctors" className="hover:text-foreground transition-colors">
                Doctors
              </Link>
              <ChevronRight className="h-3 w-3" />
              <span className="hover:text-foreground cursor-default transition-colors">
                {doctor.speciality}
              </span>
              <ChevronRight className="h-3 w-3" />
              <span className="font-medium text-foreground truncate max-w-[200px] sm:max-w-none">
                {doctor.name}
              </span>
            </nav>
          </div>
        </div>

        {/* Hero Doctor Header */}
        <section className="py-10 md:py-14 border-b border-border bg-card">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              {/* Doctor Main Details */}
              <div className="lg:col-span-8 space-y-6">
                <div className="flex flex-col sm:flex-row gap-6 items-start">
                  {/* Doctor Avatar with Glowing Double-Bezel */}
                  <div className="relative shrink-0 group/avatar">
                    <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-[12px] overflow-hidden border-2 border-border group-hover/avatar:border-primary shadow-layered bg-muted transition-all duration-300">
                      <img
                        src={doctor.image}
                        alt={doctor.name}
                        className="w-full h-full object-cover group-hover/avatar:scale-108 transition-transform duration-500"
                      />
                    </div>
                    <div className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground text-[11px] font-bold px-3 py-1 rounded-[6px] shadow-md flex items-center gap-1.5 border-2 border-card">
                      <Award className="h-3.5 w-3.5" />
                      <span>{doctor.experience}+ Yrs Exp</span>
                    </div>
                  </div>
                  {/* Doctor Primary Info */}
                  <div className="space-y-2 flex-1">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[4px] bg-primary/10 border border-primary/20 text-xs font-mono font-medium text-primary">
                      <Stethoscope className="h-3.5 w-3.5" />
                      <span>{doctor.speciality.toUpperCase()} SPECIALIST</span>
                    </div>

                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground">
                      {doctor.name}
                    </h1>

                    <p className="text-xs sm:text-sm font-medium text-muted-foreground font-mono">
                      {doctor.qualifications}
                    </p>

                    {/* Hospital & Location */}
                    <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-foreground pt-1">
                      <div className="flex items-center gap-1.5 font-medium">
                        <Building2 className="h-4 w-4 text-muted-foreground shrink-0" />
                        <span>{doctor.hospital}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-muted-foreground">
                        <MapPin className="h-4 w-4 shrink-0" />
                        <span>{doctor.location}</span>
                      </div>
                    </div>

                    {/* Rating & Reviews Bar */}
                    <div className="flex flex-wrap items-center gap-3 pt-2 text-xs">
                      <div className="flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 font-semibold font-mono">
                        <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                        <span>{doctor.rating.toFixed(1)} / 5.0</span>
                      </div>
                      <span className="text-muted-foreground">
                        Based on <strong className="text-foreground">{doctor.reviews}</strong> verified international patient reviews
                      </span>
                    </div>
                  </div>
                </div>

                {/* Trust Badges Bar */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-border">
                  <div className="p-3 rounded-[6px] bg-muted/50 border border-border flex items-start gap-2.5">
                    <ShieldCheck className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-semibold text-foreground">JCI / NABH Facility</div>
                      <div className="text-[11px] text-muted-foreground">Affiliated with India's top hospital</div>
                    </div>
                  </div>

                  <div className="p-3 rounded-[6px] bg-muted/50 border border-border flex items-start gap-2.5">
                    <HeartPulse className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-semibold text-foreground">High Success Rate</div>
                      <div className="text-[11px] text-muted-foreground">Fellowship-trained surgical lead</div>
                    </div>
                  </div>

                  <div className="p-3 rounded-[6px] bg-muted/50 border border-border col-span-2 sm:col-span-1 flex items-start gap-2.5">
                    <Clock className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-semibold text-foreground">24-48h Opinion</div>
                      <div className="text-[11px] text-muted-foreground">Rapid case evaluation guarantee</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Callout Box */}
              {/* Action Callout Box with Glowing Double Bezel */}
              <div className="lg:col-span-4 p-6 sm:p-7 rounded-[12px] border border-border bg-background shadow-layered space-y-4 relative overflow-hidden group/cta">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#0084d1] via-[#10b981] to-[#0084d1] animate-pulse" />
                
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="text-[10px] font-mono font-bold text-primary uppercase tracking-wider">
                      Official Case Assessment
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Accepting Patients
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-foreground leading-snug">
                    Request Review by {doctor.name.split(' ')[1] || doctor.name}
                  </h2>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Submit your medical history and test reports for a zero-cost clinical opinion and hospital cost estimate.
                  </p>
                </div>

                <div className="space-y-2.5 pt-2">
                  <a
                    href="#request-review"
                    className="group/btn w-full h-11 rounded-[6px] bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg cursor-pointer"
                  >
                    <FileText className="h-4 w-4" />
                    <span>Request Doctor Review</span>
                    <ArrowRight className="h-3.5 w-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </a>

                  <Link
                    href={`/medical-inquiry?speciality=${encodeURIComponent(doctor.speciality)}&doctor=${encodeURIComponent(doctor.name)}&hospital=${encodeURIComponent(doctor.hospital)}`}
                    className="w-full h-10 rounded-[6px] bg-secondary hover:bg-accent text-secondary-foreground font-medium text-xs flex items-center justify-center gap-2 border border-border transition-colors cursor-pointer"
                  >
                    <span>Open Multi-Step Intake Wizard</span>
                  </Link>
                </div>

                <div className="pt-3 border-t border-border flex items-center justify-between text-[11px] text-muted-foreground font-mono">
                  <span className="flex items-center gap-1">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                    100% Free &amp; Confidential
                  </span>
                  <span>24/7 Care Desk</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Content Layout */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl mt-10">
          <div className="grid lg:grid-cols-12 gap-10">
            {/* Left Main Column */}
            <div className="lg:col-span-8 space-y-10">
              {/* About & Clinical Background */}
              <section className="p-6 sm:p-8 rounded-[8px] border border-border bg-card space-y-4">
                <div className="flex items-center gap-2 border-b border-border pb-3">
                  <Stethoscope className="h-4 w-4 text-primary" />
                  <h2 className="text-lg font-bold tracking-tight text-foreground">
                    Biography &amp; Clinical Background
                  </h2>
                </div>

                <div className="text-xs sm:text-sm text-muted-foreground leading-relaxed space-y-4">
                  <p>{doctor.about}</p>
                  <p>
                    With over <strong>{doctor.experience} years</strong> of clinical and surgical expertise, {doctor.name} is recognized internationally for exceptional clinical outcomes, pioneering minimally invasive protocols, and contributing to worldwide medical research.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-border">
                  <div className="space-y-1">
                    <div className="text-xs font-mono text-muted-foreground">Department &amp; Speciality</div>
                    <div className="text-sm font-semibold text-foreground">{doctor.speciality}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs font-mono text-muted-foreground">Qualifications</div>
                    <div className="text-sm font-semibold text-foreground">{doctor.qualifications}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs font-mono text-muted-foreground">Affiliated Hospital</div>
                    <div className="text-sm font-semibold text-foreground">{doctor.hospital}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs font-mono text-muted-foreground">Location &amp; City</div>
                    <div className="text-sm font-semibold text-foreground">{doctor.location}</div>
                  </div>
                </div>
              </section>

              {/* Key Procedures & Specializations */}
              <section className="p-6 sm:p-8 rounded-[8px] border border-border bg-card space-y-4">
                <div className="flex items-center gap-2 border-b border-border pb-3">
                  <Sparkles className="h-4 w-4 text-primary" />
                  <h2 className="text-lg font-bold tracking-tight text-foreground">
                    Key Procedures &amp; Clinical Focus Areas
                  </h2>
                </div>

                <p className="text-xs text-muted-foreground">
                  {doctor.name} routinely performs and advises on the following specialized treatments at {doctor.hospital}:
                </p>

                <div className="grid sm:grid-cols-2 gap-3 pt-2">
                  {procedures.map((proc, idx) => (
                    <div
                      key={idx}
                      className="group/proc p-3.5 rounded-[8px] bg-background border border-border/80 hover:border-primary/40 hover:shadow-sm hover:-translate-y-0.5 transition-all duration-200 flex items-start gap-2.5 text-xs text-foreground font-medium"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5 group-hover/proc:scale-115 transition-transform" />
                      <span className="group-hover/proc:text-primary transition-colors">{proc}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* How the Second Opinion / Review Works */}
              <section className="p-6 sm:p-8 rounded-[8px] border border-border bg-[#fafafa] dark:bg-[#0c0c0c] space-y-6">
                <div className="space-y-1 border-b border-border pb-3">
                  <div className="text-xs font-mono text-muted-foreground uppercase">Transparent Process</div>
                  <h2 className="text-lg font-bold tracking-tight text-foreground">
                    How Dr. {doctor.name.split(' ').slice(1).join(' ') || doctor.name}'s Review Works
                  </h2>
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-[6px] bg-card border border-border space-y-2">
                    <div className="h-7 w-7 rounded-full bg-primary text-primary-foreground text-xs font-bold font-mono flex items-center justify-center">
                      1
                    </div>
                    <div className="text-xs font-bold text-foreground">Upload Medical Records</div>
                    <p className="text-[11px] text-muted-foreground leading-relaxed">
                      Provide recent medical scans, discharge summaries, blood tests, and biopsy reports.
                    </p>
                  </div>

                  <div className="p-4 rounded-[6px] bg-card border border-border space-y-2">
                    <div className="h-7 w-7 rounded-full bg-primary text-primary-foreground text-xs font-bold font-mono flex items-center justify-center">
                      2
                    </div>
                    <div className="text-xs font-bold text-foreground">Clinical Assessment</div>
                    <p className="text-[11px] text-muted-foreground leading-relaxed">
                      {doctor.name} evaluates treatment feasibility, surgical options, and hospital stay duration.
                    </p>
                  </div>

                  <div className="p-4 rounded-[6px] bg-card border border-border space-y-2">
                    <div className="h-7 w-7 rounded-full bg-primary text-primary-foreground text-xs font-bold font-mono flex items-center justify-center">
                      3
                    </div>
                    <div className="text-xs font-bold text-foreground">Treatment Proposal &amp; Quote</div>
                    <p className="text-[11px] text-muted-foreground leading-relaxed">
                      Receive an itemized hospital quote, visa invitation letter, and personal medical coordinator.
                    </p>
                  </div>
                </div>
              </section>

              {/* Embedded Interactive Doctor Review Request Form */}
              <div id="request-review">
                <DoctorReviewForm doctor={doctor} />
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              {/* Hospital Affiliation Card */}
              <div className="p-6 rounded-[10px] border border-border/80 bg-card hover:border-primary/40 hover:shadow-md transition-all duration-300 space-y-4">
                <div className="flex items-center gap-2 border-b border-border pb-3">
                  <Building2 className="h-4 w-4 text-primary" />
                  <h3 className="text-sm font-bold text-foreground">Operating Hospital</h3>
                </div>

                <div className="space-y-2">
                  <div className="text-sm font-bold text-foreground">{doctor.hospital}</div>
                  <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-primary" />
                    <span className="font-medium text-foreground/80">{doctor.location}</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed pt-1">
                    Premier multi-specialty institution equipped with next-generation robotic surgical suites, hybrid catheterization labs, and specialized international patient lounges.
                  </p>
                </div>

                <div className="pt-2">
                  <Link
                    href={`/hospitals?search=${encodeURIComponent(doctor.hospital)}`}
                    className="group/link text-xs text-primary font-semibold hover:underline flex items-center gap-1.5"
                  >
                    <span>View Hospital Profile &amp; Facilities</span>
                    <ArrowRight className="h-3.5 w-3.5 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>

              {/* Patient Reviews Breakdown */}
              <div className="p-6 rounded-[10px] border border-border/80 bg-card hover:border-primary/40 hover:shadow-md transition-all duration-300 space-y-4">
                <div className="flex items-center gap-2 border-b border-border pb-3">
                  <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                  <h3 className="text-sm font-bold text-foreground">Patient Satisfaction</h3>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-3xl font-bold font-mono text-foreground">{doctor.rating.toFixed(1)}</div>
                  <div>
                    <div className="flex items-center gap-0.5 text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-amber-500" />
                      ))}
                    </div>
                    <div className="text-[11px] text-muted-foreground mt-0.5 font-medium">
                      {doctor.reviews} Verified International Reviews
                    </div>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-muted-foreground border-t border-border pt-3">
                  <div className="flex justify-between">
                    <span>Clinical Explanation:</span>
                    <strong className="text-emerald-600 dark:text-emerald-400 font-mono">99%</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Hospital Cleanliness &amp; Care:</span>
                    <strong className="text-emerald-600 dark:text-emerald-400 font-mono">98%</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Post-Operative Recovery:</span>
                    <strong className="text-emerald-600 dark:text-emerald-400 font-mono">97%</strong>
                  </div>
                </div>
              </div>

              {/* Related Specialists */}
              {relatedDoctors.length > 0 && (
                <div className="p-6 rounded-[10px] border border-border/80 bg-card hover:border-primary/40 hover:shadow-md transition-all duration-300 space-y-4">
                  <div className="flex items-center gap-2 border-b border-border pb-3">
                    <Users className="h-4 w-4 text-primary" />
                    <h3 className="text-sm font-bold text-foreground">Other {doctor.speciality} Specialists</h3>
                  </div>

                  <div className="space-y-3">
                    {relatedDoctors.map((relDoc) => (
                      <Link
                        key={relDoc.id}
                        href={`/doctors/${relDoc.id}`}
                        className="flex items-center gap-3 group p-2 rounded-[8px] hover:bg-accent/70 border border-transparent hover:border-border transition-all"
                      >
                        <img
                          src={relDoc.image}
                          alt={relDoc.name}
                          className="w-11 h-11 rounded-full object-cover border border-border shrink-0 group-hover:scale-108 transition-transform"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-bold text-foreground group-hover:text-primary transition-colors truncate">
                            {relDoc.name}
                          </div>
                          <div className="text-[11px] text-muted-foreground truncate">
                            {relDoc.hospital}
                          </div>
                          <div className="text-[10px] font-mono text-muted-foreground">
                            {relDoc.experience}+ yrs exp · ★ {relDoc.rating}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <StickyContact />
      <QuoteModal />
    </div>
  )
}
