import { Sparkles, CheckCircle2 } from 'lucide-react'
import type { Doctor } from '@/lib/types'

export function getSpecialityProcedures(spec: string): string[] {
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
    case 'bone marrow transplant & hematology':
      return [
        'Autologous & Allogeneic Bone Marrow Transplant',
        'Haploidentical Stem Cell Transplantation',
        'Leukemia, Lymphoma & Multiple Myeloma Care',
        'Aplastic Anemia & Thalassemia Treatment',
        'Targeted Immunotherapy & Hematologic Evaluation',
      ]
    case 'ent':
      return [
        'Cochlear Implant & Hearing Restoration',
        'Endoscopic Sinus & Skull Base Surgery',
        'Head & Neck Tumor Resection',
        'Microscopic Ear & Tympanoplasty Procedures',
        'Sleep Apnea & Airway Reconstruction',
      ]
    case 'kidney transplant':
    case 'urology':
      return [
        'Living Donor & ABO-Incompatible Kidney Transplant',
        'Robotic Urological & Prostate Surgery',
        'Laparoscopic Donor Nephrectomy',
        'Complex Kidney Stone & Endourology Care',
        'Post-Transplant Renal Follow-Up',
      ]
    case 'liver transplant':
      return [
        'Living Donor Liver Transplantation',
        'Pediatric Liver Transplantation',
        'Hepatobiliary & Pancreatic Surgery',
        'Pre-Transplant Liver Evaluation',
        'Post-Transplant Recovery & Care',
      ]
    default:
      return [
        'Specialist Clinical Evaluation & Second Opinion',
        'Comprehensive Diagnostic Workup',
        'Evidence-Based Treatment Planning',
        'Post-Treatment Recovery & Follow-Up Care',
      ]
  }
}

interface DoctorProceduresSectionProps {
  doctor: Doctor
  procedures?: string[]
}

export function DoctorProceduresSection({
  doctor,
  procedures: customProcedures,
}: DoctorProceduresSectionProps) {
  const procedures = customProcedures ?? getSpecialityProcedures(doctor.speciality)

  return (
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
  )
}
