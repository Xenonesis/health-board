// Auto-generated from Mediserve Hospital Profile documents in Hospitals/
// Provides detailed institutional overview, highlights, MVI scores, and clinical facilities.

export interface HospitalMviBreakdown {
  category: string
  weight: string
  score: string
}

export interface HospitalProfileExtra {
  title: string
  code: string | null
  subtitle: string
  intro: string
  overview: string[]
  highlights: string[]
  highlightPairs: { label: string; value: string }[]
  specialtyGroups: { category?: string; items: string[] }[]
  clinicalExperience: string[]
  whyConsider: string[]
  internationalServices: string[]
  infrastructure: string[]
  technology: string[]
  accreditation: string[]
  pricing: string[]
  insurance: string[]
  rehab: string[]
  address: string
  phone: string | null
  mvi: {
    score: number | null
    label: string | null
    breakdown: HospitalMviBreakdown[]
    notes: string[]
  } | null
  rightForYou: string
  recommendation: string
  mediserveView: string[]
  sources: string[]
}

export const HOSPITAL_PROFILES_BY_NAME: Record<string, HospitalProfileExtra> = {
  "Apollo Hospitals, Greams Road, Chennai": {
    "title": "Apollo Hospitals, Greams Road, Chennai",
    "code": null,
    "subtitle": "Flagship Multispecialty Hospital",
    "intro": "Established 1983 | 60+ Departments | 1,500+ Daily OPD Visits | 500+ International Patient Consultations Monthly | 24×7 Emergency & Critical Care",
    "overview": [
      "Apollo Hospitals, Greams Road, Chennai is the flagship hospital of the Apollo Group and was established in 1983. It is a major multispecialty and advanced referral centre with more than 60 departments, internationally trained specialists and advanced facilities for complex medical and surgical care. The hospital serves patients from across India and around the world and has a strong medical-value-travel presence."
    ],
    "highlights": [],
    "highlightPairs": [
      {
        "label": "Established",
        "value": "1983"
      },
      {
        "label": "Location",
        "value": "Greams Road, Chennai, Tamil Nadu"
      },
      {
        "label": "Hospital Type",
        "value": "Flagship Multispecialty / Advanced Tertiary & Quaternary Care Hospital"
      },
      {
        "label": "Departments",
        "value": "60+"
      },
      {
        "label": "Daily OPD Visits",
        "value": "1,500+"
      },
      {
        "label": "International Patient Consultations",
        "value": "500+ per month"
      },
      {
        "label": "Emergency & Critical Care",
        "value": "24×7"
      },
      {
        "label": "International Patient Support",
        "value": "Dedicated assistance and treatment coordination"
      },
      {
        "label": "Key Centres of Excellence",
        "value": "Cardiac Sciences, Neurosciences, Robotics, Orthopaedics, Oncology, Liver Sciences, Transplants, Gastroenterology, Nephrology & Urology, Spine and Critical Care"
      }
    ],
    "specialtyGroups": [
      {
        "category": "Cardiac Sciences",
        "items": [
          "Coronary Angioplasty",
          "CABG",
          "TAVI/TAVR",
          "MitraClip",
          "Pacemaker",
          "ICD/CRT",
          "Catheter Ablation",
          "Rotablation",
          "Minimally Invasive Cardiac Surgery",
          "Robotic Heart Surgery",
          "Heart Valve Surgery",
          "Heart Transplant",
          "LVAD",
          "Paediatric Cardiac Surgery"
        ]
      },
      {
        "category": "Oncology",
        "items": [
          "Robotic and Conventional Cancer Surgery",
          "Chemotherapy",
          "Immunotherapy",
          "Radiation Therapy",
          "Targeted Therapy",
          "Hormone Therapy",
          "Bone Marrow Transplantation",
          "Palliative Cancer Care",
          "Head & Neck",
          "Breast",
          "Gastrointestinal",
          "Gynaecological",
          "Urological",
          "Neuro",
          "Thoracic and Lung Cancer Care"
        ]
      },
      {
        "category": "Neurosciences",
        "items": [
          "Cerebrovascular & Neuroendovascular Surgery",
          "Minimally Invasive Spine Surgery",
          "Epilepsy Surgery",
          "Deep Brain Stimulation",
          "Stroke Surgery",
          "Neuro Navigation",
          "Neurorehabilitation"
        ]
      },
      {
        "category": "Gastroenterology & Hepatology",
        "items": [
          "Upper GI Endoscopy",
          "Colonoscopy",
          "Capsule Endoscopy",
          "EUS",
          "POEM",
          "Endoscopic Resection",
          "Laparoscopic GI Surgery",
          "Hepatology",
          "Advanced Liver and Pancreatic Care"
        ]
      },
      {
        "category": "Transplantation",
        "items": [
          "Liver Transplant",
          "Kidney Transplant",
          "Heart Transplant",
          "Lung Transplant",
          "Bone Marrow Transplant",
          "Multi-Organ Transplantation"
        ]
      },
      {
        "category": "Orthopaedics & Spine",
        "items": [
          "Joint Replacement",
          "Knee Replacement",
          "Hip Replacement",
          "Sports Medicine",
          "Trauma & Complex Orthopaedics",
          "Spine Surgery",
          "Minimally Invasive Spine Surgery"
        ]
      },
      {
        "category": "Nephrology & Urology",
        "items": [
          "Kidney Transplantation",
          "Haemodialysis",
          "CRRT",
          "Lithotripsy",
          "PCNL",
          "Ureterorenoscopy",
          "Urological Oncology",
          "Robotic Urology"
        ]
      },
      {
        "category": "Other Major Specialties",
        "items": [
          "Pulmonology",
          "Critical Care",
          "Bariatric Surgery",
          "Colorectal Surgery",
          "ENT",
          "Paediatrics",
          "Gynaecology",
          "Reproductive Medicine",
          "Plastic & Reconstructive Surgery",
          "Dermatology",
          "Ophthalmology",
          "Vascular Surgery",
          "Thoracic Surgery",
          "Endocrinology",
          "Diabetology",
          "Rheumatology",
          "Geriatrics",
          "General Medicine",
          "General Surgery",
          "Infectious Disease",
          "Nuclear Medicine",
          "Radiology & Imaging Sciences",
          "Oral & Maxillofacial Surgery",
          "Emergency Medicine",
          "Physiotherapy and Rehabilitation"
        ]
      }
    ],
    "clinicalExperience": [
      "Apollo Hospitals, Greams Road has a long-standing reputation as a referral centre for complex multispecialty cases and advanced procedures.",
      "Key areas of clinical strength include:",
      "Advanced cardiac intervention and cardiac surgery",
      "Heart failure, structural heart disease and heart transplantation",
      "Comprehensive oncology and robotic cancer surgery",
      "Neurosurgery, neurointervention, stroke and advanced spine care",
      "Liver, kidney and multi-organ transplantation",
      "Advanced gastroenterology and hepatobiliary care",
      "Complex joint replacement, orthopaedics and spine surgery",
      "Robotic and minimally invasive surgery",
      "Advanced nephrology and urology",
      "Apollo identifies internationally trained specialists and dedicated Centres of Excellence across these major disciplines. Procedure volumes and clinical achievements should be verified for the specific specialist and treatment before publication."
    ],
    "whyConsider": [],
    "internationalServices": [
      "Apollo Hospitals, Greams Road provides dedicated support for international patients, including treatment coordination, appointment assistance and support with the practical aspects of travelling to India for care. The hospital also provides facilities and services intended to support international patients throughout their hospital journey."
    ],
    "infrastructure": [
      "60+ clinical departments",
      "Advanced emergency and critical-care facilities operating 24×7",
      "Integrated laboratory and radiology services",
      "Dedicated Centres of Excellence",
      "Advanced cardiac, transplant, oncology and neurosciences facilities",
      "In-house diagnostic and imaging support",
      "Ambulance and transport support",
      "Technology & Advanced Care:",
      "Robotic surgery platforms",
      "Advanced cardiac catheterisation and structural-heart technology",
      "Neuro-navigation and neuroendovascular technologies",
      "Advanced radiation and nuclear-medicine facilities",
      "Minimally invasive surgical technologies",
      "Advanced imaging and diagnostic systems",
      "Advanced transplant and critical-care infrastructure"
    ],
    "technology": [],
    "accreditation": [
      "Apollo Hospitals, Greams Road operates within the Apollo Hospitals network's established quality and patient-safety framework.",
      "Apollo Hospitals has a long-standing history of NABH accreditation across its hospital network.",
      "The Chennai flagship is recognised by Apollo as a major centre for advanced multispecialty and quaternary-care services.",
      "Centres of Excellence include Cardiac Sciences, Neurosciences, Robotics, Orthopaedics, Oncology, Transplants, Liver Sciences, Gastroenterology and Critical Care."
    ],
    "pricing": [
      "Apollo Hospitals provides treatment planning and cost estimates based on the patient's diagnosis, medical records, investigations, specialist assessment and proposed treatment.",
      "Pre-treatment evaluation and treatment planning",
      "Estimated treatment cost based on the proposed care plan",
      "Admission and financial coordination",
      "International patient assistance",
      "Multiple approved payment channels",
      "Actual treatment costs vary according to diagnosis, procedure, specialist, room category, investigations, length of stay and clinical requirements. Mediserve can help obtain and explain an estimated treatment cost before travel."
    ],
    "insurance": [
      "Insurance eligibility, documentation and claim coordination can be supported through Apollo's administrative and international-patient teams, subject to insurer policy and pre-authorisation. Patients should confirm cashless eligibility, exclusions and approval requirements before treatment.",
      "Payment options depend on current hospital policy and may include cards, bank transfer and other approved payment methods."
    ],
    "rehab": [
      "Apollo Greams Road provides physiotherapy and rehabilitation support as part of its multidisciplinary care. Rehabilitation may include post-operative physiotherapy, neurological rehabilitation, orthopaedic rehabilitation, cardiac recovery and other condition-specific services.",
      "Follow-up consultations and ongoing specialist care can be coordinated after discharge, including through remote consultation where clinically appropriate."
    ],
    "address": "Apollo Hospitals, Greams Road\n21, Greams Lane, Off Greams Road,\nThousand Lights West, Thousand Lights,\nChennai – 600006,\nTamil Nadu, India",
    "phone": null,
    "mvi": {
      "score": 94.0,
      "label": "Excellent",
      "breakdown": [
        {
          "category": "Clinical Outcomes & Success Rates",
          "weight": "",
          "score": "19/20\nSpecialist Credentials & Expertise: 14.5/15\nInternational Patient Services: 14/15\nAccreditation Standing: 9/10\nInfrastructure & Technology: 9.5/10\nPricing Transparency & Stability: 8/10\nLocation & Accessibility: 5/5\nPatient Experience: 4.5/5\nAftercare & Rehabilitation: 4.5/5\nInsurance & Payment Support: 5/5"
        }
      ],
      "notes": [
        "The Mediserve Verified Index™ assessment is based on available evidence and is subject to periodic review."
      ]
    },
    "rightForYou": "",
    "recommendation": "",
    "mediserveView": [
      "Apollo Greams Road is one of Chennai's strongest choices for patients who need broad multispecialty capability combined with advanced tertiary and quaternary-care services. Its long clinical history, 60+ departments, specialist depth and Centres of Excellence make it particularly useful when a patient's condition requires more than one specialty.",
      "Mediserve particularly considers Apollo Greams Road for complex cardiac care, oncology, neurosciences and neurosurgery, organ transplantation, gastroenterology and hepatology, orthopaedics and spine surgery, nephrology/urology and advanced robotic or minimally invasive procedures.",
      "Its central Chennai location and established international-patient infrastructure are additional advantages for overseas patients."
    ],
    "sources": []
  },
  "Apollo Hospitals, Jubilee Hills, Hyderabad": {
    "title": "Apollo Hospitals, Jubilee Hills, Hyderabad",
    "code": "MSI-Hyd-001",
    "subtitle": "A flagship Hyderabad destination for advanced tertiary and quaternary care, with a strong international-patient ecosystem.",
    "intro": "",
    "overview": [
      "Apollo Hospitals, Jubilee Hills, is one of Hyderabad’s leading multispecialty hospitals and a major referral destination for complex cases. Apollo’s current international-patient profile lists 350+ beds, while its wider Hyderabad network provides a broad range of Centres of Excellence covering cardiac sciences, oncology, neurosciences, orthopaedics, transplants, nephrology, urology, gastroenterology, pulmonology and critical care. The hospital is particularly relevant for patients requiring multidisciplinary tertiary or quaternary care."
    ],
    "highlights": [
      "350+ beds cited on Apollo’s current international-patient profile",
      "Major Centres of Excellence across cardiac sciences, cancer, neurosciences and transplants",
      "Broad tertiary and quaternary-care capability",
      "Dedicated international-patient services",
      "Located in Jubilee Hills, Hyderabad"
    ],
    "highlightPairs": [],
    "specialtyGroups": [
      {
        "category": "Key Specialties & Treatments",
        "items": [
          "Cardiac Sciences and cardiac surgery",
          "Oncology and comprehensive cancer care",
          "Neurosciences and neurosurgery",
          "Orthopaedics, joint replacement and spine",
          "Kidney and other transplant services",
          "Nephrology and urology",
          "Gastroenterology and hepatology",
          "Pulmonology and critical care",
          "Bariatric and colorectal surgery",
          "Gynaecology",
          "Paediatrics",
          "Emergency medicine",
          "Advanced diagnostics and minimally invasive procedures"
        ]
      }
    ],
    "clinicalExperience": [],
    "whyConsider": [],
    "internationalServices": [
      "Apollo’s international-patient programme is designed to support overseas patients through medical evaluation, specialist access, treatment planning, travel and visa coordination and continuity of care. Mediserve can integrate its own airport transfer, accommodation, interpreter and local coordination services around the hospital pathway."
    ],
    "infrastructure": [],
    "technology": [],
    "accreditation": [],
    "pricing": [],
    "insurance": [],
    "rehab": [],
    "address": "Jubilee Hills, Hyderabad, Telangana",
    "phone": null,
    "mvi": {
      "score": 95.1,
      "label": null,
      "breakdown": [
        {
          "category": "Clinical Outcomes & Success Rates",
          "weight": "20%",
          "score": "95/100"
        },
        {
          "category": "Surgeon & Specialist Credentials",
          "weight": "15%",
          "score": "96/100"
        },
        {
          "category": "International Patient Services",
          "weight": "15%",
          "score": "97/100"
        },
        {
          "category": "Accreditation Standing",
          "weight": "10%",
          "score": "97/100"
        },
        {
          "category": "Infrastructure & Technology",
          "weight": "10%",
          "score": "97/100"
        },
        {
          "category": "Pricing Transparency & Stability",
          "weight": "10%",
          "score": "88/100"
        },
        {
          "category": "Location & Accessibility",
          "weight": "5%",
          "score": "94/100"
        },
        {
          "category": "Patient Testimonials & Reviews",
          "weight": "5%",
          "score": "94/100"
        },
        {
          "category": "Aftercare & Rehabilitation",
          "weight": "5%",
          "score": "95/100"
        },
        {
          "category": "Insurance & Payment Support",
          "weight": "5%",
          "score": "95/100"
        }
      ],
      "notes": [
        "Important: The MVI is a preliminary Mediserve India desk assessment based on publicly available hospital information and Mediserve’s selection framework. It is not an independently audited clinical ranking and should not be interpreted as a guarantee of outcomes."
      ]
    },
    "rightForYou": "Best suited to patients seeking advanced tertiary or quaternary care, especially complex cardiac, oncology, neurological, transplant, renal, orthopaedic and multispecialty cases.",
    "recommendation": "A first-tier Mediserve option in Hyderabad for complex cases. Apollo should be considered particularly when the patient may need multiple super-specialties, advanced technology or a multidisciplinary treatment plan.",
    "mediserveView": [
      "Apollo’s greatest advantage is the breadth of its clinical ecosystem. For international patients with complicated conditions, the ability to bring several specialties into one coordinated care pathway can be highly valuable."
    ],
    "sources": [
      "https://www.apollohospitals.com/international-patient-services/hospital/hyderabad",
      "https://www.apollohospitals.com/hospitals/apollo-health-city-jubilee-hills",
      "https://www.apollohospitals.com/region/hyderabad/hospitals/jubilee-hills/about-us/"
    ]
  },
  "Apollo Proton Cancer Centre, Chennai": {
    "title": "Apollo Proton Cancer Centre, Chennai",
    "code": null,
    "subtitle": "Quaternary / Advanced Comprehensive Cancer Centre",
    "intro": "150 Beds | South Asia’s First Proton Therapy Centre | JCI Accredited | Robotic Oncology | Comprehensive Cancer Care",
    "overview": [
      "Apollo Proton Cancer Centre (APCC), Chennai is an advanced comprehensive cancer centre specialising in surgical, medical and radiation oncology. It is recognised by Apollo Hospitals as the first proton therapy centre in South Asia and the Middle East and India's first JCI-accredited dedicated cancer hospital. The centre combines proton therapy with multidisciplinary cancer management, advanced radiation oncology, robotic surgery, medical oncology, surgical oncology and supportive cancer services."
    ],
    "highlights": [],
    "highlightPairs": [
      {
        "label": "Established / Inaugurated",
        "value": "2019"
      },
      {
        "label": "Location",
        "value": "Tharamani, Chennai, Tamil Nadu"
      },
      {
        "label": "Hospital Type",
        "value": "Dedicated Comprehensive Cancer Centre"
      },
      {
        "label": "Beds",
        "value": "150"
      },
      {
        "label": "JCI Accreditation",
        "value": "Yes"
      },
      {
        "label": "Proton Therapy",
        "value": "South Asia’s first and India’s only proton therapy centre"
      },
      {
        "label": "Robotic Oncology",
        "value": "Site-specific robotic oncology programme using Da Vinci Xi"
      },
      {
        "label": "Advanced Imaging",
        "value": "Digital PET-CT and PET-MRI capabilities"
      },
      {
        "label": "Cancer Care Model",
        "value": "Organ-specific multidisciplinary Cancer Management Teams"
      },
      {
        "label": "International Patient Services",
        "value": "Dedicated International Patient Service team"
      }
    ],
    "specialtyGroups": [
      {
        "category": "Medical Oncology",
        "items": [
          "Chemotherapy",
          "Immunotherapy",
          "Targeted Therapy",
          "Precision / Molecular Oncology",
          "Haemato-Oncology"
        ]
      },
      {
        "category": "Radiation Oncology",
        "items": [
          "Proton Therapy",
          "Pencil Beam Scanning",
          "Intensity Modulated Radiation Therapy (IMRT)",
          "Image-Guided Radiation Therapy (IGRT)",
          "Stereotactic Body Radiation Therapy (SBRT)",
          "Stereotactic Radiosurgery",
          "Brachytherapy",
          "TrueBeam STx",
          "CyberKnife"
        ]
      },
      {
        "category": "Surgical Oncology",
        "items": [
          "Robotic Onco Surgery",
          "Minimally Invasive Surgery",
          "Complex Cancer Surgery",
          "Organ-Specific Cancer Surgery",
          "Reconstruction after Cancer Resection"
        ]
      },
      {
        "category": "Major Cancer Programmes",
        "items": [
          "Brain & Neurological Cancer",
          "Head & Neck Cancer",
          "Skull Base Cancer",
          "Breast Cancer",
          "Thoracic / Lung Cancer",
          "Gastrointestinal Cancer",
          "Liver & Pancreatic Cancer",
          "Colorectal Cancer",
          "Prostate & Urological Cancer",
          "Gynaecological Cancer",
          "Paediatric Cancer",
          "Bone & Soft Tissue Sarcoma",
          "Ovarian Cancer",
          "Cervical Cancer",
          "Endometrial / Uterine Cancer",
          "Testicular Cancer",
          "Recurrent and Complex Cancer"
        ]
      },
      {
        "category": "Advanced / Specialised Treatments",
        "items": [
          "HIPEC",
          "PIPAC",
          "RFA",
          "Theranostics",
          "Blood & Marrow Transplantation",
          "Microvascular Flaps in Head & Neck Cancer",
          "Breast Reconstruction",
          "Jaw Reconstruction",
          "3D-Conformal Radiation Therapy"
        ]
      }
    ],
    "clinicalExperience": [
      "Apollo Proton Cancer Centre is particularly distinguished by its focus on advanced radiation oncology and multidisciplinary cancer care.",
      "Key areas of reported expertise include:",
      "Proton Beam Therapy with Pencil Beam Scanning and IMPT",
      "Organ-specific multidisciplinary Cancer Management Teams",
      "Robotic oncology using the Da Vinci Xi platform",
      "Complex head and neck and skull-base oncology",
      "Paediatric oncology and proton therapy",
      "Brain and spinal tumours",
      "Thoracic, gastrointestinal, hepatobiliary and urological cancers",
      "Advanced radiation techniques including stereotactic and image-guided treatments",
      "HIPEC and PIPAC for selected advanced abdominal cancers",
      "Blood and marrow transplantation",
      "Apollo reports that APCC has completed more than 600 proton therapies for patients from more than 30 countries.",
      "Clinical volumes and achievements are hospital-reported and should not be interpreted as guaranteed treatment outcomes."
    ],
    "whyConsider": [],
    "internationalServices": [
      "Apollo Proton Cancer Centre provides dedicated support for international patients, helping coordinate medical records, appointments, visas, travel and accommodation. Its International Patient Service team also supports airport transfer, interpretation and post-treatment tele/video consultations where appropriate."
    ],
    "infrastructure": [
      "150-bed comprehensive cancer centre",
      "Dedicated chemotherapy / day-care facilities",
      "Dedicated stem-cell / bone marrow transplant facilities",
      "Multidisciplinary cancer management teams",
      "Advanced radiation oncology facilities",
      "Dedicated proton therapy treatment areas",
      "Advanced diagnostic imaging and pathology support"
    ],
    "technology": [
      "Proton Beam Therapy with Pencil Beam Scanning / IMPT",
      "Da Vinci Xi robotic surgical system",
      "TrueBeam STx",
      "CyberKnife",
      "64-slice Digital PET-CT",
      "PET-MRI",
      "Brachytherapy",
      "Image-guided radiation therapy",
      "Stereotactic radiosurgery and SBRT",
      "Theranostics and advanced nuclear medicine",
      "Advanced minimally invasive oncology platforms"
    ],
    "accreditation": [
      "Joint Commission International (JCI) accreditation — APCC is recognised by Apollo Hospitals as India's first JCI-accredited dedicated cancer hospital",
      "NABH — Apollo Cancer Centres have a long-standing history of NABH accreditation; the specific current APCC certificate/validity should be verified before publication",
      "Apollo Hospitals identifies APCC as South Asia's first proton therapy centre",
      "Apollo reports APCC as the first proton therapy centre in South Asia and the Middle East",
      "Apollo has reported APCC among leading global cancer centres in international rankings",
      "Accreditation status, certificate numbers, validity dates and external rankings should be periodically re-verified before final website publication."
    ],
    "pricing": [
      "Apollo Proton Cancer Centre provides treatment planning and cost estimates based on the patient's diagnosis, medical records, imaging, pathology, specialist assessment and proposed treatment.",
      "Pre-treatment evaluation and treatment planning",
      "Estimated treatment cost based on the proposed care plan",
      "International patient coordination",
      "Financial / admission assistance",
      "Payment through accepted hospital channels",
      "Cancer treatment costs vary substantially according to cancer type and stage, treatment modality, specialist, number of treatment cycles or sessions, room category, investigations and clinical requirements. Mediserve can help obtain and explain an estimated treatment cost before travel."
    ],
    "insurance": [
      "Insurance eligibility and claim coordination can be supported through the hospital's international-patient and administrative teams, subject to insurer policy and pre-authorisation. International patients should confirm coverage, cashless eligibility and exclusions before commencing treatment.",
      "Accepted payment methods depend on current hospital policy and may include cards, bank transfer and other approved payment channels."
    ],
    "rehab": [
      "Cancer rehabilitation and supportive care can be integrated into the patient's treatment pathway according to clinical need. Services may include physiotherapy, nutrition, speech and swallowing support, pain management, psychological support and follow-up oncology care.",
      "For international patients, post-treatment tele/video consultation may be available where clinically appropriate."
    ],
    "address": "Apollo Proton Cancer Centre\n4/661, Dr Vikram Sarabhai Instronic Estate,\n7th Street, Dr Vasi Estate, Phase II,\nTharamani, Chennai – 600096,\nTamil Nadu, India.",
    "phone": null,
    "mvi": {
      "score": 93.0,
      "label": "Excellent",
      "breakdown": [
        {
          "category": "Clinical Outcomes & Success Rates",
          "weight": "",
          "score": "19/20\nSpecialist Credentials & Expertise: 14.5/15\nInternational Patient Services: 14.5/15\nAccreditation Standing: 9.5/10\nInfrastructure & Technology: 10/10\nPricing Transparency & Stability: 7.5/10\nLocation & Accessibility: 4/5\nPatient Experience: 4.5/5\nAftercare & Rehabilitation: 4/5\nInsurance & Payment Support: 5/5"
        }
      ],
      "notes": [
        "The Mediserve Verified Index™ assessment is based on available evidence and is subject to periodic review."
      ]
    },
    "rightForYou": "",
    "recommendation": "",
    "mediserveView": [
      "APCC occupies a distinctive position in Chennai's cancer-care landscape because of its combination of proton therapy, advanced radiation oncology, robotic oncology, multidisciplinary cancer management and international-patient support.",
      "Mediserve particularly considers APCC for appropriately selected complex or sensitive cancers where advanced radiation techniques may be clinically relevant, including paediatric cancers and tumours close to critical structures such as the brain, spine, head and neck and other organs where radiation precision is important.",
      "It is also worth considering for complex oncology requiring a combination of surgery, systemic therapy and advanced radiation treatment, subject to specialist assessment.",
      "Proton therapy is not automatically the best option for every cancer. Final treatment selection should be made by the treating oncology team based on tumour type, stage, location, prior treatment and the patient's overall clinical condition."
    ],
    "sources": []
  },
  "Artemis Hospital, Gurugram": {
    "title": "Artemis Hospital, Gurugram",
    "code": "MSI-Gur-002",
    "subtitle": "A JCI- and NABH-accredited Gurugram hospital with strong international-patient infrastructure.",
    "intro": "",
    "overview": [
      "Artemis Hospital, Sector 51, Gurugram, was established in 2007 and is described by the hospital as a 400+ bed multispecialty institution spread across nine acres. Artemis highlights 12 centres of excellence, 40 specialties, advanced technology and a dedicated international patient department. Its combination of accreditation, specialist depth and international coordination makes it a strong Delhi NCR option for overseas patients."
    ],
    "highlights": [
      "400+ beds",
      "Established 2007",
      "12 centres of excellence",
      "40 specialties cited by Artemis",
      "JCI and NABH accredited according to Artemis"
    ],
    "highlightPairs": [],
    "specialtyGroups": [
      {
        "category": "Key Specialties & Treatments",
        "items": [
          "Cardiology and cardiac surgery",
          "Oncology and cancer surgery",
          "Neurosciences and neurosurgery",
          "Orthopaedics and joint replacement",
          "Minimally invasive and bariatric surgery",
          "Gastro sciences",
          "Liver and kidney transplant pathways",
          "Urology and nephrology",
          "Pulmonology and critical care",
          "Women and child care",
          "Emergency and trauma",
          "Robotic and advanced surgical procedures"
        ]
      }
    ],
    "clinicalExperience": [],
    "whyConsider": [],
    "internationalServices": [
      "Artemis provides teleconsultation/pre-departure evaluation, visa services, airport pickup and drop, hotel coordination, bedside admission, international lounge support, interpreters, cuisine choices, travel desk and post-discharge follow-up. A dedicated international coordinator serves as a single point of contact."
    ],
    "infrastructure": [],
    "technology": [],
    "accreditation": [],
    "pricing": [],
    "insurance": [],
    "rehab": [],
    "address": "Artemis Hospital, Sector 51, Gurugram, Haryana 122001",
    "phone": null,
    "mvi": {
      "score": 93.2,
      "label": null,
      "breakdown": [
        {
          "category": "Clinical Outcomes & Success Rates",
          "weight": "20%",
          "score": "91/100"
        },
        {
          "category": "Surgeon & Specialist Credentials",
          "weight": "15%",
          "score": "93/100"
        },
        {
          "category": "International Patient Services",
          "weight": "15%",
          "score": "97/100"
        },
        {
          "category": "Accreditation Standing",
          "weight": "10%",
          "score": "98/100"
        },
        {
          "category": "Infrastructure & Technology",
          "weight": "10%",
          "score": "94/100"
        },
        {
          "category": "Pricing Transparency & Stability",
          "weight": "10%",
          "score": "89/100"
        },
        {
          "category": "Location & Accessibility",
          "weight": "5%",
          "score": "94/100"
        },
        {
          "category": "Patient Testimonials & Reviews",
          "weight": "5%",
          "score": "91/100"
        },
        {
          "category": "Aftercare & Rehabilitation",
          "weight": "5%",
          "score": "92/100"
        },
        {
          "category": "Insurance & Payment Support",
          "weight": "5%",
          "score": "92/100"
        }
      ],
      "notes": [
        "Important: The MVI is a preliminary Mediserve India desk assessment based on publicly available hospital information and Mediserve’s selection framework. It is not an independently audited clinical ranking and should not be interpreted as a guarantee of outcomes."
      ]
    },
    "rightForYou": "A good fit for patients who value strong accreditation, broad multispecialty care and a clearly defined international-patient journey, especially in cardiac, oncology, orthopaedic, neurological and surgical cases.",
    "recommendation": "A strong Mediserve option for international patients seeking a balance between advanced tertiary care, accreditation, accessibility and dedicated overseas-patient support.",
    "mediserveView": [
      "Artemis is especially attractive when the patient wants structured coordination around travel, accommodation and treatment rather than simply a hospital appointment."
    ],
    "sources": [
      "https://www.artemishospitals.com/international-patients",
      "https://www.artemishospitals.com/about-us/for-patients/international-patients",
      "https://www.artemishospitals.com/about-us/for-patients/general-information"
    ]
  },
  "Aster CMI Hospital, Bangalore": {
    "title": "Aster CMI Hospital, Bangalore",
    "code": null,
    "subtitle": "A quaternary-care multispecialty hospital in North Bengaluru",
    "intro": "Aster CMI is one of Bengaluru's strongest options for complex multispecialty care, particularly where oncology, neurosciences, cardiac sciences, transplantation, gastro-liver care or advanced surgery require multidisciplinary expertise.",
    "overview": [
      "Aster CMI Hospital is a large multispecialty facility on New Airport Road in Sahakar Nagar, Hebbal. Aster currently describes the hospital as a nearly 500-bed centre providing primary through quaternary care, with 38+ specialities and major Centres of Excellence spanning oncology, cardiac sciences, neurosciences, gastro sciences, integrated liver care, multi-organ transplant, urology/nephrology, orthopaedics and women's and children's health. The hospital also states that it holds NABH and NABL accreditation."
    ],
    "highlights": [],
    "highlightPairs": [
      {
        "label": "Hospital",
        "value": "Aster CMI Hospital, Bangalore"
      },
      {
        "label": "Location",
        "value": "No. 43/2, New Airport Road, NH 44, Sahakar Nagar, Hebbal, Bengaluru, Karnataka 560092"
      },
      {
        "label": "Mediserve Positioning",
        "value": "Aster CMI is particularly strong for complex tertiary and quaternary care in North Bengaluru, with a broad multidisciplinary ecosystem."
      },
      {
        "label": "MVI Score",
        "value": "89.0/100 (preliminary desk assessment)"
      }
    ],
    "specialtyGroups": [
      {
        "category": "Key Specialties & Treatments",
        "items": [
          "Cancer care and oncology, including medical, surgical and radiation oncology",
          "cardiac sciences and cardiac surgery",
          "neurology and neurosurgery",
          "gastroenterology and advanced GI surgery",
          "integrated liver care and liver transplantation",
          "multi-organ transplantation",
          "urology and nephrology",
          "orthopaedics, spine and sports medicine",
          "obstetrics and gynaecology",
          "paediatrics and neonatology",
          "robotic and minimally invasive surgery",
          "pulmonology and critical care",
          "plastic and reconstructive surgery"
        ]
      }
    ],
    "clinicalExperience": [],
    "whyConsider": [
      "Broad quaternary-care capability under one roof, useful for complex cases requiring multiple specialties.",
      "Strong institutional emphasis on neurosciences, oncology, cardiac sciences, gastro-liver care and transplantation.",
      "Advanced minimally invasive and robotic surgical capabilities are integrated into several surgical programmes.",
      "Dedicated international-patient infrastructure and a substantial track record of treating patients from Africa and other overseas markets.",
      "NABH and NABL accreditation provide an important quality and laboratory-systems benchmark."
    ],
    "internationalServices": [
      "Aster states that its international patient team assists overseas patients with consultation, second opinions and treatment coordination. The hospital highlights a dedicated international process, and its Bangalore international-patient programme includes examples of patients from Africa and other countries. International coordination should nevertheless be confirmed case-by-case for interpreter, accommodation, dietary and airport-transfer requirements."
    ],
    "infrastructure": [],
    "technology": [],
    "accreditation": [],
    "pricing": [],
    "insurance": [],
    "rehab": [],
    "address": "No. 43/2, New Airport Road, NH 44, Sahakar Nagar, Hebbal, Bengaluru, Karnataka 560092",
    "phone": null,
    "mvi": {
      "score": 89.0,
      "label": null,
      "breakdown": [
        {
          "category": "Clinical Outcomes & Success Rates",
          "weight": "20%",
          "score": "82/100"
        },
        {
          "category": "Surgeon & Specialist Credentials",
          "weight": "15%",
          "score": "92/100"
        },
        {
          "category": "International Patient Services",
          "weight": "15%",
          "score": "93/100"
        },
        {
          "category": "Accreditation Standing",
          "weight": "10%",
          "score": "94/100"
        },
        {
          "category": "Infrastructure & Technology",
          "weight": "10%",
          "score": "92/100"
        },
        {
          "category": "Pricing Transparency & Stability",
          "weight": "10%",
          "score": "82/100"
        },
        {
          "category": "Location & Accessibility",
          "weight": "5%",
          "score": "92/100"
        },
        {
          "category": "Patient Testimonials & Reviews",
          "weight": "5%",
          "score": "90/100"
        },
        {
          "category": "Aftercare & Rehabilitation",
          "weight": "5%",
          "score": "88/100"
        },
        {
          "category": "Insurance & Payment Support",
          "weight": "5%",
          "score": "90/100"
        }
      ],
      "notes": [
        "The score below is a preliminary Mediserve desk assessment using the MVI framework and publicly verifiable hospital information. Procedure-specific outcomes, case volumes and commercial terms should be independently verified at the time of patient referral."
      ]
    },
    "rightForYou": "Aster CMI is particularly well suited to patients seeking advanced tertiary or quaternary care in oncology, neurosciences, cardiac care, gastro-liver disease, transplantation, complex surgery and selected orthopaedic cases. For routine treatment, a more narrowly specialised or geographically convenient hospital may also be appropriate.",
    "recommendation": "Mediserve would place Aster CMI high on the Bangalore shortlist for complex oncology, neurosurgery/neurosciences, liver and transplant work, advanced GI surgery, cardiac care and selected robotic/minimally invasive procedures—subject to specialist-level case review.",
    "mediserveView": [
      "For international patients, hospital selection should ultimately be matched to the specific diagnosis, procedure, treating specialist, expected length of stay and support requirements. Mediserve India uses the hospital profile as a starting point, then applies its specialist-selection process before making a patient-specific recommendation."
    ],
    "sources": []
  },
  "Batra Hospital & Medical Research Centre": {
    "title": "Batra Hospital & Medical Research Centre, New Delhi",
    "code": "MSI-Del-003",
    "subtitle": "A long-established South Delhi tertiary-care hospital with broad specialty coverage and a strong value proposition.",
    "intro": "",
    "overview": [
      "Batra Hospital & Medical Research Centre was established in 1987 and is located in the Tughlakabad Institutional Area of South Delhi. The hospital describes itself as a tertiary-care institution offering care across 42 specialties, supported by experienced clinicians, nursing teams and diagnostic services. Its combination of established clinical departments and affordability can make it relevant for selected international cases."
    ],
    "highlights": [
      "Established 1987",
      "42 specialties cited by the hospital",
      "Tertiary-care hospital",
      "South Delhi location",
      "Dedicated international patient enquiry pathway"
    ],
    "highlightPairs": [],
    "specialtyGroups": [
      {
        "category": "Key Specialties & Treatments",
        "items": [
          "Cardiology and cardiac sciences",
          "Neurosciences",
          "Oncology",
          "Orthopaedics and joint replacement",
          "Nephrology and urology",
          "Gastroenterology and GI surgery",
          "Pulmonology",
          "Obstetrics and gynaecology",
          "Paediatrics",
          "General and laparoscopic surgery",
          "Critical care",
          "Diagnostic imaging and cardiac diagnostics"
        ]
      }
    ],
    "clinicalExperience": [],
    "whyConsider": [],
    "internationalServices": [
      "Batra maintains an international-patient enquiry pathway and supports overseas patients seeking consultations and treatment. Mediserve can add case coordination, airport transfer, accommodation, visa support and language assistance as required."
    ],
    "infrastructure": [],
    "technology": [],
    "accreditation": [],
    "pricing": [],
    "insurance": [],
    "rehab": [],
    "address": "1, Mehrauli–Badarpur Road, Tughlakabad Institutional Area, New Delhi, Delhi 110062",
    "phone": null,
    "mvi": {
      "score": 85.5,
      "label": null,
      "breakdown": [
        {
          "category": "Clinical Outcomes & Success Rates",
          "weight": "20%",
          "score": "84/100"
        },
        {
          "category": "Surgeon & Specialist Credentials",
          "weight": "15%",
          "score": "86/100"
        },
        {
          "category": "International Patient Services",
          "weight": "15%",
          "score": "83/100"
        },
        {
          "category": "Accreditation Standing",
          "weight": "10%",
          "score": "86/100"
        },
        {
          "category": "Infrastructure & Technology",
          "weight": "10%",
          "score": "83/100"
        },
        {
          "category": "Pricing Transparency & Stability",
          "weight": "10%",
          "score": "90/100"
        },
        {
          "category": "Location & Accessibility",
          "weight": "5%",
          "score": "93/100"
        },
        {
          "category": "Patient Testimonials & Reviews",
          "weight": "5%",
          "score": "88/100"
        },
        {
          "category": "Aftercare & Rehabilitation",
          "weight": "5%",
          "score": "85/100"
        },
        {
          "category": "Insurance & Payment Support",
          "weight": "5%",
          "score": "82/100"
        }
      ],
      "notes": [
        "Important: The MVI is a preliminary Mediserve India desk assessment based on publicly available hospital information and Mediserve’s selection framework. It is not an independently audited clinical ranking and should not be interpreted as a guarantee of outcomes."
      ]
    },
    "rightForYou": "A practical option for patients seeking tertiary care in South Delhi, particularly where the required treatment falls within Batra’s established specialty portfolio and cost efficiency is important.",
    "recommendation": "Consider as a value-oriented Mediserve option after specialist matching. For the most complex transplant, quaternary or highly specialised cases, Mediserve should compare Batra with Apollo, Medanta, Manipal and other top-tier centres.",
    "mediserveView": [
      "Batra’s strength is its long clinical presence and breadth of specialty services. Its positioning should be based on case fit rather than brand scale alone."
    ],
    "sources": [
      "https://www.batrahospitaldelhi.org/international-patients"
    ]
  },
  "BLK-Max Super Speciality Hospital": {
    "title": "BLK-Max Super Speciality Hospital, Delhi",
    "code": null,
    "subtitle": "Advanced Multispecialty & Super-Speciality Hospital",
    "intro": "650 Beds | 162 Critical-Care Beds | 22 Modular Operation Theatres | 500+ Doctors | JCI & NABH Accredited",
    "overview": [
      "BLK-Max Super Speciality Hospital, Delhi is a major tertiary and quaternary-care hospital located on Pusa Road in Central Delhi. It is one of Delhi's largest standalone private hospitals and provides advanced care across more than 40 specialities. The hospital has major clinical strengths in cancer care, bone marrow transplantation, cardiac sciences, neurosciences, liver and kidney transplantation, orthopaedics, gastroenterology, urology and robotic surgery."
    ],
    "highlights": [],
    "highlightPairs": [
      {
        "label": "Location",
        "value": "Pusa Road, New Delhi"
      },
      {
        "label": "Hospital Type",
        "value": "Advanced Tertiary & Quaternary-Care Multispecialty Hospital"
      },
      {
        "label": "Capacity",
        "value": "650 beds"
      },
      {
        "label": "Critical-Care Beds",
        "value": "162"
      },
      {
        "label": "Modular Operation Theatres",
        "value": "22"
      },
      {
        "label": "Doctors",
        "value": "500+"
      },
      {
        "label": "Specialities",
        "value": "40+"
      },
      {
        "label": "Emergency Care",
        "value": "24×7"
      },
      {
        "label": "Accreditation",
        "value": "JCI and NABH"
      },
      {
        "label": "International Patient Support",
        "value": "Dedicated services for overseas patients"
      },
      {
        "label": "Major Centres",
        "value": "Cancer Centre; Bone Marrow Transplant; Heart & Vascular Institute; Centre for Neurosciences; Institute for Digestive & Liver Diseases; Institute for Bone, Joint Replacement, Orthopaedic Spine & Sports Medicine."
      }
    ],
    "specialtyGroups": [
      {
        "category": "Cancer Care / Oncology",
        "items": [
          "Medical Oncology",
          "Surgical Oncology",
          "Radiation Oncology",
          "Chemotherapy",
          "Immunotherapy",
          "Targeted Therapy",
          "Breast Cancer",
          "Blood Cancer",
          "Brain Tumours",
          "Head & Neck Cancer",
          "Gastrointestinal Cancer",
          "Urological Oncology",
          "Paediatric Oncology",
          "HIPEC",
          "Brachytherapy",
          "Advanced Radiation Therapy"
        ]
      },
      {
        "category": "Cardiac Sciences",
        "items": [
          "Angioplasty",
          "CABG",
          "Valve Replacement",
          "Structural Heart Procedures",
          "Electrophysiology",
          "Pacemaker & Device Therapy",
          "Heart Failure",
          "Interventional Cardiology",
          "Cardiac Surgery",
          "Paediatric Cardiology and Cardiac Surgery"
        ]
      },
      {
        "category": "Bone Marrow Transplant & Haematology",
        "items": [
          "Autologous BMT",
          "Allogeneic BMT",
          "Haploidentical Transplantation",
          "Haematology",
          "Haemato-Oncology",
          "Blood Disorders"
        ]
      },
      {
        "category": "Transplantation",
        "items": [
          "Liver Transplant",
          "Kidney Transplant",
          "Heart Transplant",
          "Lung Transplant",
          "Bone Marrow Transplant",
          "Paediatric Liver Transplant",
          "Multi-Organ Transplantation"
        ]
      },
      {
        "category": "Neurosciences",
        "items": [
          "Neurology",
          "Neurosurgery",
          "Interventional Neurology",
          "Stroke Care",
          "Neurovascular Intervention",
          "Brain Tumour Surgery",
          "Epilepsy",
          "Neurocritical Care",
          "Spine Surgery",
          "Neurorehabilitation"
        ]
      },
      {
        "category": "Orthopaedics & Joint Replacement",
        "items": [
          "Knee Replacement",
          "Hip Replacement",
          "Joint Replacement",
          "Robotic Joint Replacement",
          "Revision Surgery",
          "Arthroscopy",
          "Sports Injury",
          "Trauma",
          "Spine Surgery",
          "Robotic Spine Surgery"
        ]
      },
      {
        "category": "Gastroenterology & Liver Care",
        "items": [
          "Diagnostic & Therapeutic Endoscopy",
          "ERCP",
          "EUS",
          "Hepatology",
          "Hepatobiliary Surgery",
          "Liver Resection",
          "Liver Transplant",
          "Whipple Surgery",
          "Bariatric Surgery"
        ]
      },
      {
        "category": "Nephrology & Urology",
        "items": [
          "Kidney Transplant",
          "ABO-Incompatible Kidney Transplant",
          "Dialysis",
          "CRRT",
          "Urological Oncology",
          "Robotic Urology",
          "Prostate Surgery",
          "Stone Management",
          "Endourology"
        ]
      },
      {
        "category": "Other Major Specialties",
        "items": [
          "Bariatric & Metabolic Surgery",
          "Laparoscopic / Minimal Access Surgery",
          "Plastic & Reconstructive Surgery",
          "ENT",
          "Ophthalmology",
          "Paediatrics",
          "Obstetrics & Gynaecology",
          "IVF & Infertility",
          "Pulmonology",
          "Endocrinology",
          "Rheumatology",
          "Dermatology",
          "Internal Medicine",
          "Critical Care",
          "Emergency Medicine",
          "Rehabilitation",
          "Nuclear Medicine",
          "Radiology & Imaging Sciences"
        ]
      }
    ],
    "clinicalExperience": [
      "BLK-Max is a major referral centre for complex multispecialty and super-speciality cases. Its Centres of Excellence include cancer care, bone marrow transplantation, cardiac sciences, neurosciences, digestive and liver diseases, and orthopaedics, spine and sports medicine.",
      "Complex cardiac intervention and cardiac surgery",
      "Comprehensive cancer treatment",
      "Bone marrow and blood-stem-cell transplantation",
      "Liver and kidney transplantation",
      "Advanced neurosciences, interventional neurology and spine surgery",
      "Robotic and minimally invasive surgery",
      "Joint replacement and robotic orthopaedics",
      "Gastrointestinal, hepatobiliary and liver surgery",
      "Advanced nephrology and urology",
      "Bariatric and metabolic surgery"
    ],
    "whyConsider": [],
    "internationalServices": [
      "BLK-Max provides dedicated facilities and services for international patients to support a coordinated and comfortable treatment journey. International patients can receive assistance with medical coordination, appointments and practical arrangements associated with treatment in India."
    ],
    "infrastructure": [
      "650-bed capacity",
      "162 dedicated critical-care beds",
      "22 modular operation theatres",
      "Speciality-specific OPD blocks",
      "Advanced cancer and transplant facilities",
      "Advanced cardiac and critical-care infrastructure",
      "Dedicated neurosciences and orthopaedic centres",
      "Advanced diagnostic and imaging services"
    ],
    "technology": [
      "TomoTherapy for image-guided intensity-modulated radiation therapy",
      "Dual-console robotic surgical system",
      "Robotic joint replacement system",
      "Integrated robotic system for spine surgery",
      "Signa Artist MRI",
      "Revolution Frontier CT",
      "Flat-panel Combo Cath Lab with 3D reconstruction",
      "3D/4D ultrasound",
      "PET-CT",
      "Dual-head SPECT CT",
      "Advanced operating microscopes",
      "Advanced interventional and minimally invasive technologies"
    ],
    "accreditation": [
      "Joint Commission International (JCI) accreditation",
      "NABH accreditation",
      "NABL accreditation for qualifying laboratory services",
      "Max Healthcare identifies BLK-Max among its JCI and NABH-accredited hospitals."
    ],
    "pricing": [
      "BLK-Max provides treatment planning and estimated costs based on the patient's diagnosis, medical records, investigations, specialist assessment and proposed treatment.",
      "Pre-treatment medical evaluation",
      "Estimated treatment costs can be requested before travel",
      "Specialist-led treatment planning",
      "Admission and financial coordination",
      "Multiple approved payment channels",
      "Actual costs vary according to diagnosis, procedure, specialist, room category, investigations, length of stay and clinical requirements. Mediserve can obtain and explain an estimated treatment cost before travel."
    ],
    "insurance": [
      "BLK-Max provides support for insurance-related processes and international-patient coordination. Patients should confirm eligibility, cashless availability, exclusions and pre-authorisation requirements with the hospital and insurer before treatment.",
      "Payment options depend on current hospital policy and may include cards, bank transfer and other approved payment channels."
    ],
    "rehab": [
      "BLK-Max provides rehabilitation and follow-up support as part of multidisciplinary patient care. Services may include physiotherapy, neurological rehabilitation, orthopaedic rehabilitation, post-operative recovery and other condition-specific services.",
      "Follow-up consultations and ongoing specialist care can be coordinated after discharge, including remote consultation where clinically appropriate."
    ],
    "address": "BLK-Max Super Speciality Hospital\nPusa Road, Radha Soami Satsang,\nRajinder Nagar, New Delhi, Delhi – 110005, India",
    "phone": "+91 11 3040 3040",
    "mvi": {
      "score": 94.0,
      "label": "Excellent",
      "breakdown": [
        {
          "category": "Clinical Outcomes & Success Rates",
          "weight": "",
          "score": "19/20\nSpecialist Credentials & Expertise: 14.5/15\nInternational Patient Services: 14/15\nAccreditation Standing: 9.5/10\nInfrastructure & Technology: 9.5/10\nPricing Transparency & Stability: 8/10\nLocation & Accessibility: 4.5/5\nPatient Experience: 4.5/5\nAftercare & Rehabilitation: 4.5/5\nInsurance & Payment Support: 5/5"
        }
      ],
      "notes": [
        "The Mediserve Verified Index™ assessment is based on available evidence and is subject to periodic review."
      ]
    },
    "rightForYou": "",
    "recommendation": "",
    "mediserveView": [
      "BLK-Max is one of Mediserve's strongest Delhi options for complex multispecialty care because of its large critical-care capacity, advanced technology, broad specialist base and dedicated Centres of Excellence.",
      "The hospital is particularly relevant for complex oncology, bone marrow transplantation, cardiac care, neurosciences and neurosurgery, liver and kidney transplantation, orthopaedics and robotic joint replacement, gastroenterology, nephrology and urology.",
      "Its combination of 22 modular operation theatres, 162 critical-care beds and advanced robotic, radiation, imaging and interventional technology makes it well suited to appropriately selected complex cases.",
      "Mediserve Recommendation: Particularly worth considering for complex oncology, bone marrow transplant, cardiac, neurosciences, organ transplant, orthopaedic and advanced robotic/minimally invasive procedures."
    ],
    "sources": []
  },
  "CARE Hospitals, Banjara Hills, Hyderabad": {
    "title": "CARE Hospitals, Banjara Hills, Hyderabad",
    "code": "MSI-Hyd-004",
    "subtitle": "CARE’s flagship Hyderabad hospital, with deep cardiac expertise and broad multispecialty and transplant services.",
    "intro": "",
    "overview": [
      "CARE Hospitals, Banjara Hills is the flagship CARE facility and was established in 2000. The current official profile lists 435 beds, including 120 critical-care beds, and 10 operating rooms. CARE highlights substantial cardiac surgical and interventional volumes, along with centres of excellence in cardiac sciences, gastro sciences, nephrology, neurosciences, oncology, orthopaedics, pulmonology, robotic surgery, transplants and urology."
    ],
    "highlights": [
      "435 beds",
      "120 critical-care beds",
      "10 operating rooms",
      "Established 2000",
      "Dedicated Centres of Excellence across major tertiary specialties",
      "International Patient Program"
    ],
    "highlightPairs": [],
    "specialtyGroups": [
      {
        "category": "Key Specialties & Treatments",
        "items": [
          "Cardiac sciences and cardiothoracic surgery",
          "Cardiology and interventional cardiology",
          "Gastroenterology and hepatobiliary surgery",
          "Nephrology and renal transplantation",
          "Neurosciences and neurosurgery",
          "Oncology and radiation oncology",
          "Orthopaedics and spine",
          "Pulmonology",
          "Robotic surgery",
          "Liver transplantation",
          "Urology",
          "Paediatric and adult critical care",
          "Vascular and endovascular surgery",
          "Women and child care"
        ]
      }
    ],
    "clinicalExperience": [],
    "whyConsider": [],
    "internationalServices": [
      "CARE’s International Patient Program supports overseas patients from airport arrival through hospital care and stay. The hospital states that its international team coordinates patient needs and combines clinical expertise with technology and cost-effective services for patients travelling from outside India."
    ],
    "infrastructure": [],
    "technology": [],
    "accreditation": [],
    "pricing": [],
    "insurance": [],
    "rehab": [],
    "address": "Road No. 1, Banjara Hills, Hyderabad, Telangana 500034",
    "phone": null,
    "mvi": {
      "score": 93.0,
      "label": null,
      "breakdown": [
        {
          "category": "Clinical Outcomes & Success Rates",
          "weight": "20%",
          "score": "92/100"
        },
        {
          "category": "Surgeon & Specialist Credentials",
          "weight": "15%",
          "score": "93/100"
        },
        {
          "category": "International Patient Services",
          "weight": "15%",
          "score": "95/100"
        },
        {
          "category": "Accreditation Standing",
          "weight": "10%",
          "score": "94/100"
        },
        {
          "category": "Infrastructure & Technology",
          "weight": "10%",
          "score": "94/100"
        },
        {
          "category": "Pricing Transparency & Stability",
          "weight": "10%",
          "score": "91/100"
        },
        {
          "category": "Location & Accessibility",
          "weight": "5%",
          "score": "96/100"
        },
        {
          "category": "Patient Testimonials & Reviews",
          "weight": "5%",
          "score": "91/100"
        },
        {
          "category": "Aftercare & Rehabilitation",
          "weight": "5%",
          "score": "92/100"
        },
        {
          "category": "Insurance & Payment Support",
          "weight": "5%",
          "score": "91/100"
        }
      ],
      "notes": [
        "Important: The MVI is a preliminary Mediserve India desk assessment based on publicly available hospital information and Mediserve’s selection framework. It is not an independently audited clinical ranking and should not be interpreted as a guarantee of outcomes."
      ]
    },
    "rightForYou": "Especially suitable for cardiac, gastro, renal, oncology, neurological, orthopaedic and transplant cases. It is also a strong choice for patients who want an established international-patient programme and a central Hyderabad location.",
    "recommendation": "A strong Mediserve core-network hospital, particularly for cardiac sciences, transplant, oncology, neurosciences and complex surgical care. Compare the exact doctor and programme with Apollo, Yashoda and KIMS before final referral.",
    "mediserveView": [
      "CARE Banjara Hills has a particularly strong cardiac and multispecialty identity. Its international-patient programme and central location add practical value for overseas patients."
    ],
    "sources": [
      "https://www.carehospitals.com/hospital-detail/care-hospital-banjara-hills",
      "https://www.carehospitals.com/hospitals/hyderabad/care-hospital-banjara-hills",
      "https://www.carehospitals.com/speciality-and-treatments/hyderabad/care-hospital-banjara-hills"
    ]
  },
  "Fortis Escorts Heart Institute": {
    "title": "Fortis Escorts Heart Institute, New Delhi",
    "code": null,
    "subtitle": "Premier Cardiac & Multispecialty Hospital",
    "intro": "310 Beds | 13 Operation Theatres | 5 Cath Labs | Advanced Cardiac & Transplant Care",
    "overview": [
      "Fortis Escorts Heart Institute, New Delhi is an iconic 310-bed tertiary and quaternary-care hospital and a major centre for advanced cardiac care. Fortis describes it as a premier Centre of Excellence in Cardiology with more than 37 years of cardiac expertise. The hospital also brings together dedicated liver and digestive, kidney and urology, and bone and joint institutes, making it relevant for selected complex multispecialty cases."
    ],
    "highlights": [
      "13 Operation Theatres",
      "5 Cardiac Catheterisation Laboratories",
      "24×7 emergency and critical-care capability",
      "NABH accredited hospital",
      "Strong international reputation in cardiac sciences"
    ],
    "highlightPairs": [
      {
        "label": "Beds",
        "value": "310"
      },
      {
        "label": "Location",
        "value": "Okhla Road, New Delhi"
      },
      {
        "label": "Four major institutes",
        "value": "Heart; Liver & Digestive Diseases; Kidney & Urology; Bone & Joint"
      }
    ],
    "specialtyGroups": [
      {
        "category": "Cardiac Sciences",
        "items": [
          "Complex Angioplasty",
          "Shockwave Coronary Lithotripsy",
          "Laser Angioplasty",
          "Impella-supported Angioplasty",
          "TAVR/TAVI",
          "Electrophysiology",
          "Cardiac Pacing",
          "Adult Cardiac Surgery",
          "CABG",
          "Valve Surgery",
          "LVAD",
          "Heart Transplant",
          "Minimally Invasive Cardiac Surgery",
          "Paediatric Cardiology and Cardiac Surgery"
        ]
      },
      {
        "category": "Liver & Digestive Diseases",
        "items": [
          "Gastroenterology",
          "Hepatology",
          "GI Surgery",
          "Pancreatic and Liver Disorders",
          "Complex Liver Transplantation",
          "Endoscopy and advanced GI procedures"
        ]
      },
      {
        "category": "Kidney & Urology",
        "items": [
          "Nephrology",
          "Kidney Transplant",
          "Swap Kidney Transplant",
          "Dialysis",
          "Urology",
          "Paediatric Urology"
        ]
      },
      {
        "category": "Bone & Joint",
        "items": [
          "Joint Replacement",
          "Spine Surgery",
          "Sports Injury Care",
          "Arthroscopy",
          "Complex Orthopaedic Surgery"
        ]
      },
      {
        "category": "Other Major Specialties",
        "items": [
          "Neurology",
          "Neurosurgery",
          "Internal Medicine",
          "Critical Care",
          "Emergency Medicine",
          "Obstetrics & Gynaecology",
          "General Surgery",
          "Radiology & Imaging",
          "Rehabilitation"
        ]
      }
    ],
    "clinicalExperience": [
      "Fortis Escorts has a long-standing cardiac programme and is particularly relevant for complex coronary intervention, structural heart procedures, electrophysiology, adult and paediatric cardiac surgery and advanced heart failure care. The hospital also provides heart, liver and kidney transplant programmes under one roof.",
      "Current Fortis information highlights advanced interventions including TAVR, Impella-supported angioplasty, Shockwave Coronary Lithotripsy, Laser Angioplasty and LVAD support."
    ],
    "whyConsider": [],
    "internationalServices": [
      "Fortis provides dedicated international-patient support for overseas patients, including medical coordination, appointment assistance and practical support through the treatment journey. International cases can be reviewed before travel so the appropriate specialist and treatment plan can be identified."
    ],
    "infrastructure": [
      "310-bed hospital",
      "13 operation theatres",
      "5 cath labs",
      "Advanced cardiac catheterisation and structural-heart facilities",
      "Critical-care and intensive-care infrastructure",
      "Advanced electrophysiology and cardiac rhythm technology",
      "LVAD and advanced heart-failure support",
      "Advanced transplant infrastructure for heart, liver and kidney",
      "Advanced diagnostic imaging, laboratory and rehabilitation services"
    ],
    "technology": [],
    "accreditation": [
      "NABH accredited hospital",
      "Fortis identifies Fortis Escorts Heart Institute as a major Centre of Excellence in Cardiology",
      "The hospital has received national and international recognition for cardiac care and clinical excellence."
    ],
    "pricing": [
      "Treatment estimates are based on diagnosis, medical records, specialist assessment, treatment plan, room category and expected length of stay. Mediserve can coordinate a pre-travel case review and obtain an estimated treatment cost before the patient travels.",
      "Actual costs vary by procedure, clinical requirements, medicines, implants, investigations and duration of hospitalisation."
    ],
    "insurance": [
      "Insurance and TPA coordination is available subject to insurer empanelment, policy terms and pre-authorisation. Patients should confirm coverage and exclusions before admission. Approved payment channels should be confirmed with the hospital for the specific case."
    ],
    "rehab": [
      "Post-treatment care includes access to physiotherapy and multidisciplinary rehabilitation, with condition-specific recovery support for cardiac, orthopaedic and neurological patients. Follow-up consultations can be coordinated after discharge, including remote follow-up where clinically appropriate."
    ],
    "address": "Fortis Escorts Heart Institute\nOkhla Road, New Delhi – 110025, India\nThe hospital is located in South Delhi and is well positioned for patients travelling to the capital for advanced cardiac and multispecialty treatment.",
    "phone": null,
    "mvi": {
      "score": 94.0,
      "label": "Excellent",
      "breakdown": [
        {
          "category": "Clinical Outcomes & Success Rates",
          "weight": "",
          "score": "19.5/20\nSpecialist Credentials & Expertise: 14.5/15\nInternational Patient Services: 13.5/15\nAccreditation Standing: 9/10\nInfrastructure & Technology: 9.5/10\nPricing Transparency & Stability: 8/10\nLocation & Accessibility: 4.5/5\nPatient Experience: 4.5/5\nAftercare & Rehabilitation: 4.5/5\nInsurance & Payment Support: 5/5"
        }
      ],
      "notes": []
    },
    "rightForYou": "",
    "recommendation": "",
    "mediserveView": [
      "Fortis Escorts is one of the strongest hospitals in Mediserve's Delhi network for advanced cardiac care. Its dedicated cardiac infrastructure, five cath labs, long-standing cardiac programme and access to heart, liver and kidney transplant services make it particularly relevant for complex cardiovascular cases.",
      "Mediserve Recommendation: Particularly worth considering for complex angioplasty, TAVR/TAVI, CABG, valve surgery, electrophysiology, heart failure/LVAD, heart transplantation and selected paediatric cardiac cases."
    ],
    "sources": []
  },
  "Fortis Hospital, Mulund": {
    "title": "Fortis Hospital, Mulund, Mumbai",
    "code": null,
    "subtitle": "A 400-bed quaternary-care hospital with major transplant, cardiac and oncology programmes",
    "intro": "Fortis Mulund is a major quaternary-care hospital distinguished by cardiac sciences, multiorgan transplantation, liver transplantation, oncology, bone marrow transplantation and robotic surgery.",
    "overview": [
      "Fortis describes Mulund as a 400-bed quaternary-care hospital with 108 ICU beds. It cites seven consecutive JCI accreditations, major transplant programmes and a 24x7 International Patient Unit."
    ],
    "highlights": [],
    "highlightPairs": [
      {
        "label": "Scale",
        "value": "400 beds; 108 ICU beds"
      },
      {
        "label": "Key Strengths",
        "value": "Cardiac Sciences, Multiorgan Transplant, Liver Transplant, BMT, Oncology, Robotic Surgery"
      },
      {
        "label": "International Services",
        "value": "24x7 International Patient Unit; translation, insurance, records and rehabilitation support"
      }
    ],
    "specialtyGroups": [
      {
        "category": "Key Specialties & Treatments",
        "items": [
          "Cardiology and cardiothoracic surgery",
          "Heart, liver, kidney and multiorgan transplantation",
          "Bone marrow transplantation and haemato-oncology",
          "Medical, surgical and radiation oncology",
          "Gastroenterology and hepatobiliary sciences",
          "Neurology, robotic surgery, orthopaedics and nephrology",
          "Paediatrics, critical care and advanced radiology"
        ]
      }
    ],
    "clinicalExperience": [],
    "whyConsider": [
      "400-bed quaternary-care hospital with 108 ICU beds.",
      "Major multiorgan transplant centre.",
      "Strong liver, heart, kidney and BMT programmes.",
      "500+ robotic surgeries cited by Fortis pages.",
      "Seven consecutive JCI accreditations cited by Fortis."
    ],
    "internationalServices": [
      "Fortis Mulund operates a dedicated 24x7 International Patient Unit. Published information also lists translation, document legalisation, medical travel insurance, insurance coordination, record transfer, online consultations and rehabilitation."
    ],
    "infrastructure": [],
    "technology": [],
    "accreditation": [],
    "pricing": [],
    "insurance": [],
    "rehab": [],
    "address": "Mulund-Goregaon Link Road, Mulund West, Mumbai, Maharashtra 400078",
    "phone": null,
    "mvi": {
      "score": 92.7,
      "label": null,
      "breakdown": [
        {
          "category": "Clinical Outcomes & Success Rates",
          "weight": "20%",
          "score": "91/100"
        },
        {
          "category": "Surgeon & Specialist Credentials",
          "weight": "15%",
          "score": "94/100"
        },
        {
          "category": "International Patient Services",
          "weight": "15%",
          "score": "96/100"
        },
        {
          "category": "Accreditation Standing",
          "weight": "10%",
          "score": "96/100"
        },
        {
          "category": "Infrastructure & Technology",
          "weight": "10%",
          "score": "95/100"
        },
        {
          "category": "Pricing Transparency & Stability",
          "weight": "10%",
          "score": "86/100"
        },
        {
          "category": "Location & Accessibility",
          "weight": "5%",
          "score": "88/100"
        },
        {
          "category": "Patient Testimonials & Reviews",
          "weight": "5%",
          "score": "91/100"
        },
        {
          "category": "Aftercare & Rehabilitation",
          "weight": "5%",
          "score": "92/100"
        },
        {
          "category": "Insurance & Payment Support",
          "weight": "5%",
          "score": "94/100"
        }
      ],
      "notes": [
        "Preliminary Mediserve desk assessment based on publicly available institutional information. Procedure-specific outcomes, consultant case volumes and commercial terms should be verified before referral."
      ]
    },
    "rightForYou": "Especially suitable for complex cardiac cases, transplantation, BMT, oncology and robotic surgery.",
    "recommendation": "Mediserve would rank Fortis Mulund among the strongest Mumbai options for transplant medicine, cardiac surgery, oncology, BMT and complex surgical cases.",
    "mediserveView": [
      "Mediserve would rank Fortis Mulund among the strongest Mumbai options for transplant medicine, cardiac surgery, oncology, BMT and complex surgical cases."
    ],
    "sources": [
      "https://www.fortishealthcare.com/international-patients/hospitals/fortis-hospital-mulund-mumbai",
      "https://www.fortishealthcare.com/location/fortis-hospital-mulund-mumbai"
    ]
  },
  "Fortis Hospital, Vasant Kunj": {
    "title": "Fortis Hospital, Vasant Kunj",
    "code": null,
    "subtitle": "Multispecialty Tertiary-Care Hospital",
    "intro": "South Delhi | 24×7 Emergency | NABH Accredited | Major Multispecialty Services",
    "overview": [
      "Fortis Hospital, Vasant Kunj is a multispecialty hospital in South Delhi offering tertiary and super-speciality care across major medical disciplines. The hospital is positioned as a comprehensive healthcare facility with strengths in cardiology, neurosciences, oncology, orthopaedics, gastroenterology, renal sciences, urology, minimal-access surgery and critical care."
    ],
    "highlights": [
      "Multispecialty tertiary-care hospital",
      "24×7 emergency and critical-care services",
      "NABH accredited hospital",
      "Major clinical programmes in cardiac sciences, cancer care, neurosciences, orthopaedics, renal/urology and GI care",
      "Strong accessibility for South Delhi and airport-side patients"
    ],
    "highlightPairs": [
      {
        "label": "Location",
        "value": "Vasant Kunj, South Delhi"
      }
    ],
    "specialtyGroups": [
      {
        "category": "Cardiac Sciences",
        "items": [
          "Interventional Cardiology",
          "Angioplasty",
          "Angiography",
          "Cardiac Surgery",
          "CABG",
          "Valve Surgery",
          "Electrophysiology",
          "Heart Failure Care"
        ]
      },
      {
        "category": "Oncology",
        "items": [
          "Medical Oncology",
          "Surgical Oncology",
          "Radiation Oncology",
          "Breast Cancer",
          "GI Cancer",
          "Head & Neck Cancer",
          "Urological Oncology",
          "Haemato-Oncology"
        ]
      },
      {
        "category": "Neurosciences",
        "items": [
          "Neurology",
          "Neurosurgery",
          "Stroke Care",
          "Brain and Spine Surgery",
          "Neurorehabilitation"
        ]
      },
      {
        "category": "Orthopaedics",
        "items": [
          "Joint Replacement",
          "Knee and Hip Replacement",
          "Arthroscopy",
          "Sports Medicine",
          "Spine Surgery",
          "Trauma"
        ]
      },
      {
        "category": "Gastroenterology",
        "items": [
          "Medical Gastroenterology",
          "Endoscopy",
          "GI Surgery",
          "Hepatology",
          "Hepatobiliary Care",
          "Bariatric Surgery"
        ]
      },
      {
        "category": "Renal & Urology",
        "items": [
          "Nephrology",
          "Dialysis",
          "Kidney Care",
          "Urology",
          "Uro-Oncology",
          "Endourology"
        ]
      },
      {
        "category": "Other Major Specialties",
        "items": [
          "Pulmonology",
          "ENT",
          "Obstetrics & Gynaecology",
          "Paediatrics",
          "General Surgery",
          "Minimal Access Surgery",
          "Endocrinology",
          "Internal Medicine",
          "Ophthalmology",
          "Dermatology",
          "Plastic & Reconstructive Surgery",
          "Critical Care",
          "Emergency Medicine",
          "Rehabilitation",
          "Radiology & Imaging"
        ]
      }
    ],
    "clinicalExperience": [
      "Fortis Vasant Kunj provides broad tertiary and super-speciality care with multidisciplinary teams across cardiac sciences, oncology, neurosciences, orthopaedics, GI, renal/urology and other major specialties. The hospital is suited to patients requiring coordinated multispecialty diagnosis and treatment in South Delhi.",
      "For complex procedures, Mediserve recommends selecting the treating specialist based on procedure-specific expertise, case volume and the patient's exact diagnosis."
    ],
    "whyConsider": [],
    "internationalServices": [
      "Fortis provides support for international patients seeking treatment in India, including medical coordination and assistance with appointments and practical arrangements. Overseas cases can be reviewed before travel to identify an appropriate specialist and treatment plan."
    ],
    "infrastructure": [
      "Multispecialty inpatient and critical-care infrastructure",
      "24×7 emergency services",
      "Advanced diagnostic imaging and laboratory services",
      "Cardiac intervention and surgical facilities",
      "Oncology treatment infrastructure",
      "Advanced neurosciences and spine services",
      "Renal, dialysis and urology facilities",
      "Minimal-access and laparoscopic surgical capability",
      "Physiotherapy and rehabilitation support"
    ],
    "technology": [],
    "accreditation": [
      "NABH accredited hospital",
      "Part of the Fortis Healthcare network, which operates a broad national hospital and specialty network."
    ],
    "pricing": [
      "Treatment estimates are based on diagnosis, reports, specialist assessment and the proposed treatment pathway. Mediserve can request an estimated cost before travel and help the patient understand the likely treatment and hospital-stay requirements.",
      "Actual costs vary according to procedure, specialist, room category, medicines, investigations, implants and length of stay."
    ],
    "insurance": [
      "Insurance and TPA coordination is available subject to current empanelment and insurer approval. Patients should confirm coverage, exclusions, cashless eligibility and pre-authorisation before admission. Payment options should be confirmed with the hospital for the specific case."
    ],
    "rehab": [
      "Post-operative and condition-specific rehabilitation may include physiotherapy, orthopaedic rehabilitation, neurological recovery and other supportive services. Follow-up care can be coordinated after discharge, including remote consultation where clinically appropriate."
    ],
    "address": "Fortis Hospital, Vasant Kunj\nSector B, Pocket 1, Aruna Asaf Ali Marg,\nVasant Kunj, New Delhi – 110070, India\nThe hospital is conveniently located in South Delhi and is particularly accessible for patients arriving through Indira Gandhi International Airport.",
    "phone": null,
    "mvi": {
      "score": 90.0,
      "label": "Excellent",
      "breakdown": [
        {
          "category": "Clinical Outcomes & Success Rates",
          "weight": "",
          "score": "18/20\nSpecialist Credentials & Expertise: 14/15\nInternational Patient Services: 13/15\nAccreditation Standing: 9/10\nInfrastructure & Technology: 8.5/10\nPricing Transparency & Stability: 8/10\nLocation & Accessibility: 5/5\nPatient Experience: 4.5/5\nAftercare & Rehabilitation: 4.5/5\nInsurance & Payment Support: 5/5"
        }
      ],
      "notes": []
    },
    "rightForYou": "",
    "recommendation": "",
    "mediserveView": [
      "Fortis Vasant Kunj is a useful South Delhi option within the Mediserve network, particularly for patients who value proximity to the airport and access to a broad tertiary-care platform. It can be considered for cardiac care, oncology, neurosciences, orthopaedics, GI, renal/urology and selected surgical cases.",
      "Mediserve Recommendation: Particularly worth considering for multispecialty care, oncology, cardiac sciences, neurosciences, orthopaedics, gastroenterology and renal/urological treatment."
    ],
    "sources": []
  },
  "Fortis La Femme, Greater Kailash II": {
    "title": "Fortis La Femme, Greater Kailash II, New Delhi",
    "code": "MSI-Del-004",
    "subtitle": "A boutique women-focused hospital designed around personalised maternity, fertility and women’s health care.",
    "intro": "",
    "overview": [
      "Fortis La Femme, Greater Kailash II, is a boutique multispecialty hospital focused on women’s healthcare. Fortis currently describes the facility as a 36-bed hospital with services spanning obstetrics, gynaecology, fertility and IVF, Level III neonatology, minimally invasive surgery, breast and gynaecological oncology, foetal medicine and related women’s health disciplines. Its focused model makes it particularly relevant for maternity, fertility, neonatal and women’s surgical care."
    ],
    "highlights": [
      "36 beds",
      "Boutique women-focused hospital",
      "Level III NICU",
      "Fertility and IVF services",
      "Minimal-access surgery",
      "Breast and gynaecological oncology"
    ],
    "highlightPairs": [],
    "specialtyGroups": [
      {
        "category": "Key Specialties & Treatments",
        "items": [
          "Obstetrics including painless labour and high-risk pregnancy",
          "Gynaecology and minimally invasive laparoscopic/hysteroscopic surgery",
          "Fertility and IVF",
          "Foetal medicine",
          "Level III neonatology and newborn care",
          "Breast and gynaecological onco-surgery",
          "General/minimal-access surgery",
          "Endocrinology and internal medicine",
          "ENT",
          "Clinical nutrition",
          "Selected orthopaedic, paediatric and allied services"
        ]
      }
    ],
    "clinicalExperience": [],
    "whyConsider": [],
    "internationalServices": [
      "International patients can access Fortis Healthcare’s wider international-patient coordination infrastructure, while La Femme provides specialist access within its focused women’s-health environment. Mediserve can coordinate medical records, specialist appointments, visa, airport transfer, accommodation and post-treatment support."
    ],
    "infrastructure": [],
    "technology": [],
    "accreditation": [],
    "pricing": [],
    "insurance": [],
    "rehab": [],
    "address": "S-549, Greater Kailash II, Alaknanda, New Delhi, Delhi 110048",
    "phone": null,
    "mvi": {
      "score": 90.6,
      "label": null,
      "breakdown": [
        {
          "category": "Clinical Outcomes & Success Rates",
          "weight": "20%",
          "score": "88/100"
        },
        {
          "category": "Surgeon & Specialist Credentials",
          "weight": "15%",
          "score": "92/100"
        },
        {
          "category": "International Patient Services",
          "weight": "15%",
          "score": "94/100"
        },
        {
          "category": "Accreditation Standing",
          "weight": "10%",
          "score": "91/100"
        },
        {
          "category": "Infrastructure & Technology",
          "weight": "10%",
          "score": "88/100"
        },
        {
          "category": "Pricing Transparency & Stability",
          "weight": "10%",
          "score": "88/100"
        },
        {
          "category": "Location & Accessibility",
          "weight": "5%",
          "score": "96/100"
        },
        {
          "category": "Patient Testimonials & Reviews",
          "weight": "5%",
          "score": "91/100"
        },
        {
          "category": "Aftercare & Rehabilitation",
          "weight": "5%",
          "score": "93/100"
        },
        {
          "category": "Insurance & Payment Support",
          "weight": "5%",
          "score": "88/100"
        }
      ],
      "notes": [
        "Important: The MVI is a preliminary Mediserve India desk assessment based on publicly available hospital information and Mediserve’s selection framework. It is not an independently audited clinical ranking and should not be interpreted as a guarantee of outcomes."
      ]
    },
    "rightForYou": "Best suited to women seeking maternity, high-risk obstetric, fertility/IVF, gynaecological surgery, neonatal or breast/gynaecological oncology care. It is not intended as a substitute for a full-spectrum quaternary hospital for unrelated complex adult conditions.",
    "recommendation": "A specialist Mediserve recommendation for women’s health, particularly IVF/fertility, high-risk obstetrics, gynaecological surgery, neonatal care and selected women’s oncology cases.",
    "mediserveView": [
      "La Femme’s advantage is focus rather than scale. Patients receive a more specialised women-centred environment, while Fortis provides access to a wider healthcare network when cross-referral is needed."
    ],
    "sources": [
      "https://www.fortishealthcare.com/specialities/hospital/support-specialties-1/fortis-la-femme-greater-kailash-ii-new-delhi",
      "https://www.fortishealthcare.com/specialities/hospital/location/hospital/mental-health-and-behavioural-sciences-26/new-delhi/fortis-la-femme-greater-kailash-ii-new-delhi",
      "https://www.fortishealthcare.com/doctors/dr-mala-arora-13401"
    ]
  },
  "Fortis Memorial Research Institute": {
    "title": "Fortis Memorial Research Institute, Gurugram",
    "code": null,
    "subtitle": "Quaternary-Care Multispecialty Hospital",
    "intro": "330 Beds | 107 ICU Beds | 15 Operation Theatres | JCI & NABH Accredited",
    "overview": [
      "Fortis Memorial Research Institute (FMRI), Gurugram is a quaternary-care multispecialty hospital and one of the most important Fortis facilities in the Delhi-NCR region. Current Fortis pages report 330 hospital beds, 15 operation theatres, 107 ICU beds and 24×7 emergency services. Its Centres of Excellence span robotic surgery, oncology, cardiac sciences, kidney and liver transplantation, haematology and bone marrow transplantation, gastroenterology, neurosciences, urology, orthopaedics and paediatrics."
    ],
    "highlights": [
      "330 hospital beds",
      "15 operation theatres",
      "107 ICU beds",
      "24×7 emergency services",
      "JCI & NABH accredited hospital",
      "11-acre campus",
      "Advanced quaternary-care multispecialty platform",
      "Major Centres of Excellence across cancer, cardiac, transplant, neurosciences, GI, robotic surgery and orthopaedics"
    ],
    "highlightPairs": [],
    "specialtyGroups": [
      {
        "category": "Oncology",
        "items": [
          "Medical Oncology",
          "Surgical Oncology",
          "Radiation Oncology",
          "Gynae Oncology",
          "Haemato-Oncology",
          "Nuclear Medicine",
          "targeted and advanced cancer treatments"
        ]
      },
      {
        "category": "Cardiac Sciences",
        "items": [
          "Interventional Cardiology",
          "Cardiac Surgery",
          "Angioplasty",
          "CABG",
          "Valve Surgery",
          "Electrophysiology",
          "Heart Failure Care"
        ]
      },
      {
        "category": "Transplantation",
        "items": [
          "Kidney Transplant",
          "Liver Transplant",
          "Bone Marrow Transplant",
          "Haematology and Haemato-Oncology"
        ]
      },
      {
        "category": "Neurosciences & Spine",
        "items": [
          "Neurology",
          "Neurosurgery",
          "Stroke Care",
          "Brain Tumour Surgery",
          "Neurovascular Care",
          "Spine Surgery"
        ]
      },
      {
        "category": "Orthopaedics",
        "items": [
          "Joint Replacement",
          "Sports Medicine",
          "Arthroscopy",
          "Trauma",
          "Spine",
          "Complex Orthopaedic Surgery"
        ]
      },
      {
        "category": "Gastroenterology & GI Surgery",
        "items": [
          "Medical and Surgical Gastroenterology",
          "GI Oncology",
          "Hepatobiliary Surgery",
          "Endoscopy",
          "Bariatric and Minimal Access Surgery"
        ]
      },
      {
        "category": "Urology",
        "items": [
          "Urology",
          "Uro-Oncology",
          "Robotic Urology",
          "Kidney and urinary tract surgery"
        ]
      },
      {
        "category": "Other Major Specialties",
        "items": [
          "Paediatrics",
          "Pulmonology",
          "ENT",
          "Nephrology",
          "Obstetrics & Gynaecology",
          "IVF",
          "General Surgery",
          "Robotic Surgery",
          "Minimal Access Surgery",
          "Critical Care",
          "Emergency Medicine",
          "Rehabilitation",
          "Radiology & Imaging"
        ]
      }
    ],
    "clinicalExperience": [
      "FMRI has advanced Centres of Excellence in robotic surgery, oncology, cardiac and cardiac surgery, kidney and liver transplantation, haematology and bone marrow transplantation, gastroenterology and GI surgery, neurology, neuro and spine surgery, urology and robotic surgery, orthopaedics, joint replacement and sports medicine, minimal access and bariatric surgery, and paediatrics.",
      "The hospital's current specialist roster includes senior clinicians across cardiac sciences, GI surgery, oncology, urology, gastroenterology, neurosurgery and other major disciplines."
    ],
    "whyConsider": [],
    "internationalServices": [
      "Fortis Memorial Research Institute provides dedicated international-patient coordination, helping overseas patients with medical appointments, case coordination and practical arrangements during their treatment journey. International cases can be reviewed before travel to identify an appropriate specialist and treatment pathway."
    ],
    "infrastructure": [
      "330 hospital beds",
      "107 ICU beds",
      "15 operation theatres",
      "25 emergency beds reported in Fortis facility information",
      "Robotic Surgery Centre",
      "Advanced oncology and radiation oncology infrastructure",
      "Advanced cardiac and cardiac surgery facilities",
      "Kidney and liver transplant infrastructure",
      "Bone marrow transplant and haemato-oncology facilities",
      "Advanced neurosciences and neurovascular services",
      "Advanced GI, urology, orthopaedic and minimal-access surgical technology"
    ],
    "technology": [],
    "accreditation": [
      "JCI accredited",
      "NABH accredited",
      "Fortis identifies FMRI as a quaternary-care multispecialty hospital with advanced Centres of Excellence."
    ],
    "pricing": [
      "Treatment estimates are prepared after review of diagnosis, reports, specialist assessment and proposed treatment. Mediserve can coordinate a pre-travel case review and request an estimated treatment cost before travel.",
      "Actual costs vary by diagnosis, procedure, specialist, room category, medicines, implants, investigations and length of stay."
    ],
    "insurance": [
      "Insurance and TPA support is available subject to current empanelment, policy conditions and pre-authorisation. Patients should verify coverage, exclusions and cashless eligibility before admission. Payment channels should be confirmed with the hospital for the specific case."
    ],
    "rehab": [
      "FMRI provides multidisciplinary rehabilitation and post-treatment follow-up across neurological, orthopaedic, cardiac and other conditions. Ongoing specialist follow-up can be coordinated after discharge, including remote consultation where clinically appropriate."
    ],
    "address": "Fortis Memorial Research Institute (FMRI)\nSector 44, Opposite HUDA City Centre,\nGurugram, Haryana – 122002, India\nThe hospital is centrally positioned in Gurugram and is a major tertiary/quaternary referral centre for Delhi-NCR.",
    "phone": null,
    "mvi": {
      "score": 94.0,
      "label": "Excellent",
      "breakdown": [
        {
          "category": "Clinical Outcomes & Success Rates",
          "weight": "",
          "score": "19/20\nSpecialist Credentials & Expertise: 14.5/15\nInternational Patient Services: 14/15\nAccreditation Standing: 9.5/10\nInfrastructure & Technology: 9.5/10\nPricing Transparency & Stability: 8/10\nLocation & Accessibility: 4.5/5\nPatient Experience: 4.5/5\nAftercare & Rehabilitation: 4.5/5\nInsurance & Payment Support: 5/5"
        }
      ],
      "notes": []
    },
    "rightForYou": "",
    "recommendation": "",
    "mediserveView": [
      "FMRI is one of the strongest Fortis facilities in the Delhi-NCR region for complex multispecialty and quaternary care. Its combination of 330 beds, 107 ICU beds, 15 OTs, JCI/NABH accreditation and broad Centres of Excellence makes it particularly valuable for patients needing multidisciplinary treatment.",
      "Mediserve Recommendation: Particularly worth considering for oncology, cardiac care, kidney/liver transplantation, bone marrow transplantation, neurosciences, gastroenterology, urology, orthopaedics and advanced robotic/minimally invasive surgery."
    ],
    "sources": []
  },
  "Gleneagles Global Health City, Chennai": {
    "title": "Gleneagles Global Health City, Chennai",
    "code": null,
    "subtitle": "Quaternary Care Multispecialty Hospital",
    "intro": "200 Operational Beds | 15 Operation Theatres | 3 Tesla MRI | Da Vinci Xi Robotic Surgery | 24×7 Emergency & Cath Lab",
    "overview": [
      "Gleneagles Global Health City, Chennai, located in Perumbakkam–Sholinganallur, is a quaternary-care multispecialty hospital and a major centre for complex transplantation and advanced surgical care. The hospital combines multispecialty services with particular strength in liver, kidney, heart and lung transplantation, oncology, cardiac sciences, neurosciences, gastroenterology, orthopaedics and minimally invasive and robotic surgery. Its international-patient programme supports patients travelling to India for complex medical treatment."
    ],
    "highlights": [],
    "highlightPairs": [
      {
        "label": "Established",
        "value": "Part of the Global Hospitals network with a long-standing transplant and multispecialty care programme"
      },
      {
        "label": "Location",
        "value": "Perumbakkam, Sholinganallur, Chennai, Tamil Nadu"
      },
      {
        "label": "Hospital Type",
        "value": "Private Quaternary-Care Multispecialty Hospital"
      },
      {
        "label": "Operational Beds",
        "value": "200"
      },
      {
        "label": "Operation Theatres",
        "value": "15"
      },
      {
        "label": "MRI",
        "value": "3 Tesla"
      },
      {
        "label": "Robotic Surgery",
        "value": "Da Vinci Xi"
      },
      {
        "label": "Emergency Medicine",
        "value": "24×7"
      },
      {
        "label": "Cath Lab",
        "value": "24×7"
      },
      {
        "label": "International Patient Services",
        "value": "Dedicated support for overseas patients"
      },
      {
        "label": "Key clinical focus",
        "value": "Multi-organ transplantation, oncology, cardiac sciences, neurosciences and advanced surgery"
      }
    ],
    "specialtyGroups": [
      {
        "category": "Transplantation",
        "items": [
          "Liver Transplant",
          "Kidney Transplant",
          "Heart Transplant",
          "Lung Transplant",
          "Bone Marrow Transplant",
          "Multi-Organ Transplantation",
          "Paediatric Organ Transplantation",
          "Hand Transplant",
          "Uterine Transplant"
        ]
      },
      {
        "category": "Cardiac Sciences",
        "items": [
          "Cardiology",
          "Interventional Cardiology",
          "Cardiothoracic & Vascular Surgery",
          "Electrophysiology",
          "Heart Failure Care",
          "Heart Transplantation",
          "Paediatric Cardiology and Cardiac Surgery"
        ]
      },
      {
        "category": "Oncology",
        "items": [
          "Medical Oncology",
          "Surgical Oncology",
          "Radiation Oncology",
          "Haemato-Oncology",
          "Bone Marrow Transplantation",
          "HIPEC",
          "Interventional Oncology",
          "Comprehensive Cancer Care"
        ]
      },
      {
        "category": "Gastroenterology & Liver Care",
        "items": [
          "Gastroenterology",
          "Hepatology",
          "Hepato-Pancreato-Biliary Surgery",
          "Liver Surgery",
          "Liver Transplantation",
          "Bariatric Surgery"
        ]
      },
      {
        "category": "Neurosciences",
        "items": [
          "Neurology",
          "Neurosurgery",
          "Stroke Care",
          "Epilepsy",
          "Neurocritical Care",
          "Spine & Neurosurgery"
        ]
      },
      {
        "category": "Orthopaedics",
        "items": [
          "Joint Replacement",
          "Knee Replacement",
          "Hip Replacement",
          "Spine Surgery",
          "Sports Medicine",
          "Trauma & Complex Orthopaedics"
        ]
      },
      {
        "category": "Robotic & Minimally Invasive Surgery",
        "items": [
          "Robotic Gynaecology",
          "Robotic Oncology",
          "Robotic Urology",
          "Robotic Prostate Surgery",
          "Robotic Cardiothoracic Surgery",
          "Robotic Gastrointestinal Surgery",
          "Robotic Hepatobiliary Surgery",
          "Advanced Minimal-Access Surgery"
        ]
      },
      {
        "category": "Other Major Specialties",
        "items": [
          "Nephrology",
          "Urology",
          "Critical Care",
          "Pulmonology",
          "General & Minimal Access Surgery",
          "Interventional Radiology",
          "Nuclear Medicine",
          "Endocrinology",
          "Diabetology",
          "Rheumatology",
          "Dermatology & Cosmetology",
          "ENT & Head & Neck Surgery",
          "Ophthalmology",
          "Dental Sciences",
          "Plastic & Reconstructive Surgery",
          "Cranio-Maxillofacial Surgery",
          "Obstetrics & Gynaecology",
          "IVF & Fertility Medicine",
          "Paediatrics",
          "Paediatric Surgery",
          "Rehabilitation Medicine",
          "Emergency Medicine",
          "Anaesthesiology",
          "Pain Medicine",
          "Integrative Medicine"
        ]
      }
    ],
    "clinicalExperience": [
      "Gleneagles Global Health City has developed a strong clinical reputation in complex organ transplantation and advanced surgery.",
      "Key areas of reported clinical expertise include:",
      "Liver transplantation, including adult and paediatric programmes",
      "Kidney transplantation and complex renal transplant care",
      "Heart and lung transplantation",
      "Multi-organ transplantation",
      "Bone marrow transplantation",
      "Paediatric combined organ transplantation",
      "Advanced oncology including HIPEC and interventional oncology",
      "Robotic and minimally invasive surgery",
      "Complex cardiac and cardiothoracic procedures",
      "Advanced neurosciences and neurosurgery",
      "Complex orthopaedic and reconstructive procedures",
      "The hospital has also reported pioneering procedures including successful paediatric combined liver-kidney transplantation and India's first successful paediatric combined living-donor liver and kidney transplant for a rare genetic liver disorder.",
      "Procedure volumes and achievements are hospital-reported and should not be interpreted as guaranteed treatment outcomes."
    ],
    "whyConsider": [],
    "internationalServices": [
      "Gleneagles Global Health City provides dedicated support for international patients, helping coordinate medical care, travel and the hospital experience. Its international patient team assists with medical coordination, interpreters, visa support and accommodation arrangements throughout the treatment journey."
    ],
    "infrastructure": [
      "200 operational beds",
      "15 operation theatres",
      "24×7 emergency medicine",
      "24×7 Cath Lab",
      "Dedicated critical-care and transplant facilities",
      "Advanced intensive-care infrastructure",
      "Advanced diagnostic and imaging services",
      "Dedicated transplant and oncology facilities"
    ],
    "technology": [
      "Da Vinci Xi robotic surgical system",
      "3 Tesla MRI",
      "128-slice CT",
      "PET-CT and nuclear medicine",
      "Advanced interventional radiology",
      "Modern cardiac catheterisation facilities",
      "Advanced radiation oncology technology",
      "Robotic and minimally invasive surgical platforms",
      "Advanced transplant and critical-care technology",
      "Hyperbaric Oxygen Therapy (HBOT)"
    ],
    "accreditation": [
      "NABH accreditation — Gleneagles Global Health City has historically been accredited under the National Accreditation Board for Hospitals & Healthcare Providers",
      "NABL accreditation — laboratory and diagnostic quality systems",
      "NABB / blood-bank accreditation has been associated with the institution",
      "The hospital is part of the Gleneagles Hospitals network under IHH Healthcare",
      "The current hospital website identifies NABH/NABL accreditation among its quality credentials. Specific certificate numbers and current validity dates should be re-verified with the hospital/NABH before final website publication."
    ],
    "pricing": [
      "Gleneagles provides treatment planning and cost estimates based on the patient's medical records, diagnosis, specialist assessment and proposed treatment.",
      "Treatment estimates can be requested before travel",
      "International patient coordination for treatment planning",
      "Financial and admission assistance",
      "Payment through accepted cash, cards and online/bank-transfer methods",
      "Treatment costs vary according to diagnosis, procedure, specialist, room category, length of stay and clinical requirements",
      "Mediserve can help obtain and explain an estimated treatment cost before the patient travels to India."
    ],
    "insurance": [
      "Gleneagles accepts health insurance from various providers and provides support for claim processing and coordination. International patients should confirm insurer eligibility, cashless availability and pre-authorisation requirements before treatment. Payment options include cash, credit/debit cards, mobile wallets and online bank transfers, subject to hospital policy."
    ],
    "rehab": [
      "The hospital provides rehabilitation and post-treatment follow-up services as part of its broader multidisciplinary care. Rehabilitation support includes physiotherapy, physical medicine and rehabilitation, speech and language therapy and other allied services appropriate to the patient's condition. Follow-up care can be coordinated after discharge, including for international patients where clinically appropriate."
    ],
    "address": "Gleneagles Global Health City\n439, Cheran Nagar,\nPerumbakkam – Sholinganallur,\nChennai – 600100,\nTamil Nadu, India\nThe hospital is located in South Chennai and is accessible from Chennai International Airport and major residential and commercial areas of the city.",
    "phone": null,
    "mvi": {
      "score": 91.0,
      "label": "Excellent",
      "breakdown": [
        {
          "category": "Clinical Outcomes & Success Rates",
          "weight": "",
          "score": "18.5/20\nSpecialist Credentials & Expertise: 14/15\nInternational Patient Services: 13.5/15\nAccreditation Standing: 8.5/10\nInfrastructure & Technology: 9.5/10\nPricing Transparency & Stability: 7.5/10\nLocation & Accessibility: 4/5\nPatient Experience: 4/5\nAftercare & Rehabilitation: 4.5/5\nInsurance & Payment Support: 4.5/5"
        }
      ],
      "notes": [
        "The Mediserve Verified Index™ assessment is based on available evidence and is subject to periodic review. Accreditation validity, clinical volumes and hospital-reported achievements should be re-verified periodically."
      ]
    },
    "rightForYou": "",
    "recommendation": "",
    "mediserveView": [
      "Gleneagles Global Health City is particularly notable for its depth in multi-organ transplantation, complex hepatobiliary and liver care, cardiac and cardiothoracic services, oncology, neurosciences and advanced robotic surgery.",
      "Its combination of transplant expertise, quaternary-care infrastructure, advanced technology and international-patient support makes it a strong option for appropriately selected complex cases.",
      "Mediserve particularly considers Gleneagles Global Health City for liver and kidney transplantation, heart and lung transplantation, complex oncology including HIPEC, advanced cardiac care, neurosciences, robotic surgery and selected complex orthopaedic and surgical cases."
    ],
    "sources": []
  },
  "Indraprastha Apollo Hospitals": {
    "title": "Indraprastha Apollo Hospitals, New Delhi",
    "code": "MSI-Del-001",
    "subtitle": "A flagship tertiary and quaternary-care destination for complex treatment in Delhi NCR.",
    "intro": "",
    "overview": [
      "Indraprastha Apollo Hospitals is a major multispecialty hospital in New Delhi, established in 1996. Apollo's current international-patient profile describes the Delhi facility as a 700+ bed hospital with broad specialty coverage and a long record of caring for patients from India and overseas. Its scale, specialist depth, advanced diagnostics and transplant, oncology, cardiac and neurosciences capabilities make it one of the strongest options in Delhi for complex cases."
    ],
    "highlights": [
      "700+ beds",
      "Established 1996",
      "55+ specialties listed across the Delhi network",
      "JCI accreditation history cited by Apollo",
      "Major tertiary and quaternary-care services"
    ],
    "highlightPairs": [],
    "specialtyGroups": [
      {
        "category": "Key Specialties & Treatments",
        "items": [
          "Cardiac Sciences & Cardiac Surgery",
          "Oncology and comprehensive cancer care",
          "Neurosciences, neurosurgery and stroke care",
          "Organ transplantation including liver, kidney and other advanced transplant pathways",
          "Orthopaedics, joint replacement and spine",
          "Gastroenterology and hepatobiliary sciences",
          "Nephrology and urology",
          "Pulmonology and critical care",
          "Paediatrics and neonatology",
          "Bariatric and minimally invasive surgery",
          "Women’s health and fertility",
          "Advanced diagnostics and preventive health"
        ]
      }
    ],
    "clinicalExperience": [],
    "whyConsider": [],
    "internationalServices": [
      "Apollo’s international patient pathway supports medical opinions, treatment planning, cost guidance, visa invitation, travel coordination and follow-up. Its international-patient team is designed to coordinate the journey before travel, during treatment and after the patient returns home."
    ],
    "infrastructure": [],
    "technology": [],
    "accreditation": [],
    "pricing": [],
    "insurance": [],
    "rehab": [],
    "address": "Sarita Vihar, Jasola, New Delhi, Delhi 110076",
    "phone": null,
    "mvi": {
      "score": 95.8,
      "label": null,
      "breakdown": [
        {
          "category": "Clinical Outcomes & Success Rates",
          "weight": "20%",
          "score": "96/100"
        },
        {
          "category": "Surgeon & Specialist Credentials",
          "weight": "15%",
          "score": "97/100"
        },
        {
          "category": "International Patient Services",
          "weight": "15%",
          "score": "98/100"
        },
        {
          "category": "Accreditation Standing",
          "weight": "10%",
          "score": "97/100"
        },
        {
          "category": "Infrastructure & Technology",
          "weight": "10%",
          "score": "98/100"
        },
        {
          "category": "Pricing Transparency & Stability",
          "weight": "10%",
          "score": "88/100"
        },
        {
          "category": "Location & Accessibility",
          "weight": "5%",
          "score": "94/100"
        },
        {
          "category": "Patient Testimonials & Reviews",
          "weight": "5%",
          "score": "94/100"
        },
        {
          "category": "Aftercare & Rehabilitation",
          "weight": "5%",
          "score": "96/100"
        },
        {
          "category": "Insurance & Payment Support",
          "weight": "5%",
          "score": "96/100"
        }
      ],
      "notes": [
        "Important: The MVI is a preliminary Mediserve India desk assessment based on publicly available hospital information and Mediserve’s selection framework. It is not an independently audited clinical ranking and should not be interpreted as a guarantee of outcomes."
      ]
    },
    "rightForYou": "Best suited to patients seeking high-end tertiary/quaternary care, particularly complex cardiac, oncology, transplant, neurosciences, orthopaedic and multispecialty cases where several disciplines may need to work together.",
    "recommendation": "A first-tier Mediserve option for complex and high-acuity cases in Delhi. Particularly strong when the case requires multidisciplinary expertise, advanced technology or transplant-level infrastructure.",
    "mediserveView": [
      "Apollo combines scale, specialist depth and international-patient experience. Its main advantage for a medical-travel patient is the breadth of clinical capability available within one large institution."
    ],
    "sources": [
      "https://www.apollohospitals.com/international-patient-services/hospital/delhi",
      "https://www.apollohospitals.com/delhi",
      "https://www.apollohospitals.com/international-patient-services/plan-your-visit"
    ]
  },
  "KIMS Hospitals, Secunderabad": {
    "title": "KIMS Hospitals, Secunderabad",
    "code": "MSI-Hyd-003",
    "subtitle": "A large flagship multispecialty hospital with strong tertiary-care and surgical capacity in Hyderabad.",
    "intro": "",
    "overview": [
      "KIMS Hospitals, Secunderabad is the flagship KIMS multispecialty hospital and became operational in 2004. KIMS currently describes the facility as having a 1,000-bed capacity, with 885 operational beds in the historical figure displayed on its official hospital page. The hospital is accredited by NABH and NABL and offers broad tertiary-care services, making it a strong option for cardiac, oncology, neurosciences, orthopaedics, transplant and critical-care cases."
    ],
    "highlights": [
      "1,000-bed capacity cited by KIMS",
      "885 operational beds in the figure displayed on the official hospital page",
      "Operational since 2004",
      "NABH and NABL accreditation cited by KIMS",
      "Flagship KIMS multispecialty hospital"
    ],
    "highlightPairs": [],
    "specialtyGroups": [
      {
        "category": "Key Specialties & Treatments",
        "items": [
          "Cardiac sciences and cardiothoracic surgery",
          "Oncology",
          "Neurosciences and neurosurgery",
          "Organ transplantation",
          "Nephrology and urology",
          "Gastroenterology and hepatobiliary sciences",
          "Orthopaedics and joint replacement",
          "Spine surgery",
          "Pulmonology and critical care",
          "Paediatrics",
          "Obstetrics and gynaecology",
          "Emergency and trauma",
          "Minimally invasive and robotic procedures"
        ]
      }
    ],
    "clinicalExperience": [],
    "whyConsider": [],
    "internationalServices": [
      "KIMS supports patients from across India and international markets through its specialist and hospital coordination infrastructure. For overseas patients, Mediserve can coordinate the medical-record review, specialist appointment, cost estimate, visa, airport transfer, accommodation and follow-up components around the hospital’s clinical pathway."
    ],
    "infrastructure": [],
    "technology": [],
    "accreditation": [],
    "pricing": [],
    "insurance": [],
    "rehab": [],
    "address": "1-8-31/1, Minister Road, Secunderabad, Telangana 500003",
    "phone": null,
    "mvi": {
      "score": 92.4,
      "label": null,
      "breakdown": [
        {
          "category": "Clinical Outcomes & Success Rates",
          "weight": "20%",
          "score": "92/100"
        },
        {
          "category": "Surgeon & Specialist Credentials",
          "weight": "15%",
          "score": "93/100"
        },
        {
          "category": "International Patient Services",
          "weight": "15%",
          "score": "92/100"
        },
        {
          "category": "Accreditation Standing",
          "weight": "10%",
          "score": "94/100"
        },
        {
          "category": "Infrastructure & Technology",
          "weight": "10%",
          "score": "95/100"
        },
        {
          "category": "Pricing Transparency & Stability",
          "weight": "10%",
          "score": "90/100"
        },
        {
          "category": "Location & Accessibility",
          "weight": "5%",
          "score": "94/100"
        },
        {
          "category": "Patient Testimonials & Reviews",
          "weight": "5%",
          "score": "91/100"
        },
        {
          "category": "Aftercare & Rehabilitation",
          "weight": "5%",
          "score": "92/100"
        },
        {
          "category": "Insurance & Payment Support",
          "weight": "5%",
          "score": "91/100"
        }
      ],
      "notes": [
        "Important: The MVI is a preliminary Mediserve India desk assessment based on publicly available hospital information and Mediserve’s selection framework. It is not an independently audited clinical ranking and should not be interpreted as a guarantee of outcomes."
      ]
    },
    "rightForYou": "A good fit for patients seeking large-hospital tertiary care in Hyderabad, especially cardiac, oncology, neuro, orthopaedic, renal and other complex surgical cases.",
    "recommendation": "A strong Mediserve core-network hospital. It should be considered alongside Apollo and Yashoda for complex cases, with final selection based on the specific doctor, procedure and programme-level expertise required.",
    "mediserveView": [
      "KIMS offers scale, established tertiary-care infrastructure and a broad specialist base. Its flagship Secunderabad location makes it a practical referral option for patients who need substantial inpatient and critical-care capacity."
    ],
    "sources": [
      "https://www.kimshospitals.com/secunderabad/",
      "https://www.kimshospitals.com/"
    ]
  },
  "Kokilaben Dhirubhai Ambani Hospital": {
    "title": "Kokilaben Dhirubhai Ambani Hospital, Mumbai",
    "code": null,
    "subtitle": "A 750+ bed quaternary-care hospital with a strong international-patient proposition",
    "intro": "Kokilaben Dhirubhai Ambani Hospital combines large-scale quaternary care, a full-time specialist model and deep capabilities in oncology, neurosciences, cardiac sciences, transplantation, robotic surgery and rehabilitation.",
    "overview": [
      "Established in 2009, Kokilaben Hospital reports 750+ inpatient beds, 180 critical-care beds, 22 operating theatres and 240+ consulting clinics. It also reports patients from 121+ nationalities and a mature international-patient programme."
    ],
    "highlights": [],
    "highlightPairs": [
      {
        "label": "Scale",
        "value": "750+ beds; 180 critical-care beds; 22 operating theatres"
      },
      {
        "label": "Key Strengths",
        "value": "Oncology, Neurosciences, Cardiac Sciences, Transplant, Robotic Surgery, Orthopaedics"
      },
      {
        "label": "International Services",
        "value": "Dedicated coordinator, interpreters, airport transfers, visa assistance and accommodation"
      }
    ],
    "specialtyGroups": [
      {
        "category": "Key Specialties & Treatments",
        "items": [
          "Cardiology and cardiothoracic surgery",
          "Medical, surgical and radiation oncology",
          "Neurology, neurosurgery, stroke and spine care",
          "Liver, kidney, bone marrow, heart and lung transplantation",
          "Orthopaedics, joint replacement, spine and sports medicine",
          "Robotic and minimally invasive surgery",
          "Gastroenterology, hepatology and hepatobiliary surgery",
          "Nephrology, dialysis, paediatrics, pulmonology and critical care"
        ]
      }
    ],
    "clinicalExperience": [],
    "whyConsider": [
      "Full-Time Specialist System supports dedicated specialist access.",
      "180 critical-care beds and 22 operating theatres support complex cases.",
      "Advanced robotic surgery, intraoperative MRI, radiosurgery and high-end imaging.",
      "Broad transplant programme covering liver, kidney, bone marrow, heart and lung.",
      "Dedicated international-patient infrastructure."
    ],
    "internationalServices": [
      "Kokilaben's international programme includes online consultations, complimentary report review, airport pickup/drop, patient coordinators, interpreters, visa assistance, room options and international cuisine."
    ],
    "infrastructure": [],
    "technology": [],
    "accreditation": [],
    "pricing": [],
    "insurance": [],
    "rehab": [],
    "address": "Rao Saheb Achutrao Patwardhan Marg, Four Bungalows, Andheri West, Mumbai, Maharashtra 400053",
    "phone": null,
    "mvi": {
      "score": 93.4,
      "label": null,
      "breakdown": [
        {
          "category": "Clinical Outcomes & Success Rates",
          "weight": "20%",
          "score": "91/100"
        },
        {
          "category": "Surgeon & Specialist Credentials",
          "weight": "15%",
          "score": "95/100"
        },
        {
          "category": "International Patient Services",
          "weight": "15%",
          "score": "97/100"
        },
        {
          "category": "Accreditation Standing",
          "weight": "10%",
          "score": "96/100"
        },
        {
          "category": "Infrastructure & Technology",
          "weight": "10%",
          "score": "97/100"
        },
        {
          "category": "Pricing Transparency & Stability",
          "weight": "10%",
          "score": "83/100"
        },
        {
          "category": "Location & Accessibility",
          "weight": "5%",
          "score": "94/100"
        },
        {
          "category": "Patient Testimonials & Reviews",
          "weight": "5%",
          "score": "93/100"
        },
        {
          "category": "Aftercare & Rehabilitation",
          "weight": "5%",
          "score": "95/100"
        },
        {
          "category": "Insurance & Payment Support",
          "weight": "5%",
          "score": "94/100"
        }
      ],
      "notes": [
        "Preliminary Mediserve desk assessment based on publicly available institutional information. Procedure-specific outcomes, consultant case volumes and commercial terms should be verified before referral."
      ]
    },
    "rightForYou": "Best suited to international patients requiring complex oncology, neurosurgery, cardiac care, transplantation, robotic surgery or multidisciplinary tertiary/quaternary treatment.",
    "recommendation": "Mediserve would place Kokilaben in the highest tier of the Mumbai shortlist, especially for oncology, neurosciences, cardiac sciences, transplant medicine and advanced robotic surgery.",
    "mediserveView": [
      "Mediserve would place Kokilaben in the highest tier of the Mumbai shortlist, especially for oncology, neurosciences, cardiac sciences, transplant medicine and advanced robotic surgery."
    ],
    "sources": [
      "https://www.kokilabenhospital.com/about/whykdah/salient_features.html",
      "https://www.kokilabenhospital.com/patients/internationalpatients/what_to_expect.html",
      "https://www.kokilabenhospital.com/patients/internationalpatients/international_amenities.html"
    ]
  },
  "Lilavati Hospital and Research Centre": {
    "title": "Lilavati Hospital & Research Centre, Mumbai",
    "code": null,
    "subtitle": "A premier tertiary-care institution with a strong international-patient desk in Bandra",
    "intro": "Lilavati Hospital is a prominent Mumbai tertiary-care institution with a broad 50-specialty platform and an established international-patient department, with strengths in cardiac care, oncology, orthopaedics, neurosciences and transplantation.",
    "overview": [
      "Lilavati began in 1997 and has grown to a 323-bed hospital with 300+ consultants and 12 operating theatres. Its international-patient programme highlights JCI, NABH and NABL accreditation, transparent estimates and support for visa, accommodation, insurance and travel coordination."
    ],
    "highlights": [],
    "highlightPairs": [
      {
        "label": "Scale",
        "value": "323 beds; 300+ consultants; 12 operating theatres"
      },
      {
        "label": "Key Strengths",
        "value": "Cardiology & Cardiac Surgery, Oncology, Orthopaedics & Spine, Neurosurgery, Liver & Kidney Transplants, IVF"
      },
      {
        "label": "International Services",
        "value": "Dedicated International Patient Department with estimates, visa, accommodation and insurance support"
      }
    ],
    "specialtyGroups": [
      {
        "category": "Key Specialties & Treatments",
        "items": [
          "Cardiology, interventional cardiology and cardiac surgery",
          "Medical and surgical oncology",
          "Orthopaedics, joint replacement and spine surgery",
          "Neurosurgery and neurosciences",
          "Liver and kidney transplantation",
          "Gastroenterology, nephrology and urology",
          "IVF and fertility care",
          "Paediatrics, critical care and advanced diagnostics"
        ]
      }
    ],
    "clinicalExperience": [],
    "whyConsider": [
      "Established Mumbai tertiary-care institution with 300+ consultants.",
      "50 specialties under one roof according to its international-patient page.",
      "JCI, NABH and NABL accreditation cited by the hospital.",
      "Dedicated international-patient department.",
      "Central Bandra location, about 11 km from Mumbai International Airport according to the hospital."
    ],
    "internationalServices": [
      "Lilavati's International Patient Department guides patients from medical opinion and cost estimate through appointments, treatment, visa documentation and follow-up. It also assists with accommodation and international insurance, and offers multiple room categories."
    ],
    "infrastructure": [],
    "technology": [],
    "accreditation": [],
    "pricing": [],
    "insurance": [],
    "rehab": [],
    "address": "A-791, Bandra Reclamation, Bandra West, Mumbai, Maharashtra 400050",
    "phone": null,
    "mvi": {
      "score": 92.3,
      "label": null,
      "breakdown": [
        {
          "category": "Clinical Outcomes & Success Rates",
          "weight": "20%",
          "score": "88/100"
        },
        {
          "category": "Surgeon & Specialist Credentials",
          "weight": "15%",
          "score": "93/100"
        },
        {
          "category": "International Patient Services",
          "weight": "15%",
          "score": "96/100"
        },
        {
          "category": "Accreditation Standing",
          "weight": "10%",
          "score": "96/100"
        },
        {
          "category": "Infrastructure & Technology",
          "weight": "10%",
          "score": "90/100"
        },
        {
          "category": "Pricing Transparency & Stability",
          "weight": "10%",
          "score": "92/100"
        },
        {
          "category": "Location & Accessibility",
          "weight": "5%",
          "score": "95/100"
        },
        {
          "category": "Patient Testimonials & Reviews",
          "weight": "5%",
          "score": "91/100"
        },
        {
          "category": "Aftercare & Rehabilitation",
          "weight": "5%",
          "score": "90/100"
        },
        {
          "category": "Insurance & Payment Support",
          "weight": "5%",
          "score": "96/100"
        }
      ],
      "notes": [
        "Preliminary Mediserve desk assessment based on publicly available institutional information. Procedure-specific outcomes, consultant case volumes and commercial terms should be verified before referral."
      ]
    },
    "rightForYou": "A strong fit for international patients seeking broad tertiary care, especially cardiac, oncology, neuro, orthopaedic, transplant and fertility services.",
    "recommendation": "Mediserve should retain Lilavati as a core Mumbai referral hospital, especially for cardiac care, oncology, neurosciences, orthopaedics and selected transplant cases.",
    "mediserveView": [
      "Mediserve should retain Lilavati as a core Mumbai referral hospital, especially for cardiac care, oncology, neurosciences, orthopaedics and selected transplant cases."
    ],
    "sources": [
      "https://www.lilavatihospital.com/patients-care/international-patients",
      "https://www.lilavatihospital.com/about-us/introduction",
      "https://www.lilavatihospital.com/patients-care/floor-directory"
    ]
  },
  "Manipal Hospital, Dwarka": {
    "title": "Manipal Hospital, Dwarka, New Delhi",
    "code": "MSI-Del-002",
    "subtitle": "A modern tertiary-care hospital combining Manipal’s national clinical network with a convenient West Delhi location.",
    "intro": "",
    "overview": [
      "Manipal Hospital Dwarka is a multi-super-specialty tertiary-care facility in Sector 6, Dwarka. The hospital's current Delhi profile describes 380 beds, 13 modular operating theatres and 118 critical-care beds, alongside advanced digital systems, telemedicine and 24x7 emergency and trauma services. It is particularly convenient for patients arriving through IGI Airport and serves patients from Delhi NCR as well as overseas markets."
    ],
    "highlights": [
      "380 beds",
      "118 critical-care beds",
      "13 modular operating theatres",
      "24x7 emergency and trauma services",
      "Part of Manipal Hospitals’ national network"
    ],
    "highlightPairs": [],
    "specialtyGroups": [
      {
        "category": "Key Specialties & Treatments",
        "items": [
          "Cardiology and cardiac surgery",
          "Oncology and cancer care",
          "Neurosciences and neurosurgery",
          "Orthopaedics, joint replacement and spine",
          "Gastroenterology and hepatology",
          "Nephrology and urology",
          "Liver and kidney transplant pathways",
          "Women’s health and fertility",
          "Paediatrics",
          "Minimally invasive and robotic surgery",
          "Pulmonology and critical care"
        ]
      }
    ],
    "clinicalExperience": [],
    "whyConsider": [],
    "internationalServices": [
      "Manipal Hospitals caters to international patients and provides a coordinated pathway for overseas cases, including specialist access, telemedicine, treatment planning and logistical support. Its Dwarka location is also advantageous for patients who want shorter road transfers from the international airport."
    ],
    "infrastructure": [],
    "technology": [],
    "accreditation": [],
    "pricing": [],
    "insurance": [],
    "rehab": [],
    "address": "Plot No. 2, Sector 6, Dwarka, New Delhi, Delhi 110075",
    "phone": null,
    "mvi": {
      "score": 92.4,
      "label": null,
      "breakdown": [
        {
          "category": "Clinical Outcomes & Success Rates",
          "weight": "20%",
          "score": "91/100"
        },
        {
          "category": "Surgeon & Specialist Credentials",
          "weight": "15%",
          "score": "93/100"
        },
        {
          "category": "International Patient Services",
          "weight": "15%",
          "score": "94/100"
        },
        {
          "category": "Accreditation Standing",
          "weight": "10%",
          "score": "92/100"
        },
        {
          "category": "Infrastructure & Technology",
          "weight": "10%",
          "score": "94/100"
        },
        {
          "category": "Pricing Transparency & Stability",
          "weight": "10%",
          "score": "90/100"
        },
        {
          "category": "Location & Accessibility",
          "weight": "5%",
          "score": "97/100"
        },
        {
          "category": "Patient Testimonials & Reviews",
          "weight": "5%",
          "score": "91/100"
        },
        {
          "category": "Aftercare & Rehabilitation",
          "weight": "5%",
          "score": "92/100"
        },
        {
          "category": "Insurance & Payment Support",
          "weight": "5%",
          "score": "91/100"
        }
      ],
      "notes": [
        "Important: The MVI is a preliminary Mediserve India desk assessment based on publicly available hospital information and Mediserve’s selection framework. It is not an independently audited clinical ranking and should not be interpreted as a guarantee of outcomes."
      ]
    },
    "rightForYou": "Well suited to patients seeking advanced tertiary care with strong access to cardiac, oncology, neurosciences, orthopaedic, renal and transplant services, particularly those who value airport accessibility.",
    "recommendation": "A strong Mediserve option for West Delhi and international patients who want modern infrastructure and multidisciplinary care without the larger campus scale of Medanta or Apollo.",
    "mediserveView": [
      "Manipal Dwarka offers a compelling combination of modern infrastructure, national network governance and accessibility. It is particularly practical for international patients whose treatment involves repeated hospital visits."
    ],
    "sources": [
      "https://www.manipalhospitals.com/delhi/about-us/",
      "https://www.manipalhospitals.com/delhi/"
    ]
  },
  "Manipal Hospitals, Bangalore": {
    "title": "Manipal Hospitals, Bangalore",
    "code": null,
    "subtitle": "A flagship Bengaluru network with deep tertiary-care heritage and multiple specialised campuses",
    "intro": "Manipal Hospitals is one of Bengaluru's most established private healthcare networks, with its flagship Old Airport Road hospital forming the foundation of the group's Bangalore presence and a broad citywide network supporting tertiary and quaternary care.",
    "overview": [
      "Manipal Hospitals began its Bangalore journey with the 650-bed Old Airport Road hospital in 1991. The organisation now operates multiple hospital locations across Bengaluru, including Old Airport Road, Whitefield, Yeshwanthpur, Jayanagar, Millers Road, Malleshwaram, Hebbal, Sarjapur Road, Varthur Road, Yelahanka and Doddaballapur. The Old Airport Road unit remains the flagship hospital and is positioned as a major multispecialty centre. Manipal's published information lists NABH and NABL accreditations across its hospital ecosystem and highlights care for both Indian and international patients."
    ],
    "highlights": [],
    "highlightPairs": [
      {
        "label": "Hospital",
        "value": "Manipal Hospitals, Bangalore"
      },
      {
        "label": "Location",
        "value": "Flagship: 98, HAL Old Airport Road, Kodihalli, Bengaluru, Karnataka 560017"
      },
      {
        "label": "Mediserve Positioning",
        "value": "Manipal combines a flagship tertiary-care hospital with a deep citywide specialist network, making consultant and campus selection important."
      },
      {
        "label": "MVI Score",
        "value": "90.0/100 (preliminary desk assessment)"
      }
    ],
    "specialtyGroups": [
      {
        "category": "Key Specialties & Treatments",
        "items": [
          "Cardiology and cardiothoracic surgery",
          "oncology and surgical oncology",
          "gastroenterology and GI surgery",
          "nephrology and renal sciences",
          "neurology and neurosurgery",
          "orthopaedics and joint replacement",
          "spine care",
          "organ and liver transplantation",
          "kidney transplantation",
          "bone marrow transplantation",
          "urology",
          "pulmonology and respiratory/sleep medicine",
          "obstetrics and gynaecology",
          "paediatrics and neonatology",
          "bariatric and metabolic surgery",
          "robotic-assisted surgery",
          "sports medicine",
          "vascular and endovascular surgery"
        ]
      }
    ],
    "clinicalExperience": [],
    "whyConsider": [
      "Long-standing Bangalore legacy dating to 1991, with a flagship 650-bed Old Airport Road hospital.",
      "Large specialist ecosystem across multiple Bengaluru campuses, allowing patients to be directed to the most appropriate unit.",
      "Particularly broad depth across cardiac sciences, oncology, neurosciences, gastroenterology, transplant medicine, renal care and orthopaedics.",
      "Dedicated international-care support, including medical opinions, treatment planning and assistance through the patient journey.",
      "Published hospital information reflects NABH and NABL accreditation and a substantial national healthcare network."
    ],
    "internationalServices": [
      "Manipal Hospitals states that its International Patient Care team supports international patients with medical opinions, treatment planning, travel assistance and personalised support. The network also publishes international-care information and dedicated contact pathways. Exact airport, accommodation, interpreter, dietary and payment arrangements should be confirmed for each case."
    ],
    "infrastructure": [],
    "technology": [],
    "accreditation": [],
    "pricing": [],
    "insurance": [],
    "rehab": [],
    "address": "Flagship: 98, HAL Old Airport Road, Kodihalli, Bengaluru, Karnataka 560017",
    "phone": null,
    "mvi": {
      "score": 90.0,
      "label": null,
      "breakdown": [
        {
          "category": "Clinical Outcomes & Success Rates",
          "weight": "20%",
          "score": "86/100"
        },
        {
          "category": "Surgeon & Specialist Credentials",
          "weight": "15%",
          "score": "93/100"
        },
        {
          "category": "International Patient Services",
          "weight": "15%",
          "score": "90/100"
        },
        {
          "category": "Accreditation Standing",
          "weight": "10%",
          "score": "94/100"
        },
        {
          "category": "Infrastructure & Technology",
          "weight": "10%",
          "score": "92/100"
        },
        {
          "category": "Pricing Transparency & Stability",
          "weight": "10%",
          "score": "84/100"
        },
        {
          "category": "Location & Accessibility",
          "weight": "5%",
          "score": "93/100"
        },
        {
          "category": "Patient Testimonials & Reviews",
          "weight": "5%",
          "score": "91/100"
        },
        {
          "category": "Aftercare & Rehabilitation",
          "weight": "5%",
          "score": "90/100"
        },
        {
          "category": "Insurance & Payment Support",
          "weight": "5%",
          "score": "92/100"
        }
      ],
      "notes": [
        "The score below is a preliminary Mediserve desk assessment using the MVI framework and publicly verifiable hospital information. Procedure-specific outcomes, case volumes and commercial terms should be independently verified at the time of patient referral."
      ]
    },
    "rightForYou": "Manipal is especially attractive when a patient needs a mature multispecialty ecosystem, a high-volume tertiary-care environment or access to multiple subspecialists. For international patients, the Old Airport Road flagship is the strongest default reference point, while the appropriate Manipal campus should be selected according to the clinical requirement.",
    "recommendation": "Mediserve would shortlist Manipal Hospitals strongly for complex cardiac care, oncology, transplant and renal medicine, neurosurgery/neurosciences, gastroenterology, orthopaedics and joint replacement. For a patient seeking care in Bangalore, Mediserve should identify the exact Manipal unit and consultant rather than treating the entire network as one undifferentiated hospital.",
    "mediserveView": [
      "For international patients, hospital selection should ultimately be matched to the specific diagnosis, procedure, treating specialist, expected length of stay and support requirements. Mediserve India uses the hospital profile as a starting point, then applies its specialist-selection process before making a patient-specific recommendation."
    ],
    "sources": []
  },
  "Max Super Speciality Hospital, Gurugram": {
    "title": "Max Super Speciality Hospital, Gurugram",
    "code": null,
    "subtitle": "Advanced Multispecialty & Super-Speciality Hospital",
    "intro": "104+ Beds | 36 Clinical Specialties | 155+ Doctors | 24×7 Emergency Care",
    "overview": [
      "Max Super Speciality Hospital, Gurugram is a state-of-the-art hospital serving Gurugram and the wider Delhi-NCR region. The current Max Healthcare profile describes a 104-bed facility with care across 36 clinical specialties and advanced capabilities in oncology, cardiac sciences, neurosciences, nephrology, urology, orthopaedics, minimal-access surgery, reproductive medicine and critical care. Max also highlights advanced procedures including MitraClip, TAVI, ABO-incompatible kidney transplantation and robotic-assisted surgery."
    ],
    "highlights": [],
    "highlightPairs": [
      {
        "label": "Established",
        "value": "Max sources cite operations from 2001 and founding in 2007; verify the preferred corporate wording before publication."
      },
      {
        "label": "Location",
        "value": "Sushant Lok, Gurugram, Haryana"
      },
      {
        "label": "Beds",
        "value": "104+"
      },
      {
        "label": "Clinical Specialties",
        "value": "36"
      },
      {
        "label": "Doctors",
        "value": "155+ on the current Max hospital page"
      },
      {
        "label": "Trained Staff",
        "value": "143+ on the current Max hospital page"
      },
      {
        "label": "Emergency Care",
        "value": "24×7"
      },
      {
        "label": "Key strengths",
        "value": "Oncology, Cardiology, Neurosciences, Nephrology, Urology, Orthopaedics, GI, IVF, Minimal Access & Robotic Surgery"
      }
    ],
    "specialtyGroups": [
      {
        "category": "Oncology",
        "items": [
          "Medical Oncology",
          "Surgical Oncology",
          "Radiation Oncology",
          "Gastrointestinal Oncology",
          "Gynaecologic Oncology",
          "Head & Neck Oncology",
          "Neuro-Oncology",
          "Paediatric Oncology",
          "Haematology Oncology",
          "Musculoskeletal Oncology"
        ]
      },
      {
        "category": "Cardiac Sciences",
        "items": [
          "Interventional Cardiology",
          "Cardiac Surgery",
          "MitraClip",
          "TAVI",
          "angiography",
          "angioplasty",
          "valve surgery",
          "cardiac critical care"
        ]
      },
      {
        "category": "Neurosciences",
        "items": [
          "Neurology",
          "Neurosurgery",
          "Stroke Care",
          "Brain Tumour Surgery",
          "Neuro-Oncology",
          "Paediatric Neurosurgery",
          "neurovascular care"
        ]
      },
      {
        "category": "Orthopaedics & Joint Replacement",
        "items": [
          "Knee Replacement",
          "Hip Replacement",
          "Joint Replacement",
          "Arthroscopy",
          "Sports Medicine",
          "Spine Surgery",
          "Trauma Orthopaedics"
        ]
      },
      {
        "category": "Renal & Urology",
        "items": [
          "Nephrology",
          "Haemodialysis",
          "Advanced Dialysis",
          "Kidney Transplantation",
          "ABO-Incompatible Kidney Transplant",
          "Urology",
          "Uro-Oncology"
        ]
      },
      {
        "category": "Gastroenterology & Hepatobiliary",
        "items": [
          "Medical & Surgical Gastroenterology",
          "GI Surgery",
          "Hepatobiliary care",
          "Endoscopy",
          "Laparoscopic Surgery"
        ]
      },
      {
        "category": "Other Major Specialties",
        "items": [
          "Pulmonology",
          "ENT",
          "Obstetrics & Gynaecology",
          "IVF & Infertility",
          "Paediatrics",
          "Paediatric Cardiology",
          "General & Minimal Access Surgery",
          "Robotic Surgery",
          "Endocrinology",
          "Internal Medicine",
          "Ophthalmology",
          "Dental Care",
          "Aesthetic & Reconstructive Surgery",
          "Critical Care",
          "Emergency Medicine"
        ]
      }
    ],
    "clinicalExperience": [
      "Max Gurugram has treated more than five lakh patients, according to the hospital's current profile. Its clinical portfolio includes advanced and niche procedures such as MitraClip and TAVI, kidney transplantation including ABO-incompatible transplantation, advanced dialysis and robotic-assisted procedures in joint replacement, gynaecology, gastrointestinal and urological surgery.",
      "The hospital is particularly relevant when a patient needs multidisciplinary care across oncology, cardiac sciences, neurosciences, renal/transplant medicine, orthopaedics and advanced minimally invasive surgery."
    ],
    "whyConsider": [],
    "internationalServices": [
      "Max Healthcare provides international-patient coordination for overseas patients, including medical enquiry and appointment coordination, travel-related assistance and support through the treatment journey. International patients can also access specialist consultations and case review through Max's international patient channels."
    ],
    "infrastructure": [
      "104+ beds with dedicated critical-care capability",
      "24×7 emergency services",
      "Advanced radiology, pathology and diagnostic services",
      "MRI 1.5 Tesla and interventional radiology/fluoroscopy",
      "Haemodialysis and advanced renal replacement therapies",
      "Dedicated women and paediatric care infrastructure including NICU/PICU capability",
      "Advanced endoscopy services",
      "Robotic-assisted surgical capability",
      "Cardiac intervention technology supporting procedures such as MitraClip and TAVI"
    ],
    "technology": [],
    "accreditation": [
      "Max Healthcare's current international hospital information identifies Max Gurugram with NABH and NABL accreditation/certification and also reports AACI and QAI accreditation. Specific certificate numbers and validity dates should be re-verified directly with Max Healthcare before website publication."
    ],
    "pricing": [
      "Treatment estimates are prepared according to diagnosis, medical records, specialist assessment, treatment plan, room category and expected length of stay. International patients can request a pre-treatment estimate before travelling to India.",
      "Actual costs vary by procedure and clinical requirements. Mediserve can coordinate the case review and help the patient understand the estimated treatment cost and expected hospital stay before travel."
    ],
    "insurance": [
      "Insurance and TPA coordination is available subject to the patient's policy and hospital empanelment. Cashless treatment, pre-authorisation and coverage depend on insurer approval. International patients should confirm coverage before admission. Approved payment methods should be confirmed with the hospital for the specific case."
    ],
    "rehab": [
      "Post-treatment care can include physiotherapy, orthopaedic rehabilitation, neurological rehabilitation, respiratory recovery and other condition-specific follow-up. Ongoing specialist consultations can be coordinated after discharge, including remote follow-up where clinically appropriate."
    ],
    "address": "Max Super Speciality Hospital, Gurugram\nB Block, Sushant Lok Phase I,\nGurugram, Haryana – 122001, India\nThe hospital is positioned within Gurugram's major healthcare and residential corridor and is convenient for patients staying in Gurugram and Delhi-NCR.",
    "phone": null,
    "mvi": {
      "score": 92.0,
      "label": "Excellent",
      "breakdown": [
        {
          "category": "Clinical Outcomes & Success Rates",
          "weight": "",
          "score": "18.5/20\nSpecialist Credentials & Expertise: 14/15\nInternational Patient Services: 14/15\nAccreditation Standing: 9/10\nInfrastructure & Technology: 9/10\nPricing Transparency & Stability: 8/10\nLocation & Accessibility: 4.5/5\nPatient Experience: 4.5/5\nAftercare & Rehabilitation: 4.5/5\nInsurance & Payment Support: 4/5"
        }
      ],
      "notes": []
    },
    "rightForYou": "",
    "recommendation": "",
    "mediserveView": [
      "Max Gurugram is a strong Delhi-NCR option for patients who want advanced multispecialty care in Gurugram. Its particular value lies in the combination of oncology, cardiac sciences, neurosciences, renal/transplant medicine, orthopaedics, GI surgery and robotic/minimal-access procedures.",
      "Mediserve Recommendation: Particularly worth considering for oncology, cardiac intervention and surgery, kidney transplantation, neurosciences, orthopaedics and selected robotic/minimally invasive procedures."
    ],
    "sources": []
  },
  "Max Super Speciality Hospital, Saket": {
    "title": "Max Super Speciality Hospital, Saket, New Delhi",
    "code": null,
    "subtitle": "Advanced Multispecialty & Super-Speciality Hospital",
    "intro": "514+ Beds | 32+ Specialities | 541+ Doctors | JCI & NABH Accredited | 24×7 Emergency Care",
    "overview": [
      "Max Super Speciality Hospital, Saket is a major tertiary and quaternary-care hospital in South Delhi, operating through its East and West blocks. The hospital offers a broad range of advanced medical and surgical services, with particular strengths in cancer care, cardiac sciences, transplantation, neurosciences, orthopaedics, nephrology, urology, gastroenterology and minimally invasive and robotic surgery. Max reports that specialists across the two wings have treated more than 34 lakh patients across 32 specialities."
    ],
    "highlights": [],
    "highlightPairs": [
      {
        "label": "Established",
        "value": "2005/2006; Max sources cite both dates"
      },
      {
        "label": "Location",
        "value": "Saket Institutional Area, New Delhi"
      },
      {
        "label": "Hospital Type",
        "value": "Advanced Tertiary & Quaternary-Care Multispecialty Hospital"
      },
      {
        "label": "Beds",
        "value": "514+"
      },
      {
        "label": "Doctors",
        "value": "541+"
      },
      {
        "label": "Specialities",
        "value": "32+"
      },
      {
        "label": "Trained Staff",
        "value": "1,590+"
      },
      {
        "label": "Emergency Care",
        "value": "24×7"
      },
      {
        "label": "Accreditation",
        "value": "JCI and NABH"
      },
      {
        "label": "International Patient Support",
        "value": "Dedicated international services"
      },
      {
        "label": "Major Clinical Hubs",
        "value": "Cancer Care, Cardiac Sciences, Neurosciences, Liver Transplant, Kidney Transplant, Orthopaedics, Nephrology, Bone Marrow Transplant, Bariatric Surgery and Minimal Access Surgery"
      }
    ],
    "specialtyGroups": [
      {
        "category": "Cancer Care / Oncology",
        "items": [
          "Medical Oncology",
          "Surgical Oncology",
          "Radiation Oncology",
          "Chemotherapy",
          "Immunotherapy",
          "Targeted Therapy",
          "Brachytherapy",
          "Breast Cancer",
          "Blood Cancer",
          "Brain Tumours",
          "Head & Neck Cancer",
          "Gastrointestinal Cancer",
          "Urological Oncology",
          "Paediatric Oncology",
          "HIPEC"
        ]
      },
      {
        "category": "Cardiac Sciences",
        "items": [
          "Angioplasty",
          "CABG",
          "Valve Replacement",
          "Aortic Valve Surgery",
          "Structural Heart Procedures",
          "Electrophysiology",
          "Pacemaker",
          "Heart Failure",
          "LVAD",
          "Robotic Heart Surgery",
          "Paediatric Cardiac Surgery"
        ]
      },
      {
        "category": "Transplantation",
        "items": [
          "Liver Transplant",
          "Kidney Transplant",
          "Heart Transplant",
          "Lung Transplant",
          "Bone Marrow Transplant",
          "Paediatric Liver Transplant",
          "Multi-Organ Transplantation"
        ]
      },
      {
        "category": "Neurosciences",
        "items": [
          "Neurology",
          "Neurosurgery",
          "Neurovascular Intervention",
          "Stroke Care",
          "Brain Tumour Surgery",
          "Epilepsy",
          "Neurocritical Care",
          "Spine Surgery",
          "Neurorehabilitation"
        ]
      },
      {
        "category": "Orthopaedics & Joint Replacement",
        "items": [
          "Knee Replacement",
          "Hip Replacement",
          "Joint Replacement",
          "Robotic Joint Replacement",
          "Revision Surgery",
          "Arthroscopy",
          "Sports Injury",
          "Trauma",
          "Spine Surgery",
          "Disc Replacement"
        ]
      },
      {
        "category": "Gastroenterology & Hepatology",
        "items": [
          "Diagnostic and Therapeutic Endoscopy",
          "ERCP",
          "EUS",
          "Liver Disease",
          "Hepatobiliary Surgery",
          "Liver Resection",
          "Liver Transplant",
          "Whipple Surgery",
          "Bariatric Surgery"
        ]
      },
      {
        "category": "Nephrology & Urology",
        "items": [
          "Kidney Transplant",
          "ABO-Incompatible Kidney Transplant",
          "Dialysis",
          "CRRT",
          "Urological Oncology",
          "Robotic Urology",
          "Prostate Surgery",
          "Stone Management",
          "Endourology"
        ]
      },
      {
        "category": "Other Major Specialties",
        "items": [
          "IVF & Infertility",
          "Bariatric / Metabolic Surgery",
          "Laparoscopic & Minimal Access Surgery",
          "Plastic & Reconstructive Surgery",
          "ENT",
          "Ophthalmology",
          "Paediatrics",
          "Obstetrics & Gynaecology",
          "Pulmonology",
          "Endocrinology",
          "Rheumatology",
          "Dermatology",
          "Internal Medicine",
          "Critical Care",
          "Emergency Medicine",
          "Rehabilitation",
          "Nuclear Medicine",
          "Radiology & Imaging Sciences"
        ]
      }
    ],
    "clinicalExperience": [
      "Max Super Speciality Hospital, Saket is a regional referral hub for complex medical and surgical care. Max identifies the hospital as a centre for neurovascular intervention, targeted cancer treatments, heart surgery, orthopaedic surgery, liver and kidney transplantation and fertility treatment.",
      "Complex cardiac intervention and cardiac surgery",
      "Comprehensive cancer treatment across medical, surgical and radiation oncology",
      "Liver and kidney transplantation",
      "Bone marrow transplantation",
      "Advanced neurosciences, neurovascular intervention and spine surgery",
      "Robotic and minimally invasive surgery",
      "Joint replacement and robotic orthopaedics",
      "Gastrointestinal, hepatobiliary and liver surgery",
      "Advanced nephrology and urology",
      "Bariatric and metabolic surgery"
    ],
    "whyConsider": [],
    "internationalServices": [
      "Max Super Speciality Hospital, Saket provides dedicated support for international patients seeking treatment in India, including appointment coordination, medical-record assistance and support with the practical requirements of travelling for treatment. International-patient services should be confirmed with the hospital for each case."
    ],
    "infrastructure": [
      "514+ beds",
      "Advanced emergency and critical-care facilities",
      "Dedicated cancer, cardiac, transplant, neurosciences and renal services",
      "Advanced diagnostic and imaging facilities",
      "Dedicated minimally invasive and bariatric surgery services",
      "Advanced operating and intensive-care infrastructure"
    ],
    "technology": [
      "Brain SUITE enabling intraoperative MRI",
      "64-slice CT Angio",
      "1.5 Tesla MRI",
      "Da Vinci robotic surgical system",
      "Advanced cardiac catheterisation and electrophysiology technology",
      "Advanced radiation oncology technology",
      "Advanced neurovascular and interventional radiology systems",
      "Robotic joint replacement capability",
      "Advanced transplant and critical-care technology"
    ],
    "accreditation": [
      "Joint Commission International (JCI) accreditation — Max reports JCI accreditation for Max Super Speciality Hospital, Saket effective from 18 February 2017",
      "NABH accreditation — Max identifies the Saket hospital among its NABH-accredited hospitals",
      "Recognition for advanced medical services and healthcare quality"
    ],
    "pricing": [
      "Max Super Speciality Hospital, Saket provides treatment planning and cost estimates based on the patient's diagnosis, medical records, investigations, specialist assessment and proposed treatment.",
      "Pre-treatment medical evaluation",
      "Estimated treatment costs can be requested before travel",
      "Specialist-led treatment planning",
      "Admission and financial coordination",
      "Multiple approved payment channels",
      "Actual costs vary according to diagnosis, procedure, specialist, room category, investigations, length of stay and clinical requirements. Mediserve can obtain and explain an estimated treatment cost before travel."
    ],
    "insurance": [
      "Max Healthcare provides support for insurance-related processes and international-patient coordination. Patients should confirm eligibility, cashless availability, exclusions and pre-authorisation requirements with the hospital and insurer before treatment.",
      "Payment options depend on current hospital policy and may include cards, bank transfer and other approved payment channels."
    ],
    "rehab": [
      "Max Saket provides rehabilitation and follow-up services as part of multidisciplinary patient care. Services may include physiotherapy, neurological rehabilitation, orthopaedic rehabilitation, post-operative recovery and other condition-specific support.",
      "Follow-up consultations and ongoing specialist care can be coordinated after discharge, including remote consultation where clinically appropriate."
    ],
    "address": "Max Super Speciality Hospital, Saket\nNo. 1–2, Press Enclave Road,\nMandir Marg, Saket Institutional Area,\nSaket, New Delhi, Delhi – 110017, India\nHospital Contact: 011-26515050\nEmergency: 011-40632004\nInternational Services: 011-26515050 / int.query@maxhealthcare.com",
    "phone": null,
    "mvi": {
      "score": 94.0,
      "label": "Excellent",
      "breakdown": [
        {
          "category": "Clinical Outcomes & Success Rates",
          "weight": "",
          "score": "19/20\nSpecialist Credentials & Expertise: 14.5/15\nInternational Patient Services: 14/15\nAccreditation Standing: 9.5/10\nInfrastructure & Technology: 9.5/10\nPricing Transparency & Stability: 8/10\nLocation & Accessibility: 5/5\nPatient Experience: 4.5/5\nAftercare & Rehabilitation: 4.5/5\nInsurance & Payment Support: 5/5"
        }
      ],
      "notes": [
        "The Mediserve Verified Index™ assessment is based on available evidence and is subject to periodic review."
      ]
    },
    "rightForYou": "",
    "recommendation": "",
    "mediserveView": [
      "Max Saket is one of Mediserve's strongest Delhi NCR options for complex multispecialty care because of its combination of specialist depth, JCI/NABH accreditation, advanced technology and major Centres of Excellence.",
      "The hospital is particularly relevant for complex cardiac care, cancer treatment, liver and kidney transplantation, bone marrow transplantation, neurosciences and neurosurgery, orthopaedics and joint replacement, gastroenterology, nephrology and urology.",
      "Its integrated East and West blocks allow patients requiring multiple specialties to access a broad clinical ecosystem within one hospital campus.",
      "Mediserve Recommendation: Particularly worth considering for complex oncology, cardiac, transplant, neurosciences, orthopaedic, renal and advanced minimally invasive or robotic procedures."
    ],
    "sources": []
  },
  "Max Super Speciality Hospital, Vaishali": {
    "title": "Max Super Speciality Hospital, Vaishali",
    "code": null,
    "subtitle": "Advanced Multispecialty & Super-Speciality Hospital",
    "intro": "387+ Beds | 128 Critical-Care Beds | 16 HDU Beds | 14 Modular Operation Theatres | 389+ Doctors | 37+ Specialities",
    "overview": [
      "Max Super Speciality Hospital, Vaishali is a major multispecialty and tertiary-care hospital in Ghaziabad, serving patients across East Delhi, Ghaziabad and the wider Delhi-NCR region. Established in 2008, the hospital provides care across more than 37 clinical specialities and has dedicated institutes for neurosciences, renal sciences, cancer care, cardiac sciences and trauma. Max identifies Vaishali as a regional hub for complex neurovascular procedures, targeted cancer treatments, heart surgery, orthopaedic surgery and fertility treatments."
    ],
    "highlights": [],
    "highlightPairs": [
      {
        "label": "Established",
        "value": "2008"
      },
      {
        "label": "Location",
        "value": "Vaishali, Ghaziabad, Uttar Pradesh"
      },
      {
        "label": "Hospital Type",
        "value": "Advanced Tertiary-Care Multispecialty Hospital"
      },
      {
        "label": "Beds",
        "value": "387+"
      },
      {
        "label": "Critical-Care Beds",
        "value": "128"
      },
      {
        "label": "HDU Beds",
        "value": "16"
      },
      {
        "label": "Modular Operation Theatres",
        "value": "14"
      },
      {
        "label": "Doctors",
        "value": "389+"
      },
      {
        "label": "Trained Staff",
        "value": "1,038+"
      },
      {
        "label": "Clinical Specialities",
        "value": "37+"
      },
      {
        "label": "Emergency Care",
        "value": "24×7"
      },
      {
        "label": "Accreditation",
        "value": "NABH and NABL"
      },
      {
        "label": "International Patient Support",
        "value": "International Patient Help Desk and overseas-patient assistance"
      },
      {
        "label": "Key Institutes",
        "value": "Neurosciences; Renal Sciences; Cancer Care; Cardiac Sciences; Trauma Centre"
      }
    ],
    "specialtyGroups": [
      {
        "category": "Cancer Care / Oncology",
        "items": [
          "Medical Oncology",
          "Surgical Oncology",
          "Radiation Oncology",
          "Chemotherapy",
          "Immunotherapy",
          "Targeted Therapy",
          "Breast Cancer",
          "Blood Cancer",
          "Brain Tumours",
          "Head & Neck Cancer",
          "Gastrointestinal Cancer",
          "Urological Oncology",
          "Brachytherapy",
          "Palliative Cancer Care"
        ]
      },
      {
        "category": "Cardiac Sciences",
        "items": [
          "Angiography",
          "Angioplasty",
          "CABG",
          "Aortic Valve Replacement",
          "Valve Surgery",
          "Interventional Cardiology",
          "Cardiac Surgery",
          "Heart Failure Management",
          "Paediatric Cardiac Care"
        ]
      },
      {
        "category": "Transplantation",
        "items": [
          "Kidney Transplant",
          "ABO-Incompatible Kidney Transplant",
          "Liver Transplant",
          "Bone Marrow Transplant",
          "Paediatric Liver Transplant",
          "Transplant Nephrology"
        ]
      },
      {
        "category": "Neurosciences",
        "items": [
          "Neurology",
          "Neurosurgery",
          "Neurovascular Intervention",
          "Stroke Care",
          "Brain Tumour Surgery",
          "Epilepsy",
          "Spine Surgery",
          "Neurorehabilitation"
        ]
      },
      {
        "category": "Orthopaedics & Joint Replacement",
        "items": [
          "Knee Replacement",
          "Hip Replacement",
          "Joint Replacement",
          "Arthroscopic Knee Surgery",
          "Revision Surgery",
          "Sports Medicine",
          "Trauma",
          "Spine Surgery"
        ]
      },
      {
        "category": "Gastroenterology & Hepatology",
        "items": [
          "Diagnostic & Therapeutic Endoscopy",
          "ERCP",
          "EUS",
          "Hepatology",
          "Gastrointestinal Surgery",
          "Hepatobiliary Surgery",
          "Liver Surgery",
          "Liver Transplant",
          "Bariatric Surgery"
        ]
      },
      {
        "category": "Nephrology & Urology",
        "items": [
          "Kidney Transplant",
          "Dialysis",
          "CRRT",
          "Nephrology",
          "Urological Oncology",
          "Robotic Urology",
          "Prostate Surgery",
          "Stone Management",
          "Endourology"
        ]
      },
      {
        "category": "Laparoscopic / Minimal Access Surgery",
        "items": [
          "Laparoscopic General Surgery",
          "Hernia Surgery",
          "Gallbladder Surgery",
          "Bariatric Surgery",
          "Advanced Minimal Access Procedures"
        ]
      },
      {
        "category": "Other Major Specialties",
        "items": [
          "Obstetrics & Gynaecology",
          "IVF & Infertility",
          "Pulmonology",
          "Endocrinology",
          "Diabetes",
          "ENT",
          "Ophthalmology",
          "Dermatology",
          "Aesthetic & Reconstructive Surgery",
          "Paediatrics",
          "General Medicine",
          "General Surgery",
          "Vascular Surgery",
          "Plastic Surgery",
          "Dental Care",
          "Physiotherapy",
          "Rehabilitation",
          "Critical Care",
          "Emergency Medicine",
          "Radiology & Imaging"
        ]
      }
    ],
    "clinicalExperience": [
      "Max Super Speciality Hospital, Vaishali is a regional referral centre for complex medical and surgical care. Max describes the hospital as a hub for neurovascular interventional procedures, targeted cancer treatments, heart surgeries, orthopaedic surgeries and fertility treatments.",
      "Complex cardiac intervention and cardiac surgery",
      "Comprehensive cancer treatment",
      "Kidney and liver transplantation",
      "Bone marrow transplantation",
      "Advanced neurosciences and neurovascular intervention",
      "Spine surgery and neurorehabilitation",
      "Joint replacement and orthopaedics",
      "Gastrointestinal, hepatobiliary and liver care",
      "Advanced nephrology and urology",
      "Robotic and minimally invasive surgery",
      "Fertility and reproductive medicine"
    ],
    "whyConsider": [],
    "internationalServices": [
      "Max Super Speciality Hospital, Vaishali has an International Patient Help Desk and provides assistance for overseas patients seeking treatment in India. The hospital's international-patient services include support with medical coordination and practical arrangements for patients travelling for care."
    ],
    "infrastructure": [
      "387+ beds",
      "128 critical-care beds",
      "16 HDU beds",
      "14 high-end modular operation theatres",
      "Dedicated cancer, cardiac, renal, neuroscience and trauma institutes",
      "Advanced emergency and critical-care facilities",
      "Advanced diagnostic and imaging services"
    ],
    "technology": [
      "Da Vinci robotic surgery capability",
      "Advanced cardiac catheterisation and interventional technology",
      "Advanced neurovascular intervention technology",
      "Advanced radiation oncology and brachytherapy facilities",
      "Advanced kidney and liver transplant infrastructure",
      "Advanced dialysis and renal-care technology",
      "Minimally invasive and laparoscopic surgical systems",
      "Advanced imaging and laboratory services"
    ],
    "accreditation": [
      "NABH accredited hospital",
      "NABL accredited laboratory services",
      "Max Healthcare's published accreditation information lists Max Super Speciality Hospital, Vaishali among its NABH-accredited facilities and also identifies it under AACI accreditation in its network accreditation reporting.",
      "The hospital has received recognition for its multispecialty services and regional healthcare role."
    ],
    "pricing": [
      "Max Super Speciality Hospital, Vaishali provides treatment planning and estimated costs based on the patient's diagnosis, medical records, investigations, specialist assessment and proposed treatment.",
      "Pre-treatment medical evaluation",
      "Estimated treatment costs can be requested before travel",
      "Specialist-led treatment planning",
      "Admission and financial coordination",
      "Multiple approved payment channels",
      "Actual costs vary according to diagnosis, procedure, specialist, room category, investigations, length of stay and clinical requirements. Mediserve can obtain and explain an estimated treatment cost before travel."
    ],
    "insurance": [
      "Max Super Speciality Hospital, Vaishali is empanelled with medical insurance providers and TPAs. The hospital states that patients should confirm with their TPA whether the required service is available under the applicable insurance arrangement.",
      "Cashless eligibility, pre-authorisation, exclusions and coverage should be confirmed before treatment. Payment options depend on current hospital policy and may include cards, bank transfer and other approved payment channels."
    ],
    "rehab": [
      "Max Vaishali provides rehabilitation and follow-up support as part of multidisciplinary patient care. Services may include physiotherapy, post-operative rehabilitation, neurological rehabilitation, orthopaedic rehabilitation and other condition-specific recovery support.",
      "Follow-up consultations and ongoing specialist care can be coordinated after discharge, including remote consultation where clinically appropriate."
    ],
    "address": "Max Super Speciality Hospital, Vaishali\nW-3, Ashok Marg, Near Radisson Blu Hotel,\nSector-1, Vaishali,\nGhaziabad, Uttar Pradesh – 201012, India\nThe hospital is strategically located in Vaishali and serves Ghaziabad, East Delhi and the wider Delhi-NCR region.",
    "phone": null,
    "mvi": {
      "score": 91.0,
      "label": "Excellent",
      "breakdown": [
        {
          "category": "Clinical Outcomes & Success Rates",
          "weight": "",
          "score": "18/20\nSpecialist Credentials & Expertise: 14/15\nInternational Patient Services: 13.5/15\nAccreditation Standing: 9/10\nInfrastructure & Technology: 9/10\nPricing Transparency & Stability: 8/10\nLocation & Accessibility: 4.5/5\nPatient Experience: 4.5/5\nAftercare & Rehabilitation: 4.5/5\nInsurance & Payment Support: 4/5"
        }
      ],
      "notes": [
        "The Mediserve Verified Index™ assessment is based on available evidence and is subject to periodic review."
      ]
    },
    "rightForYou": "",
    "recommendation": "",
    "mediserveView": [
      "Max Vaishali is a strong Delhi-NCR option for patients seeking advanced multispecialty care outside Central and South Delhi. Its combination of 387+ beds, substantial critical-care capacity, 14 modular operation theatres and more than 37 clinical specialities provides a broad platform for complex medical and surgical care.",
      "The hospital is particularly relevant for oncology, cardiac sciences, neurosciences, kidney and liver transplantation, orthopaedics, gastroenterology, nephrology and urology.",
      "Its location makes it especially practical for patients from East Delhi, Ghaziabad and surrounding NCR areas while retaining access to Max Healthcare's wider specialist network.",
      "Mediserve Recommendation: Particularly worth considering for oncology, cardiac care, neurosciences, kidney transplant, orthopaedics, gastroenterology and selected advanced surgical procedures."
    ],
    "sources": []
  },
  "Medanta – The Medicity": {
    "title": "Medanta – The Medicity, Gurugram",
    "code": "MSI-Gur-001",
    "subtitle": "One of India’s largest multidisciplinary destinations for high-acuity and complex care.",
    "intro": "",
    "overview": [
      "Medanta – The Medicity is the founding hospital of the Medanta network and its largest facility. The current Medanta profile describes a 43-acre campus with 1,440 operational beds, including 316 ICU beds, and 40 operating theatres across 30+ super-specialties. Its scale and concentration of advanced programs make it particularly relevant for complex cardiac, transplant, oncology, neurosciences and multi-organ cases."
    ],
    "highlights": [
      "1,440 operational beds",
      "316 ICU beds",
      "40 operating theatres",
      "43-acre campus",
      "30+ super-specialties",
      "Five consecutive JCI accreditations cited by Medanta, plus NABH/NABL"
    ],
    "highlightPairs": [],
    "specialtyGroups": [
      {
        "category": "Key Specialties & Treatments",
        "items": [
          "Cardiac Sciences and cardiac surgery",
          "Heart and vascular interventions",
          "Liver, kidney and other transplant services",
          "Neurosciences, neurosurgery and neuro-intervention",
          "Medical, surgical and radiation oncology",
          "Gastroenterology and hepatobiliary sciences",
          "Orthopaedics, joint replacement and spine",
          "Nephrology and urology",
          "Pulmonology and critical care",
          "Paediatrics and women’s health",
          "Robotic and minimally invasive surgery",
          "Advanced diagnostics and intensive care"
        ]
      }
    ],
    "clinicalExperience": [],
    "whyConsider": [],
    "internationalServices": [
      "Medanta operates an international-patient pathway for overseas patients seeking consultation, treatment and second opinions. International coordination is built around medical case review, specialist access, travel/visa assistance and continuity of care."
    ],
    "infrastructure": [],
    "technology": [],
    "accreditation": [],
    "pricing": [],
    "insurance": [],
    "rehab": [],
    "address": "CH Baktawar Singh Road, Sector 38, Gurugram, Haryana 122001",
    "phone": null,
    "mvi": {
      "score": 96.0,
      "label": null,
      "breakdown": [
        {
          "category": "Clinical Outcomes & Success Rates",
          "weight": "20%",
          "score": "97/100"
        },
        {
          "category": "Surgeon & Specialist Credentials",
          "weight": "15%",
          "score": "98/100"
        },
        {
          "category": "International Patient Services",
          "weight": "15%",
          "score": "97/100"
        },
        {
          "category": "Accreditation Standing",
          "weight": "10%",
          "score": "98/100"
        },
        {
          "category": "Infrastructure & Technology",
          "weight": "10%",
          "score": "99/100"
        },
        {
          "category": "Pricing Transparency & Stability",
          "weight": "10%",
          "score": "88/100"
        },
        {
          "category": "Location & Accessibility",
          "weight": "5%",
          "score": "91/100"
        },
        {
          "category": "Patient Testimonials & Reviews",
          "weight": "5%",
          "score": "94/100"
        },
        {
          "category": "Aftercare & Rehabilitation",
          "weight": "5%",
          "score": "97/100"
        },
        {
          "category": "Insurance & Payment Support",
          "weight": "5%",
          "score": "96/100"
        }
      ],
      "notes": [
        "Important: The MVI is a preliminary Mediserve India desk assessment based on publicly available hospital information and Mediserve’s selection framework. It is not an independently audited clinical ranking and should not be interpreted as a guarantee of outcomes."
      ]
    },
    "rightForYou": "Particularly appropriate for complex, high-risk or multidisciplinary cases where access to multiple super-specialties, advanced critical care and transplant programs is important.",
    "recommendation": "A first-tier Mediserve recommendation for complex cardiac surgery, transplant, oncology, neurosciences and cases requiring several super-specialties under one roof.",
    "mediserveView": [
      "Medanta’s defining advantage is depth at scale. For complicated cases, its large specialist ecosystem can reduce the need to fragment treatment across multiple institutions."
    ],
    "sources": [
      "https://www.medanta.org/hospitals-near-me/gurugram-hospital",
      "https://www.medanta.org/international-patient"
    ]
  },
  "MGM Healthcare, Chennai": {
    "title": "MGM Healthcare, Chennai",
    "code": null,
    "subtitle": "Quaternary Care Multispecialty Hospital",
    "intro": "400 Beds | 100 Critical-Care Beds | 250+ Doctors | 30+ Departments | 12 Operation Theatres | 24×7 Emergency Care",
    "overview": [
      "Established in 2016, MGM Healthcare is a quaternary-care multispecialty hospital in Chennai providing advanced medical and surgical care across more than 30 specialties. The hospital has particular expertise in complex cardiac care, transplantation, neurosciences, orthopaedics, gastro sciences, oncology and other advanced medical and surgical disciplines."
    ],
    "highlights": [],
    "highlightPairs": [
      {
        "label": "Established",
        "value": "2016"
      },
      {
        "label": "Location",
        "value": "Chennai, Tamil Nadu"
      },
      {
        "label": "Hospital Type",
        "value": "Private Quaternary-Care Multispecialty Hospital"
      },
      {
        "label": "Beds",
        "value": "400"
      },
      {
        "label": "Critical-Care Beds",
        "value": "100"
      },
      {
        "label": "Doctors",
        "value": "250+"
      },
      {
        "label": "Departments",
        "value": "30+"
      },
      {
        "label": "Centres of Excellence",
        "value": "12"
      },
      {
        "label": "Operation Theatres",
        "value": "12"
      },
      {
        "label": "OP Consultation Rooms",
        "value": "55"
      },
      {
        "label": "Emergency Care",
        "value": "24×7"
      },
      {
        "label": "Facility",
        "value": "Approximately 3.5 lakh sq. ft."
      },
      {
        "label": "Campus",
        "value": "Approximately 2.5 acres"
      }
    ],
    "specialtyGroups": [
      {
        "category": "Cardiac Sciences",
        "items": [
          "Cardiac Surgery",
          "CABG",
          "Angioplasty",
          "Valve Surgery",
          "Structural Heart Procedures",
          "Heart Failure Management",
          "Heart Transplantation",
          "Paediatric Cardiac Surgery"
        ]
      },
      {
        "category": "Transplantation",
        "items": [
          "Heart Transplant",
          "Lung Transplant",
          "Heart-Lung Transplant",
          "Liver Transplant",
          "Kidney Transplant",
          "Multi-Organ & Multi-Visceral Transplantation"
        ]
      },
      {
        "category": "Neurosciences & Spine",
        "items": [
          "Neurology",
          "Neurosurgery",
          "Brain Surgery",
          "Spine Surgery",
          "Neurorehabilitation"
        ]
      },
      {
        "category": "Orthopaedics",
        "items": [
          "Knee Replacement",
          "Hip Replacement",
          "Joint Replacement",
          "Robotic-Assisted Knee Replacement",
          "Sports & Trauma Orthopaedics"
        ]
      },
      {
        "category": "Gastroenterology & Liver Care",
        "items": [
          "Gastroenterology",
          "Gastrointestinal Surgery",
          "Bariatric Surgery",
          "Liver Surgery",
          "Liver Transplantation"
        ]
      },
      {
        "category": "Oncology",
        "items": [
          "Medical Oncology",
          "Surgical Oncology",
          "Radiation Oncology",
          "Comprehensive Cancer Care"
        ]
      },
      {
        "category": "Other Major Specialties",
        "items": [
          "Renal Sciences",
          "Paediatrics & Neonatology",
          "Paediatric Cardiology",
          "Obstetrics & Gynaecology",
          "IVF",
          "ENT & Head and Neck Surgery",
          "Pulmonology",
          "Critical Care",
          "Emergency Medicine",
          "Rehabilitation Medicine",
          "Ophthalmology",
          "Aesthetic & Plastic Surgery",
          "Dermatology",
          "Dental & Maxillofacial Surgery",
          "Pain Management",
          "Radiology & Imaging"
        ]
      }
    ],
    "clinicalExperience": [
      "25,000+ cardiac procedures",
      "365+ heart, lung and combined heart-lung transplants",
      "110+ paediatric heart transplants",
      "102+ heart transplants in a single year",
      "750+ multi-organ transplants reported by the hospital",
      "MGM's Heart & Lung Transplant programme includes adult and paediatric transplant services and advanced support for severe heart and lung disease.",
      "Procedure volumes are hospital-reported figures and should not be interpreted as guaranteed treatment outcomes."
    ],
    "whyConsider": [],
    "internationalServices": [
      "MGM Healthcare provides dedicated support for international patients, helping coordinate their medical care, travel and hospital experience. Its international patient team assists patients from the initial consultation through treatment and post-discharge follow-up."
    ],
    "infrastructure": [
      "400 beds",
      "100 critical-care beds",
      "12 operation theatres",
      "55 OP consultation rooms",
      "12 Centres of Excellence",
      "30+ departments",
      "24×7 emergency care",
      "Advanced critical-care infrastructure",
      "Advanced diagnostics and imaging services"
    ],
    "technology": [
      "Robotic-assisted surgery",
      "Advanced surgical systems",
      "IoT-connected critical-care systems",
      "Digital patient records and care plans",
      "Advanced imaging and diagnostic technology",
      "Voice-assisted in-room technology",
      "Modern intensive-care technology"
    ],
    "accreditation": [
      "JCI accreditation",
      "NABH accreditation",
      "NABL accreditation",
      "LEED Platinum certification",
      "Recognition in national and regional hospital surveys and awards",
      "Accreditation status and award details should be periodically re-verified before publication."
    ],
    "pricing": [
      "MGM provides pre-treatment estimates and dedicated financial assistance.",
      "Treatment estimates before travel",
      "Dedicated financial assistance",
      "Transparent billing",
      "In-room billing",
      "Online payment facilities",
      "Insurance coordination",
      "International payment support",
      "Treatment costs vary by diagnosis, treatment plan, specialist, room category, length of stay and clinical requirements. Mediserve can obtain and explain an estimated treatment cost before travel."
    ],
    "insurance": [
      "MGM provides insurance verification, documentation and claims coordination, including cashless arrangements where applicable and subject to insurer approval.",
      "Payment options include bank transfer, debit/credit cards, online payments and other accepted international payment methods. Insurance coverage and pre-authorisation requirements should be confirmed for each patient before treatment."
    ],
    "rehab": [
      "MGM has a dedicated Rehabilitation Medicine programme providing multidisciplinary recovery support.",
      "Services include physiotherapy, cardiac rehabilitation, neurorehabilitation, spinal rehabilitation, trauma rehabilitation, occupational therapy, speech therapy, psychological support and nutrition.",
      "International patients can access video follow-up where clinically appropriate."
    ],
    "address": "MGM Healthcare\nNo. 72, Old No. 54, Nelson Manickam Road,\nAminjikarai, Chennai – 600029,\nTamil Nadu, India.",
    "phone": null,
    "mvi": {
      "score": 91.0,
      "label": "Excellent",
      "breakdown": [
        {
          "category": "Clinical Outcomes & Success Rates",
          "weight": "",
          "score": "18/20\nSpecialist Credentials & Expertise: 14/15\nInternational Patient Services: 14.5/15\nAccreditation Standing: 9/10\nInfrastructure & Technology: 9.5/10\nPricing Transparency & Stability: 8.5/10\nLocation & Accessibility: 4.5/5\nPatient Experience: 4/5\nAftercare & Rehabilitation: 4.5/5\nInsurance & Payment Support: 4.5/5"
        }
      ],
      "notes": [
        "The Mediserve Verified Index™ assessment is based on available evidence and is subject to periodic review."
      ]
    },
    "rightForYou": "",
    "recommendation": "",
    "mediserveView": [
      "MGM stands out in Chennai for advanced cardiac and transplant programmes, quaternary-care infrastructure and dedicated international patient services. Its significant heart, lung, paediatric cardiac and multi-organ transplant experience makes it relevant for appropriately selected complex cardiac and transplant cases.",
      "Its broad multispecialty capability also supports multidisciplinary management of complex surgical and medical conditions.",
      "Mediserve Recommendation: Particularly worth considering for complex cardiac, transplant, neurosciences and selected advanced surgical cases."
    ],
    "sources": []
  },
  "MIOT International, Chennai": {
    "title": "MIOT International, Chennai",
    "code": null,
    "subtitle": "Quaternary Care Multispecialty Hospital",
    "intro": "1,000 Beds | 250+ Full-Time Doctors | 63 Specialties | 21 Operation Theatres | Patients from 130+ Countries",
    "overview": [
      "MIOT International is a quaternary-care multispecialty hospital in Chennai with more than four decades of healthcare experience. Originally established as an orthopaedic and trauma hospital, MIOT has grown into a comprehensive institution covering 63 specialties. Its major clinical strengths include orthopaedics, cardiac care, organ transplantation, oncology, neurosciences, gastroenterology, nephrology and complex surgery."
    ],
    "highlights": [],
    "highlightPairs": [
      {
        "label": "Established",
        "value": "1999"
      },
      {
        "label": "Location",
        "value": "Chennai, Tamil Nadu"
      },
      {
        "label": "Hospital Type",
        "value": "Private Quaternary-Care Multispecialty Hospital"
      },
      {
        "label": "Beds",
        "value": "1,000"
      },
      {
        "label": "Full-Time Doctors",
        "value": "250+"
      },
      {
        "label": "Specialties",
        "value": "63"
      },
      {
        "label": "Operation Theatres",
        "value": "21"
      },
      {
        "label": "International Reach",
        "value": "Patients from 130+ countries"
      },
      {
        "label": "Campus",
        "value": "Approximately 6.1 lakh sq. ft."
      }
    ],
    "specialtyGroups": [
      {
        "category": "Orthopaedics",
        "items": [
          "Joint Replacement",
          "Knee Replacement",
          "Hip Replacement",
          "Revision Joint Replacement",
          "Spine Surgery",
          "Sports Medicine",
          "Trauma & Complex Orthopaedics"
        ]
      },
      {
        "category": "Cardiac Sciences",
        "items": [
          "Cardiothoracic & Vascular Surgery",
          "Interventional Cardiology",
          "Cardiac Emergency Care",
          "Paediatric Cardiology and Cardiac Surgery"
        ]
      },
      {
        "category": "Organ Transplantation",
        "items": [
          "Liver Transplant",
          "Kidney Transplant",
          "Heart Transplant",
          "Lung Transplant",
          "Bone Marrow Transplant",
          "Multi-Organ Transplantation"
        ]
      },
      {
        "category": "Oncology",
        "items": [
          "Surgical Oncology",
          "Medical Oncology",
          "Radiation Oncology",
          "Interventional Oncology",
          "Comprehensive Cancer Care"
        ]
      },
      {
        "category": "Neurosciences",
        "items": [
          "Neurology",
          "Neurosurgery",
          "Stroke Care",
          "Spine & Neuro Surgery",
          "Neurorehabilitation"
        ]
      },
      {
        "category": "Gastroenterology & Liver Care",
        "items": [
          "Medical Gastroenterology",
          "Surgical Gastroenterology",
          "Hepatobiliary & Pancreatic Surgery",
          "Bariatric Surgery",
          "Liver Transplantation"
        ]
      },
      {
        "category": "Nephrology",
        "items": [
          "Kidney Transplantation",
          "Dialysis",
          "Interventional Nephrology"
        ]
      },
      {
        "category": "Other Major Specialties",
        "items": [
          "Haematology & Haemato-Oncology",
          "Rheumatology",
          "Endocrinology",
          "Diabetology",
          "Pulmonology & Sleep Medicine",
          "Urology",
          "Gynaecology & Obstetrics",
          "Paediatrics",
          "Paediatric Surgery",
          "ENT & Head & Neck Surgery",
          "Plastic & Reconstructive Surgery",
          "Craniofacial & Aesthetic Surgery",
          "Ophthalmology",
          "Dermatology",
          "Dental & Maxillofacial Surgery",
          "Interventional Radiology",
          "Internal Medicine",
          "Rehabilitation Medicine",
          "Anaesthesiology",
          "Organ Transplantation",
          "Minimally Invasive & Keyhole Surgery"
        ]
      }
    ],
    "clinicalExperience": [
      "1,700+ successful kidney transplants reported by MIOT",
      "1,000+ liver transplants performed by the current transplant team",
      "Heart, lung and combined heart-lung transplantation",
      "Bone marrow transplantation, including haploidentical transplant programmes",
      "Advanced orthopaedic and joint replacement/revision expertise",
      "Interventional oncology supported by multidisciplinary tumour-board care",
      "Procedure volumes are hospital-reported figures and should not be interpreted as guaranteed treatment outcomes."
    ],
    "whyConsider": [],
    "internationalServices": [
      "MIOT International provides dedicated support for international patients, helping coordinate medical care, travel and the hospital experience. Its International Patient Care team supports patients from the initial medical enquiry through treatment, discharge and their return home."
    ],
    "infrastructure": [
      "1,000-bed hospital",
      "21 operation theatres",
      "Dedicated medical, cardiac, stroke, trauma and postoperative ICUs",
      "12 multidisciplinary medical ICU rooms with 1:1 nursing",
      "7-bed Stroke ICU",
      "25-bed Trauma & Resuscitation ICU",
      "15-bed Cardiology ICU",
      "5-bed Bone Marrow Transplant unit",
      "Dedicated transplant facilities with HEPA-filtered postoperative ICUs",
      "Advanced blood bank, laboratory and imaging services"
    ],
    "technology": [
      "Da Vinci Xi robotic surgical system",
      "TrueBeam STx radiotherapy",
      "Biplane and Digital Cath Labs",
      "3T MRI",
      "PET-CT and advanced nuclear medicine",
      "Advanced interventional radiology",
      "ECMO support",
      "Minimally invasive and keyhole surgical technologies",
      "Advanced cardiac and transplant-care technology"
    ],
    "accreditation": [
      "NABH Hospital Accreditation — Certificate No. MC-7540; valid until 17 October 2029",
      "NABH Medical Imaging Services Accreditation — valid until 28 April 2030",
      "IASIOS Accreditation for Interventional Oncology — reported by MIOT as the first such accreditation in India",
      "Infusion Nurses Society Quality Certificate — issued 28 March 2026; valid until 28 March 2029",
      "NABL laboratory accreditation",
      "CAHO ACE-CSSD recognition — valid until 21 June 2027",
      "Six-time FIEO Award winner, as reported by MIOT",
      "Accreditation and award status should be periodically re-verified before publication."
    ],
    "pricing": [
      "MIOT provides proposed treatment plans and estimated treatment costs after evaluating the patient's medical condition, medical records, scans and treatment requirements.",
      "Pre-treatment cost estimates",
      "Treatment planning based on specialist assessment",
      "Admission and financial coordination",
      "Payment by cash, debit/credit card, net banking or bank transfer",
      "International payment support",
      "Actual treatment costs vary according to diagnosis, treatment plan, specialist, room category, length of stay and clinical requirements. Mediserve can help obtain and explain an estimated treatment cost before travel."
    ],
    "insurance": [
      "MIOT supports insurance verification and coordination, including cashless arrangements where applicable and subject to insurer approval. Payment options include bank transfer, debit/credit cards and other accepted international payment methods. Coverage and pre-authorisation should be confirmed for each patient before treatment."
    ],
    "rehab": [
      "MIOT's rehabilitation services provide multidisciplinary recovery support across neurological, orthopaedic, cardiac, respiratory and other conditions. Services include physiotherapy, occupational therapy, speech and swallowing therapy, respiratory rehabilitation, psychological support, nutrition and physician-supervised rehabilitation."
    ],
    "address": "MIOT International\n4/112, Mount Poonamallee Road,\nManapakkam, Chennai – 600089,\nTamil Nadu, India\nThe hospital's international-patient information indicates the airport is approximately 12 minutes away, subject to traffic conditions.",
    "phone": null,
    "mvi": {
      "score": 92.0,
      "label": "Excellent",
      "breakdown": [
        {
          "category": "Clinical Outcomes & Success Rates",
          "weight": "",
          "score": "18/20\nSpecialist Credentials & Expertise: 14/15\nInternational Patient Services: 14.5/15\nAccreditation Standing: 9.5/10\nInfrastructure & Technology: 9.5/10\nPricing Transparency & Stability: 8/10\nLocation & Accessibility: 4.5/5\nPatient Experience: 4/5\nAftercare & Rehabilitation: 5/5\nInsurance & Payment Support: 4.5/5"
        }
      ],
      "notes": [
        "The Mediserve Verified Index™ assessment is based on available evidence and is subject to periodic review."
      ]
    },
    "rightForYou": "",
    "recommendation": "",
    "mediserveView": [
      "MIOT stands out for its quaternary-care infrastructure, deep orthopaedic expertise, advanced transplantation programmes, cardiac services, oncology, neurosciences and established international-patient support.",
      "Mediserve particularly considers MIOT for complex orthopaedic and joint replacement/revision cases, organ transplantation, cardiac care, oncology, neurosciences and selected advanced surgical procedures."
    ],
    "sources": []
  },
  "Nanavati Max Super Speciality Hospital": {
    "title": "Nanavati Max Super Speciality Hospital, Mumbai",
    "code": null,
    "subtitle": "A major Western Mumbai multispecialty and super-speciality referral centre",
    "intro": "Nanavati Max is a long-established Mumbai institution with broad tertiary and super-speciality capability, especially in oncology, cardiac sciences, gastroenterology, neurosciences, orthopaedics and transplant medicine.",
    "overview": [
      "Nanavati Max traces its history to 1950 and operates as a Max Healthcare hospital in Vile Parle. Max's current pages cite 55+ specialties and a large clinical workforce, with advanced imaging and broad super-speciality care."
    ],
    "highlights": [],
    "highlightPairs": [
      {
        "label": "Location",
        "value": "Vile Parle West, Mumbai"
      },
      {
        "label": "Scale",
        "value": "55+ specialties; extensive consultant and clinical workforce"
      },
      {
        "label": "Key Strengths",
        "value": "Oncology, Cardiac Sciences, Gastroenterology & Hepatology, Neurology, Orthopaedics and Transplant"
      }
    ],
    "specialtyGroups": [
      {
        "category": "Key Specialties & Treatments",
        "items": [
          "Medical, surgical and radiation oncology",
          "Cardiac sciences and cardiothoracic surgery",
          "Gastroenterology, hepatology and GI surgery",
          "Neurology and neurosurgery",
          "Orthopaedics and joint replacement",
          "Spine and sports medicine",
          "Kidney, liver and other transplant services",
          "Nephrology, urology, pulmonology and critical care"
        ]
      }
    ],
    "clinicalExperience": [],
    "whyConsider": [
      "Long-standing Mumbai institution with a modern Max Healthcare platform.",
      "55+ specialty departments.",
      "Strong cancer, cardiac, neuro, gastro-liver and orthopaedic capability.",
      "Advanced imaging including MRI and PET-CT.",
      "Convenient western Mumbai location."
    ],
    "internationalServices": [
      "Nanavati Max is part of Max Healthcare's international-patient ecosystem, providing overseas patients access to medical opinions, treatment planning, appointments and care coordination."
    ],
    "infrastructure": [],
    "technology": [],
    "accreditation": [],
    "pricing": [],
    "insurance": [],
    "rehab": [],
    "address": "S.V. Road, Vile Parle West, Mumbai, Maharashtra 400056",
    "phone": null,
    "mvi": {
      "score": 90.8,
      "label": null,
      "breakdown": [
        {
          "category": "Clinical Outcomes & Success Rates",
          "weight": "20%",
          "score": "88/100"
        },
        {
          "category": "Surgeon & Specialist Credentials",
          "weight": "15%",
          "score": "93/100"
        },
        {
          "category": "International Patient Services",
          "weight": "15%",
          "score": "91/100"
        },
        {
          "category": "Accreditation Standing",
          "weight": "10%",
          "score": "94/100"
        },
        {
          "category": "Infrastructure & Technology",
          "weight": "10%",
          "score": "92/100"
        },
        {
          "category": "Pricing Transparency & Stability",
          "weight": "10%",
          "score": "85/100"
        },
        {
          "category": "Location & Accessibility",
          "weight": "5%",
          "score": "95/100"
        },
        {
          "category": "Patient Testimonials & Reviews",
          "weight": "5%",
          "score": "91/100"
        },
        {
          "category": "Aftercare & Rehabilitation",
          "weight": "5%",
          "score": "90/100"
        },
        {
          "category": "Insurance & Payment Support",
          "weight": "5%",
          "score": "93/100"
        }
      ],
      "notes": [
        "Preliminary Mediserve desk assessment based on publicly available institutional information. Procedure-specific outcomes, consultant case volumes and commercial terms should be verified before referral."
      ]
    },
    "rightForYou": "Particularly appropriate for oncology, cardiac sciences, gastroenterology, neurology, orthopaedics and transplant medicine.",
    "recommendation": "Mediserve would shortlist Nanavati Max strongly for oncology, cardiac sciences, gastro-liver disease, neurosciences, orthopaedics and complex multispecialty cases.",
    "mediserveView": [
      "Mediserve would shortlist Nanavati Max strongly for oncology, cardiac sciences, gastro-liver disease, neurosciences, orthopaedics and complex multispecialty cases."
    ],
    "sources": [
      "https://www.maxhealthcare.in/international/en/hospital/nanavati-super-speciality-hospital",
      "https://www.maxhealthcare.in/hospital-network/nanavati-max-super-speciality-hospital-mumbai"
    ]
  },
  "Narayana Health City, Bangalore": {
    "title": "Narayana Health City, Bangalore",
    "code": null,
    "subtitle": "A major quaternary-care medical campus with particular strength in cardiac, cancer and transplant medicine",
    "intro": "Narayana Health City in Bommasandra is one of Bengaluru's most important destinations for highly complex tertiary and quaternary care, with a particularly strong proposition in cardiac sciences, cancer care, transplantation and advanced surgery.",
    "overview": [
      "Narayana Health City is a major healthcare campus on Hosur Road in Bommasandra. Its Mazumdar Shaw Medical Centre provides advanced cancer and multispecialty care, with published hospital information citing 400+ advanced-care beds, 300+ expert doctors and 30+ medical specialties at that facility. Narayana's Bangalore ecosystem includes cardiac sciences, cancer care, gastro sciences, orthopaedics, image-guided therapy, robotic surgery, solid-organ and bone-marrow transplantation and renal sciences. The group also operates a dedicated International Wing at Health City."
    ],
    "highlights": [],
    "highlightPairs": [
      {
        "label": "Hospital",
        "value": "Narayana Health City, Bangalore"
      },
      {
        "label": "Location",
        "value": "Narayana Health City, 258/A, Bommasandra Industrial Area, Hosur Road, Anekal Taluk, Bengaluru, Karnataka 560099"
      },
      {
        "label": "Mediserve Positioning",
        "value": "Narayana Health City is particularly compelling for high-complexity tertiary and quaternary care, with a strong international-patient infrastructure."
      },
      {
        "label": "MVI Score",
        "value": "92.5/100 (preliminary desk assessment)"
      }
    ],
    "specialtyGroups": [
      {
        "category": "Key Specialties & Treatments",
        "items": [
          "Cardiac sciences and complex cardiac surgery",
          "cancer care and oncology",
          "bone marrow transplantation",
          "solid-organ transplantation including kidney and liver programmes",
          "gastroenterology and GI surgery",
          "robotic surgery",
          "renal sciences and nephrology",
          "orthopaedics",
          "neurosciences",
          "image-guided therapy",
          "advanced cancer therapies including CAR-T at the Mazumdar Shaw Medical Centre",
          "paediatric and adult complex care"
        ]
      }
    ],
    "clinicalExperience": [],
    "whyConsider": [
      "Exceptional positioning for complex cardiac and transplant cases within the Narayana Health ecosystem.",
      "Strong cancer-care infrastructure through Mazumdar Shaw Medical Centre, including advanced technologies and a dedicated multidisciplinary model.",
      "Published international-patient programme with visa support, airport pickup, treatment estimates, interpreters and personal care coordination.",
      "Narayana reports patients from more than 78 countries, demonstrating significant international-patient experience.",
      "JCI, NABH and NABL accreditations are publicly listed for Mazumdar Shaw Medical Centre, alongside advanced diagnostic and therapeutic technologies."
    ],
    "internationalServices": [
      "Narayana Health has a mature international-patient programme. Its published guidance describes visa-invitation support, complimentary airport pickup, treatment planning and estimates, video evaluation, a personal care manager, interpreter assistance, local logistics, currency support and continuity of care after the patient returns home. Exact services and eligibility should be confirmed before travel."
    ],
    "infrastructure": [],
    "technology": [],
    "accreditation": [],
    "pricing": [],
    "insurance": [],
    "rehab": [],
    "address": "Narayana Health City, 258/A, Bommasandra Industrial Area, Hosur Road, Anekal Taluk, Bengaluru, Karnataka 560099",
    "phone": null,
    "mvi": {
      "score": 92.5,
      "label": null,
      "breakdown": [
        {
          "category": "Clinical Outcomes & Success Rates",
          "weight": "20%",
          "score": "91/100"
        },
        {
          "category": "Surgeon & Specialist Credentials",
          "weight": "15%",
          "score": "94/100"
        },
        {
          "category": "International Patient Services",
          "weight": "15%",
          "score": "96/100"
        },
        {
          "category": "Accreditation Standing",
          "weight": "10%",
          "score": "96/100"
        },
        {
          "category": "Infrastructure & Technology",
          "weight": "10%",
          "score": "95/100"
        },
        {
          "category": "Pricing Transparency & Stability",
          "weight": "10%",
          "score": "88/100"
        },
        {
          "category": "Location & Accessibility",
          "weight": "5%",
          "score": "84/100"
        },
        {
          "category": "Patient Testimonials & Reviews",
          "weight": "5%",
          "score": "91/100"
        },
        {
          "category": "Aftercare & Rehabilitation",
          "weight": "5%",
          "score": "91/100"
        },
        {
          "category": "Insurance & Payment Support",
          "weight": "5%",
          "score": "91/100"
        }
      ],
      "notes": [
        "The score below is a preliminary Mediserve desk assessment using the MVI framework and publicly verifiable hospital information. Procedure-specific outcomes, case volumes and commercial terms should be independently verified at the time of patient referral."
      ]
    },
    "rightForYou": "Narayana Health City is especially compelling for high-complexity cardiac care, oncology, bone marrow transplantation, solid-organ transplantation and advanced surgical treatment. Its Bommasandra location is farther from central Bengaluru than the city's northern and central hospitals, so travel logistics should be considered when planning prolonged treatment.",
    "recommendation": "Mediserve would place Narayana Health City at the top tier of the Bangalore shortlist for complex cardiac procedures, oncology, bone marrow transplantation and selected solid-organ transplants. It is also a strong choice for robotic surgery and complex multispecialty cases where a highly integrated tertiary/quaternary-care environment is advantageous.",
    "mediserveView": [
      "For international patients, hospital selection should ultimately be matched to the specific diagnosis, procedure, treating specialist, expected length of stay and support requirements. Mediserve India uses the hospital profile as a starting point, then applies its specialist-selection process before making a patient-specific recommendation."
    ],
    "sources": []
  },
  "P. D. Hinduja Hospital and Medical Research Centre": {
    "title": "P. D. Hinduja Hospital & Medical Research Centre, Mumbai",
    "code": null,
    "subtitle": "An academic multispecialty institution with deep specialist and international-patient experience",
    "intro": "P. D. Hinduja Hospital combines a long clinical legacy with academic medicine, research, advanced diagnostics, strong specialist depth and an established international-patient programme.",
    "overview": [
      "Established in 1951, Hinduja's Mahim facility is described as a 520-bed hospital with 300+ consultants and 15 operating theatres. The hospital reports patients from 59 countries and also operates a Khar hospital with 40+ specialties."
    ],
    "highlights": [],
    "highlightPairs": [
      {
        "label": "Network",
        "value": "Mahim and Khar"
      },
      {
        "label": "Mahim",
        "value": "520 beds; 300+ consultants; 15 operating theatres"
      },
      {
        "label": "Academic Depth",
        "value": "DNB programmes in 26 specialties; research and allied health education"
      },
      {
        "label": "Key Strengths",
        "value": "Cancer, Cardiac, Neuro, Orthopaedics, Gastroenterology, Nephrology and Paediatrics"
      }
    ],
    "specialtyGroups": [
      {
        "category": "Key Specialties & Treatments",
        "items": [
          "Cancer care and medical, surgical and radiation oncology",
          "Cardiac sciences and cardiac surgery",
          "Neurology and neurosurgery",
          "Orthopaedics, joint replacement and spine care",
          "Gastroenterology and GI surgery",
          "Nephrology and renal medicine",
          "Urology and minimally invasive surgery",
          "Pulmonary medicine, paediatrics, bariatric and reconstructive care"
        ]
      }
    ],
    "clinicalExperience": [],
    "whyConsider": [
      "Clinical and academic legacy dating to 1951.",
      "Full-time hospital-based consultant model.",
      "DNB training across 26 specialties and a strong research ecosystem.",
      "Large specialist base and advanced diagnostics/surgery.",
      "International patients treated from 59 countries."
    ],
    "internationalServices": [
      "Hinduja has a dedicated international-patient pathway for report submission and specialist review. Mediserve should confirm visa, accommodation, interpreter, airport and payment arrangements during case planning."
    ],
    "infrastructure": [],
    "technology": [],
    "accreditation": [],
    "pricing": [],
    "insurance": [],
    "rehab": [],
    "address": "Mahim: Veer Savarkar Marg, Mahim, Mumbai, Maharashtra 400016 | Khar: 724, 11th Road, Khar West, Mumbai, Maharashtra 400052",
    "phone": null,
    "mvi": {
      "score": 91.9,
      "label": null,
      "breakdown": [
        {
          "category": "Clinical Outcomes & Success Rates",
          "weight": "20%",
          "score": "90/100"
        },
        {
          "category": "Surgeon & Specialist Credentials",
          "weight": "15%",
          "score": "96/100"
        },
        {
          "category": "International Patient Services",
          "weight": "15%",
          "score": "92/100"
        },
        {
          "category": "Accreditation Standing",
          "weight": "10%",
          "score": "94/100"
        },
        {
          "category": "Infrastructure & Technology",
          "weight": "10%",
          "score": "92/100"
        },
        {
          "category": "Pricing Transparency & Stability",
          "weight": "10%",
          "score": "86/100"
        },
        {
          "category": "Location & Accessibility",
          "weight": "5%",
          "score": "96/100"
        },
        {
          "category": "Patient Testimonials & Reviews",
          "weight": "5%",
          "score": "92/100"
        },
        {
          "category": "Aftercare & Rehabilitation",
          "weight": "5%",
          "score": "91/100"
        },
        {
          "category": "Insurance & Payment Support",
          "weight": "5%",
          "score": "91/100"
        }
      ],
      "notes": [
        "Preliminary Mediserve desk assessment based on publicly available institutional information. Procedure-specific outcomes, consultant case volumes and commercial terms should be verified before referral."
      ]
    },
    "rightForYou": "A strong fit for patients who value academic medicine and established specialist teams, particularly oncology, cardiac, neuro, orthopaedic, gastroenterology and renal cases.",
    "recommendation": "Mediserve would place Hinduja among the top Mumbai referrals for oncology, neurosciences, cardiac care, gastroenterology and complex multispecialty cases.",
    "mediserveView": [
      "Mediserve would place Hinduja among the top Mumbai referrals for oncology, neurosciences, cardiac care, gastroenterology and complex multispecialty cases."
    ],
    "sources": [
      "https://www.hindujahospital.com/international-patient/",
      "https://www.hindujahospital.com/",
      "https://khar.hindujahospital.com/"
    ]
  },
  "Yashoda Hospitals, Hyderabad": {
    "title": "Yashoda Hospitals, Hyderabad",
    "code": "MSI-Hyd-002",
    "subtitle": "A major Hyderabad hospital group with exceptional breadth in oncology, transplantation, cardiac sciences and advanced surgery.",
    "intro": "",
    "overview": [
      "Yashoda Hospitals is a major Hyderabad healthcare group with hospitals in Somajiguda, Secunderabad, Malakpet and Hitec City. Its current international-patient information cites 2,756 beds, 62 specialties and 646 specialist doctors across the group. Yashoda highlights dedicated cancer and heart institutes, a multi-organ transplant institute, bone marrow transplantation, robotic surgery and advanced radiation technologies, making it one of the strongest Hyderabad options for international patients with complex conditions."
    ],
    "highlights": [
      "2,756 beds across the Hyderabad group",
      "62 specialties cited by Yashoda",
      "646 specialist doctors cited by Yashoda",
      "Dedicated cancer and heart institutes",
      "Multi-organ transplant institute",
      "NABH/NABL accreditation cited by Yashoda"
    ],
    "highlightPairs": [],
    "specialtyGroups": [
      {
        "category": "Key Specialties & Treatments",
        "items": [
          "Medical, surgical and radiation oncology",
          "Bone marrow transplantation",
          "Liver, kidney, heart and lung transplantation",
          "Cardiology and cardiothoracic surgery",
          "Neurology and neurosurgery",
          "Orthopaedics and joint replacement",
          "Gastroenterology and hepatobiliary care",
          "Nephrology and urology",
          "Robotic surgery",
          "Pulmonology and critical care",
          "Fertility and IVF",
          "Paediatrics and mother-and-child care"
        ]
      }
    ],
    "clinicalExperience": [],
    "whyConsider": [],
    "internationalServices": [
      "Yashoda has a dedicated International Patients Services team that coordinates overseas patients and supports medical opinions, treatment planning and the practical journey to India. Its international programme highlights specialist care, advanced technology and assistance designed around the needs of patients travelling from abroad."
    ],
    "infrastructure": [],
    "technology": [],
    "accreditation": [],
    "pricing": [],
    "insurance": [],
    "rehab": [],
    "address": "Hyderabad, Telangana — major hospitals in Somajiguda, Secunderabad, Malakpet and Hitec City",
    "phone": null,
    "mvi": {
      "score": 94.7,
      "label": null,
      "breakdown": [
        {
          "category": "Clinical Outcomes & Success Rates",
          "weight": "20%",
          "score": "95/100"
        },
        {
          "category": "Surgeon & Specialist Credentials",
          "weight": "15%",
          "score": "95/100"
        },
        {
          "category": "International Patient Services",
          "weight": "15%",
          "score": "97/100"
        },
        {
          "category": "Accreditation Standing",
          "weight": "10%",
          "score": "94/100"
        },
        {
          "category": "Infrastructure & Technology",
          "weight": "10%",
          "score": "96/100"
        },
        {
          "category": "Pricing Transparency & Stability",
          "weight": "10%",
          "score": "90/100"
        },
        {
          "category": "Location & Accessibility",
          "weight": "5%",
          "score": "94/100"
        },
        {
          "category": "Patient Testimonials & Reviews",
          "weight": "5%",
          "score": "94/100"
        },
        {
          "category": "Aftercare & Rehabilitation",
          "weight": "5%",
          "score": "95/100"
        },
        {
          "category": "Insurance & Payment Support",
          "weight": "5%",
          "score": "94/100"
        }
      ],
      "notes": [
        "Important: The MVI is a preliminary Mediserve India desk assessment based on publicly available hospital information and Mediserve’s selection framework. It is not an independently audited clinical ranking and should not be interpreted as a guarantee of outcomes."
      ]
    },
    "rightForYou": "Particularly strong for oncology, bone marrow transplantation, organ transplantation, cardiac care, neurosciences and major surgical cases. It is also suitable for patients looking for a broad multidisciplinary programme with international-patient experience.",
    "recommendation": "A first-tier Mediserve recommendation for cancer, BMT, organ transplantation and complex cardiac cases. Yashoda should be shortlisted whenever the treatment requires advanced technology and a deep multispecialty team.",
    "mediserveView": [
      "Yashoda combines significant scale with strong programme-level depth. Its cancer, transplant and cardiac capabilities are especially relevant to Mediserve’s international-patient markets."
    ],
    "sources": [
      "https://www.yashodahospitals.com/international-patient/",
      "https://www.yashodahospitals.com/international-patients-services/",
      "https://www.yashodahospitals.com/specialities/"
    ]
  },
  "Yatharth Super Speciality Hospital, Noida": {
    "title": "Yatharth Super Speciality Hospital, Noida",
    "code": "MSI-Noi-001",
    "subtitle": "A modern tertiary-care option in Noida with strong critical-care and surgical infrastructure.",
    "intro": "",
    "overview": [
      "Yatharth Super Speciality Hospital, Noida, Sector 110, commenced operations as a 250-bed super-specialty tertiary-care hospital. The current hospital profile cites 30+ specialties, 81 critical-care beds, four high-end modular and other operating theatres, advanced dialysis, 128-slice CT, 1.5 Tesla MRI and a modern cath lab. Yatharth also maintains a dedicated international-patient support structure across its network."
    ],
    "highlights": [
      "250 beds",
      "30+ specialties",
      "81 critical-care beds",
      "4 high-end modular/other operating theatres",
      "128-slice CT",
      "1.5 Tesla MRI",
      "Modern cath lab"
    ],
    "highlightPairs": [],
    "specialtyGroups": [
      {
        "category": "Key Specialties & Treatments",
        "items": [
          "Cardiac sciences",
          "Neurosciences",
          "Orthopaedics and spine",
          "Nephrology and urology",
          "GI medicine and GI surgery",
          "Liver transplant pathways",
          "Oncology and bone marrow transplant",
          "Pulmonology",
          "Obstetrics and gynaecology",
          "Paediatrics and neonatology",
          "General and laparoscopic surgery",
          "Critical care and dialysis"
        ]
      }
    ],
    "clinicalExperience": [],
    "whyConsider": [],
    "internationalServices": [
      "Yatharth provides a dedicated international-patient team, medical coordinators and case managers, international lounge facilities, interpreter support, financial counselling and coordination through treatment and follow-up. This is particularly useful for patients who need help understanding treatment packages and logistics."
    ],
    "infrastructure": [],
    "technology": [],
    "accreditation": [],
    "pricing": [],
    "insurance": [],
    "rehab": [],
    "address": "Plot No. 1, Lotus Panache, Sector 110, Noida, Uttar Pradesh 201304",
    "phone": null,
    "mvi": {
      "score": 88.0,
      "label": null,
      "breakdown": [
        {
          "category": "Clinical Outcomes & Success Rates",
          "weight": "20%",
          "score": "84/100"
        },
        {
          "category": "Surgeon & Specialist Credentials",
          "weight": "15%",
          "score": "85/100"
        },
        {
          "category": "International Patient Services",
          "weight": "15%",
          "score": "91/100"
        },
        {
          "category": "Accreditation Standing",
          "weight": "10%",
          "score": "88/100"
        },
        {
          "category": "Infrastructure & Technology",
          "weight": "10%",
          "score": "91/100"
        },
        {
          "category": "Pricing Transparency & Stability",
          "weight": "10%",
          "score": "92/100"
        },
        {
          "category": "Location & Accessibility",
          "weight": "5%",
          "score": "92/100"
        },
        {
          "category": "Patient Testimonials & Reviews",
          "weight": "5%",
          "score": "89/100"
        },
        {
          "category": "Aftercare & Rehabilitation",
          "weight": "5%",
          "score": "87/100"
        },
        {
          "category": "Insurance & Payment Support",
          "weight": "5%",
          "score": "86/100"
        }
      ],
      "notes": [
        "Important: The MVI is a preliminary Mediserve India desk assessment based on publicly available hospital information and Mediserve’s selection framework. It is not an independently audited clinical ranking and should not be interpreted as a guarantee of outcomes."
      ]
    },
    "rightForYou": "Suitable for patients seeking tertiary care in Noida, particularly cardiac, orthopaedic, renal, gastro, oncology and critical-care cases where modern infrastructure and cost-conscious treatment are important.",
    "recommendation": "A strong secondary Mediserve option in Noida. For highly complex transplant or quaternary cases, compare the clinical team and program-specific outcomes against Medanta, Apollo, Manipal or other leading centres before final placement.",
    "mediserveView": [
      "Yatharth offers a useful combination of newer infrastructure, broad specialty coverage and international coordination. Its value proposition is strongest when matched carefully to the specific clinical requirement."
    ],
    "sources": [
      "https://www.yatharthhospitals.com/hospital/noida",
      "https://www.yatharthhospitals.com/amenities-for-international-patients"
    ]
  }
}

export function getHospitalProfileExtra(hospitalName: string): HospitalProfileExtra | null {
  if (!hospitalName) return null
  if (HOSPITAL_PROFILES_BY_NAME[hospitalName]) {
    return HOSPITAL_PROFILES_BY_NAME[hospitalName]
  }
  const normalized = hospitalName.trim().toLowerCase()
  const key = Object.keys(HOSPITAL_PROFILES_BY_NAME).find((k) => {
    const kn = k.toLowerCase()
    return kn === normalized || kn.includes(normalized) || normalized.includes(kn)
  })
  return key ? HOSPITAL_PROFILES_BY_NAME[key] : null
}
