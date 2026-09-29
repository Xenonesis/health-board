-- ========================================================
-- Supabase Database Backup (Schema + Data)
-- Project: mediserve (hflppmyppwuklmljiqmo)
-- Date: 2026-09-18T08:28:17.329Z
-- ========================================================

CREATE SCHEMA IF NOT EXISTS "public";

-- Table: public."Hospital"
CREATE TABLE IF NOT EXISTS public."Hospital" (
    "id" text DEFAULT (gen_random_uuid())::text NOT NULL,
    "name" text NOT NULL,
    "location" text NOT NULL,
    "country" text NOT NULL,
    "image" text NOT NULL,
    "description" text NOT NULL,
    "rating" double precision DEFAULT 4.5 NOT NULL,
    "reviews" integer DEFAULT 0 NOT NULL,
    "accredited" boolean DEFAULT true NOT NULL,
    "featured" boolean DEFAULT false NOT NULL,
    "specialities" text NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL
);

-- Table: public."Doctor"
CREATE TABLE IF NOT EXISTS public."Doctor" (
    "id" text DEFAULT (gen_random_uuid())::text NOT NULL,
    "name" text NOT NULL,
    "speciality" text NOT NULL,
    "hospital" text NOT NULL,
    "location" text NOT NULL,
    "image" text NOT NULL,
    "experience" integer DEFAULT 10 NOT NULL,
    "rating" double precision DEFAULT 4.5 NOT NULL,
    "reviews" integer DEFAULT 0 NOT NULL,
    "qualifications" text NOT NULL,
    "about" text NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL
);

-- Table: public."Procedure"
CREATE TABLE IF NOT EXISTS public."Procedure" (
    "id" text DEFAULT (gen_random_uuid())::text NOT NULL,
    "name" text NOT NULL,
    "category" text NOT NULL,
    "description" text NOT NULL,
    "image" text NOT NULL,
    "icon" text NOT NULL,
    "startingPrice" integer NOT NULL,
    "inrPrice" integer,
    "priceCurrency" text DEFAULT 'INR'::text NOT NULL,
    "destinations" text NOT NULL,
    "duration" text NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL
);

-- Table: public."Destination"
CREATE TABLE IF NOT EXISTS public."Destination" (
    "id" text DEFAULT (gen_random_uuid())::text NOT NULL,
    "name" text NOT NULL,
    "country" text NOT NULL,
    "currency" text DEFAULT 'INR'::text NOT NULL,
    "image" text NOT NULL,
    "description" text NOT NULL,
    "hospitals" integer DEFAULT 0 NOT NULL,
    "treatments" integer DEFAULT 0 NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL
);

-- Table: public."Article"
CREATE TABLE IF NOT EXISTS public."Article" (
    "id" text DEFAULT (gen_random_uuid())::text NOT NULL,
    "title" text NOT NULL,
    "excerpt" text NOT NULL,
    "content" text NOT NULL,
    "image" text NOT NULL,
    "category" text NOT NULL,
    "author" text NOT NULL,
    "publishedAt" timestamp with time zone DEFAULT now() NOT NULL,
    "readTime" integer DEFAULT 5 NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL
);

-- Table: public."Testimonial"
CREATE TABLE IF NOT EXISTS public."Testimonial" (
    "id" text DEFAULT (gen_random_uuid())::text NOT NULL,
    "patientName" text NOT NULL,
    "country" text NOT NULL,
    "flag" text NOT NULL,
    "treatment" text NOT NULL,
    "hospital" text NOT NULL,
    "image" text NOT NULL,
    "rating" integer DEFAULT 5 NOT NULL,
    "content" text NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL
);

-- Table: public."QuoteRequest"
CREATE TABLE IF NOT EXISTS public."QuoteRequest" (
    "id" text DEFAULT (gen_random_uuid())::text NOT NULL,
    "name" text NOT NULL,
    "email" text NOT NULL,
    "phone" text NOT NULL,
    "country" text NOT NULL,
    "procedure" text NOT NULL,
    "message" text NOT NULL,
    "status" text DEFAULT 'new'::text NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL
);

-- Table: public."MedicalInquiry"
CREATE TABLE IF NOT EXISTS public."MedicalInquiry" (
    "id" text DEFAULT (gen_random_uuid())::text NOT NULL,
    "referenceNumber" text NOT NULL,
    "patientName" text NOT NULL,
    "email" text NOT NULL,
    "phone" text NOT NULL,
    "whatsapp" text NOT NULL,
    "country" text NOT NULL,
    "city" text,
    "age" integer NOT NULL,
    "gender" text NOT NULL,
    "treatmentId" text,
    "treatmentName" text NOT NULL,
    "treatmentOther" text,
    "diagnosis" text NOT NULL,
    "medicalHistory" text,
    "currentCondition" text,
    "preferredHospitalId" text,
    "preferredHospitalName" text,
    "preferredCity" text,
    "travelTimeline" text,
    "additionalNotes" text,
    "status" text DEFAULT 'New'::text NOT NULL,
    "assignedTo" text,
    "staffNotes" text,
    "nextFollowUpAt" timestamp with time zone,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL
);

-- Table: public."MedicalReport"
CREATE TABLE IF NOT EXISTS public."MedicalReport" (
    "id" text DEFAULT (gen_random_uuid())::text NOT NULL,
    "inquiryId" text NOT NULL,
    "fileName" text NOT NULL,
    "storagePath" text NOT NULL,
    "fileType" text NOT NULL,
    "fileSize" integer NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL
);

-- Table: public."PatientReview"
CREATE TABLE IF NOT EXISTS public."PatientReview" (
    "id" text DEFAULT (gen_random_uuid())::text NOT NULL,
    "patientName" text NOT NULL,
    "country" text NOT NULL,
    "treatment" text NOT NULL,
    "hospital" text NOT NULL,
    "rating" integer DEFAULT 5 NOT NULL,
    "title" text NOT NULL,
    "content" text NOT NULL,
    "helpful" integer DEFAULT 0 NOT NULL,
    "verified" boolean DEFAULT false NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL
);

-- Constraints
ALTER TABLE ONLY public."Hospital" ADD CONSTRAINT "Hospital_pkey" PRIMARY KEY (id);
ALTER TABLE ONLY public."Doctor" ADD CONSTRAINT "Doctor_pkey" PRIMARY KEY (id);
ALTER TABLE ONLY public."Procedure" ADD CONSTRAINT "Procedure_pkey" PRIMARY KEY (id);
ALTER TABLE ONLY public."Article" ADD CONSTRAINT "Article_pkey" PRIMARY KEY (id);
ALTER TABLE ONLY public."Testimonial" ADD CONSTRAINT "Testimonial_pkey" PRIMARY KEY (id);
ALTER TABLE ONLY public."PatientReview" ADD CONSTRAINT "PatientReview_pkey" PRIMARY KEY (id);
ALTER TABLE ONLY public."QuoteRequest" ADD CONSTRAINT "QuoteRequest_pkey" PRIMARY KEY (id);
ALTER TABLE ONLY public."Destination" ADD CONSTRAINT "Destination_pkey" PRIMARY KEY (id);
ALTER TABLE ONLY public."MedicalInquiry" ADD CONSTRAINT "MedicalInquiry_pkey" PRIMARY KEY (id);
ALTER TABLE ONLY public."MedicalReport" ADD CONSTRAINT "MedicalReport_pkey" PRIMARY KEY (id);
ALTER TABLE ONLY public."MedicalInquiry" ADD CONSTRAINT "MedicalInquiry_referenceNumber_key" UNIQUE ("referenceNumber");
ALTER TABLE ONLY public."MedicalReport" ADD CONSTRAINT "MedicalReport_inquiryId_fkey" FOREIGN KEY ("inquiryId") REFERENCES "MedicalInquiry"(id) ON DELETE CASCADE;

-- Indexes
CREATE INDEX idx_doctor_speciality ON public."Doctor" USING btree (speciality);
CREATE INDEX idx_hospital_featured ON public."Hospital" USING btree (featured);
CREATE INDEX idx_inquiry_reference ON public."MedicalInquiry" USING btree ("referenceNumber");
CREATE INDEX idx_inquiry_status ON public."MedicalInquiry" USING btree (status);
CREATE INDEX idx_inquiry_created ON public."MedicalInquiry" USING btree ("createdAt" DESC);
CREATE INDEX idx_report_inquiry ON public."MedicalReport" USING btree ("inquiryId");
CREATE INDEX idx_procedure_category ON public."Procedure" USING btree (category);

-- ========================================================
-- Data Records
-- ========================================================

-- Data for public."Hospital" (9 rows)
INSERT INTO public."Hospital" ("id", "name", "location", "country", "image", "description", "rating", "reviews", "accredited", "featured", "specialities", "createdAt", "updatedAt") VALUES ('ed39f7de-a4a7-479b-8790-b4c06423efc4', 'Medanta The Medicity', 'Gurgaon, India', 'India', 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=800&auto=format&fit=crop&q=80', 'One of India''s largest multi-super specialty institutes, Medanta offers world-class medical care with 1250+ beds, 22 super-specialties and over 800 doctors led by Dr. Naresh Trehan.', 4.8, 2340, TRUE, TRUE, '["Cardiology", "Neurology", "Transplants", "Oncology", "Orthopedics"]', '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);
INSERT INTO public."Hospital" ("id", "name", "location", "country", "image", "description", "rating", "reviews", "accredited", "featured", "specialities", "createdAt", "updatedAt") VALUES ('92d08fbb-c85a-49f2-bf87-885dff2f7c14', 'Indraprastha Apollo Hospital', 'New Delhi, India', 'India', 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&auto=format&fit=crop&q=80', 'A flagship hospital of the Apollo Group, JCI accredited with 710 beds and 52 specialties. Pioneer in transplant surgeries and cardiac care in India.', 4.7, 3120, TRUE, TRUE, '["Cardiology", "Transplants", "Oncology", "Orthopedics", "Neurology"]', '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);
INSERT INTO public."Hospital" ("id", "name", "location", "country", "image", "description", "rating", "reviews", "accredited", "featured", "specialities", "createdAt", "updatedAt") VALUES ('8190e7c8-326f-4cab-abc7-7a2ea5ceea4f', 'Bumrungrad International Hospital', 'Bangkok, Thailand', 'Thailand', 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800&auto=format&fit=crop&q=80', 'World-renowned JCI accredited hospital treating over 1 million patients annually from 190+ countries. Leading destination for medical tourism in Asia.', 4.9, 5210, TRUE, TRUE, '["Cardiology", "Oncology", "Orthopedics", "Transplants", "Cosmetic Surgery"]', '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);
INSERT INTO public."Hospital" ("id", "name", "location", "country", "image", "description", "rating", "reviews", "accredited", "featured", "specialities", "createdAt", "updatedAt") VALUES ('9e5b3bb8-1422-45b2-906a-f6c20533412f', 'Artemis Hospital', 'Gurgaon, India', 'India', 'https://images.unsplash.com/photo-1512678080530-7760d81faba6?w=800&auto=format&fit=crop&q=80', 'JCI & NABH accredited 400-bed super-specialty hospital offering advanced medical care with state-of-the-art technology and internationally trained doctors.', 4.6, 1840, TRUE, TRUE, '["Cardiology", "Oncology", "Orthopedics", "Transplants"]', '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);
INSERT INTO public."Hospital" ("id", "name", "location", "country", "image", "description", "rating", "reviews", "accredited", "featured", "specialities", "createdAt", "updatedAt") VALUES ('ccff886c-beff-4a2b-b04b-8d8d16000f43', 'Max Super Specialty Hospital', 'Saket, New Delhi, India', 'India', 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&auto=format&fit=crop&q=80', '530+ bed NABH accredited hospital providing comprehensive super-specialty care. Known for cardiac sciences, oncology and transplant programs.', 4.7, 2560, TRUE, TRUE, '["Cardiology", "Oncology", "Transplants", "Neurology"]', '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);
INSERT INTO public."Hospital" ("id", "name", "location", "country", "image", "description", "rating", "reviews", "accredited", "featured", "specialities", "createdAt", "updatedAt") VALUES ('2e152513-b5aa-4299-ad56-d88e32a4fc32', 'BLK Super Speciality Hospital', 'New Delhi, India', 'India', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&auto=format&fit=crop&q=80', '650-bed NABH accredited super-specialty hospital renowned for its Bone Marrow Transplant centre, oncology and comprehensive cardiac care.', 4.7, 1980, TRUE, TRUE, '["Transplants", "Oncology", "Cardiology", "Orthopedics"]', '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);
INSERT INTO public."Hospital" ("id", "name", "location", "country", "image", "description", "rating", "reviews", "accredited", "featured", "specialities", "createdAt", "updatedAt") VALUES ('88e883ed-9e2b-4fcf-b563-25ba1b0daaee', 'Apollo Proton Cancer Centre', 'Chennai, India', 'India', 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=80', 'South Asia & Middle East''s first and only Proton Therapy centre. A dedicated comprehensive cancer care hospital with cutting-edge technology.', 4.8, 760, TRUE, TRUE, '["Oncology"]', '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);
INSERT INTO public."Hospital" ("id", "name", "location", "country", "image", "description", "rating", "reviews", "accredited", "featured", "specialities", "createdAt", "updatedAt") VALUES ('a4086ae6-ef09-4a02-9844-40deaf21dc80', 'Fortis Memorial Research Institute', 'Gurgaon, India', 'India', 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=800&auto=format&fit=crop&q=80', '1000-bed multi-super specialty quaternary care hospital, considered one of the best oncology and transplant centres in the region.', 4.6, 2100, TRUE, TRUE, '["Oncology", "Transplants", "Cardiology", "Neurology"]', '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);
INSERT INTO public."Hospital" ("id", "name", "location", "country", "image", "description", "rating", "reviews", "accredited", "featured", "specialities", "createdAt", "updatedAt") VALUES ('57958752-75cd-4d29-a292-b41732fef3ec', 'Kokilaben Dhirubhai Ambani Hospital', 'Mumbai, India', 'India', 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=800&auto=format&fit=crop&q=80', 'Western India''s premier quaternary care hospital with 750+ beds, featuring advanced robotic surgical suites and pediatric cardiac sciences.', 4.9, 2260, TRUE, TRUE, '["Robotic Surgery", "Pediatric Cardiac", "Oncology", "Transplants"]', '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);

-- Data for public."Doctor" (5 rows)
INSERT INTO public."Doctor" ("id", "name", "speciality", "hospital", "location", "image", "experience", "rating", "reviews", "qualifications", "about", "createdAt", "updatedAt") VALUES ('f1b01de7-6fbe-438b-8bd3-486e7afd827e', 'Dr. Naresh Trehan', 'Cardiology', 'Medanta The Medicity', 'Gurgaon, India', 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop&crop=face', 40, 4.9, 820, 'MBBS, MS, FRCS, FACS', 'Renowned cardiovascular and cardiothoracic surgeon with over 40 years of experience. Performed 50,000+ successful cardiac surgeries.', '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);
INSERT INTO public."Doctor" ("id", "name", "speciality", "hospital", "location", "image", "experience", "rating", "reviews", "qualifications", "about", "createdAt", "updatedAt") VALUES ('df939a82-20fb-446f-9c7f-271fd65f9a9a', 'Dr. Ashok Rajput', 'Oncology', 'BLK Super Speciality Hospital', 'New Delhi, India', 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=400&fit=crop&crop=face', 38, 4.8, 690, 'MS, MCh', 'Pioneer in surgical oncology in India, performing complex cancer surgeries including robotic and minimally invasive techniques.', '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);
INSERT INTO public."Doctor" ("id", "name", "speciality", "hospital", "location", "image", "experience", "rating", "reviews", "qualifications", "about", "createdAt", "updatedAt") VALUES ('5882e0aa-bda8-4964-8211-ed7cf8bbf768', 'Dr. Subhash Khanna', 'Orthopedics', 'Max Super Specialty Hospital', 'New Delhi, India', 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face', 30, 4.7, 430, 'MS, MCh', 'Leading joint replacement surgeon, having performed over 10,000 knee and hip replacement surgeries.', '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);
INSERT INTO public."Doctor" ("id", "name", "speciality", "hospital", "location", "image", "experience", "rating", "reviews", "qualifications", "about", "createdAt", "updatedAt") VALUES ('ce1e8a12-9ddd-4bb3-8b95-1ee5e3cea145', 'Dr. Sandeep Vaishya', 'Neurology', 'Fortis Memorial Research Institute', 'Gurgaon, India', 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face', 25, 4.8, 510, 'MCh, Fellowship Neurosurgery', 'Renowned neurosurgeon specializing in Gamma Knife surgery, brain tumors and spinal disorders.', '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);
INSERT INTO public."Doctor" ("id", "name", "speciality", "hospital", "location", "image", "experience", "rating", "reviews", "qualifications", "about", "createdAt", "updatedAt") VALUES ('94c1fb00-ca45-465d-9eb6-4c3ead4e6af5', 'Dr. Subodh Shukla', 'Transplants', 'Medanta The Medicity', 'Gurgaon, India', 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&h=400&fit=crop&crop=face', 28, 4.7, 380, 'MS, MCh', 'Expert liver transplant surgeon having performed 1500+ liver transplants with excellent success rates.', '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);

-- Data for public."Procedure" (8 rows)
INSERT INTO public."Procedure" ("id", "name", "category", "description", "image", "icon", "startingPrice", "inrPrice", "priceCurrency", "destinations", "duration", "createdAt", "updatedAt") VALUES ('b4aa004d-ffeb-406f-bef6-54db52cb5e61', 'CABG Surgery', 'Cardiology', 'Coronary Artery Bypass Graft surgery to improve blood flow to the heart by bypassing blocked arteries.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Heart', 4500, 373500, 'INR', '["India", "Turkey"]', '10-14 days', '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);
INSERT INTO public."Procedure" ("id", "name", "category", "description", "image", "icon", "startingPrice", "inrPrice", "priceCurrency", "destinations", "duration", "createdAt", "updatedAt") VALUES ('93e228f8-876f-469f-b831-2c15dc037781', 'Knee Replacement', 'Orthopedics', 'Total knee arthroplasty to replace damaged knee surfaces with metal and plastic components.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Bone', 4500, 373500, 'INR', '["India", "Turkey"]', '7-10 days', '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);
INSERT INTO public."Procedure" ("id", "name", "category", "description", "image", "icon", "startingPrice", "inrPrice", "priceCurrency", "destinations", "duration", "createdAt", "updatedAt") VALUES ('19872d36-6ff4-465b-94e4-f7831c6432d6', 'Liver Transplant', 'Transplants', 'Surgical replacement of a diseased liver with a healthy liver from a donor.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Dna', 35000, 2905000, 'INR', '["India", "Turkey"]', '30-45 days', '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);
INSERT INTO public."Procedure" ("id", "name", "category", "description", "image", "icon", "startingPrice", "inrPrice", "priceCurrency", "destinations", "duration", "createdAt", "updatedAt") VALUES ('6616b199-397e-4a65-91a2-b54e84fce793', 'Kidney Transplant', 'Transplants', 'Surgical procedure to place a healthy kidney from a donor into a patient with end-stage renal disease.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Dna', 14000, 1162000, 'INR', '["India", "Turkey"]', '20-30 days', '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);
INSERT INTO public."Procedure" ("id", "name", "category", "description", "image", "icon", "startingPrice", "inrPrice", "priceCurrency", "destinations", "duration", "createdAt", "updatedAt") VALUES ('fba24217-b034-4378-a42d-072f8310b74d', 'Brain Tumor Surgery', 'Neurology', 'Surgical removal of brain tumors using microsurgical and image-guided techniques.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Brain', 6500, 539500, 'INR', '["India", "Turkey"]', '10-14 days', '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);
INSERT INTO public."Procedure" ("id", "name", "category", "description", "image", "icon", "startingPrice", "inrPrice", "priceCurrency", "destinations", "duration", "createdAt", "updatedAt") VALUES ('5985a924-d979-4a61-93b5-9912dd49e7e7', 'Proton Beam Therapy', 'Oncology', 'Advanced radiation therapy using protons for precise tumor targeting with minimal side effects.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Activity', 35000, 2905000, 'INR', '["India"]', '30-45 days', '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);
INSERT INTO public."Procedure" ("id", "name", "category", "description", "image", "icon", "startingPrice", "inrPrice", "priceCurrency", "destinations", "duration", "createdAt", "updatedAt") VALUES ('b7294fc0-2a62-4996-9d21-f05cfa3153bf', 'Spinal Fusion Surgery', 'Orthopedics', 'Surgical fusion of vertebrae to treat spinal instability, disc disease and deformity.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Bone', 7500, 622500, 'INR', '["India", "Turkey"]', '10-14 days', '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);
INSERT INTO public."Procedure" ("id", "name", "category", "description", "image", "icon", "startingPrice", "inrPrice", "priceCurrency", "destinations", "duration", "createdAt", "updatedAt") VALUES ('30585cc6-2156-4586-87b9-cb0110e6a434', 'Bone Marrow Transplant', 'Transplants', 'Procedure to replace damaged or destroyed bone marrow with healthy stem cells.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Dna', 25000, 2075000, 'INR', '["India", "Turkey"]', '30-45 days', '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);

-- Data for public."Destination" (4 rows)
INSERT INTO public."Destination" ("id", "name", "country", "currency", "image", "description", "hospitals", "treatments", "createdAt", "updatedAt") VALUES ('0df51b53-50a5-4a16-8628-7b852e0d0829', 'India', 'India', 'INR', 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&auto=format&fit=crop&q=80', 'Top destination for affordable, world-class medical care with NABH & JCI accredited hospitals. Most popular for cardiac surgery, transplants and orthopedics.', 120, 350, '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);
INSERT INTO public."Destination" ("id", "name", "country", "currency", "image", "description", "hospitals", "treatments", "createdAt", "updatedAt") VALUES ('9da548ff-f68d-4773-b9f5-2eeed11eda85', 'Thailand', 'Thailand', 'INR', 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=800&auto=format&fit=crop&q=80', 'Renowned for exceptional healthcare infrastructure and hospitality. JCI accredited hospitals attract over 2 million medical tourists annually.', 65, 280, '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);
INSERT INTO public."Destination" ("id", "name", "country", "currency", "image", "description", "hospitals", "treatments", "createdAt", "updatedAt") VALUES ('583f1404-8384-4427-9e6e-74efb1690c6b', 'Turkey', 'Turkey', 'INR', 'https://images.unsplash.com/photo-1527838832700-5059252407fa?w=800&auto=format&fit=crop&q=80', 'Bridge between Europe and Asia offering advanced medical treatments including hair transplants, cosmetic surgery and oncology at competitive prices.', 50, 220, '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);
INSERT INTO public."Destination" ("id", "name", "country", "currency", "image", "description", "hospitals", "treatments", "createdAt", "updatedAt") VALUES ('c6fea3bf-4954-4ddf-94c2-01c958eff805', 'United Arab Emirates', 'UAE', 'INR', 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&auto=format&fit=crop&q=80', 'Premium healthcare destination with state-of-the-art hospitals in Dubai and Abu Dhabi. Popular for advanced cardiac, fertility and orthopedic treatments.', 40, 180, '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);

-- Data for public."Article" (2 rows)
INSERT INTO public."Article" ("id", "title", "excerpt", "content", "image", "category", "author", "publishedAt", "readTime", "createdAt", "updatedAt") VALUES ('ccf81ddb-6347-4fc9-9e59-d9d555f6b1b0', 'Tetralogy of Fallot Surgery Survival Rate in India', 'Tetralogy of Fallot Surgery Success Rate in India. Fallot''s tetralogy is a difficult and uncommon condition that can only be addressed by surgery.', 'Tetralogy of Fallot (TOF) is a congenital heart defect that affects approximately 5 in every 10,000 babies. India offers world-class cardiac surgery at significantly lower costs than Western countries.', 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=80', 'Cardiology', 'Dr. Muthu Jothi', '2026-09-02T17:22:28.170Z'::timestamptz, 7, '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);
INSERT INTO public."Article" ("id", "title", "excerpt", "content", "image", "category", "author", "publishedAt", "readTime", "createdAt", "updatedAt") VALUES ('ec5bf7bf-3be6-4082-92ab-2b0e6308592e', 'Best Hospitals for Knee Replacement in India', 'Discover the top accredited hospitals for knee replacement surgery in India, with costs starting at ₹3,75,000.', 'Knee replacement surgery in India has become increasingly popular among international patients due to the combination of affordable pricing and world-class medical care.', 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&auto=format&fit=crop&q=80', 'Orthopedics', 'MediserveIndia Editorial', '2026-09-02T17:22:28.170Z'::timestamptz, 7, '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);

-- Data for public."Testimonial" (6 rows)
INSERT INTO public."Testimonial" ("id", "patientName", "country", "flag", "treatment", "hospital", "image", "rating", "content", "createdAt", "updatedAt") VALUES ('f054c772-260d-434a-b088-a691fc596952', 'Rajesh Sharma', 'New Delhi, India', '🇮🇳', 'CABG Cardiac Bypass Surgery', 'Medanta The Medicity, Gurugram', '/images/testimonials/rajesh.jpg', 5, 'MediserveIndia made my cardiac surgery journey completely stress-free. From coordinating the second opinion to hospital admission under Dr. Trehan, everything was smooth and transparent.', '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);
INSERT INTO public."Testimonial" ("id", "patientName", "country", "flag", "treatment", "hospital", "image", "rating", "content", "createdAt", "updatedAt") VALUES ('0dbe7463-6656-4890-bed8-ce3e5b5a3e6d', 'Priya Venkataraman', 'Chennai, India', '🇮🇳', 'Living Donor Liver Transplant', 'Indraprastha Apollo Hospital', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face', 5, 'When my father needed a living donor liver transplant, our medical coordinator obtained itemized quotes from 3 top hospitals within 24 hours. The clinical team provided exceptional care.', '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);
INSERT INTO public."Testimonial" ("id", "patientName", "country", "flag", "treatment", "hospital", "image", "rating", "content", "createdAt", "updatedAt") VALUES ('003a23e6-6421-4176-950c-580154e5ca53', 'Amitabh Sen', 'Kolkata, India', '🇮🇳', 'Robotic Knee Replacement', 'Max Super Specialty Hospital, Saket', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face', 5, 'After my bilateral robotic knee replacement at Max Hospital, I was walking pain-free within 48 hours. Zero extra agent markups and complete price transparency.', '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);
INSERT INTO public."Testimonial" ("id", "patientName", "country", "flag", "treatment", "hospital", "image", "rating", "content", "createdAt", "updatedAt") VALUES ('e458f9ba-009b-4400-bb77-59520204cc15', 'Sunita Deshmukh', 'Mumbai, India', '🇮🇳', 'Proton Beam Cancer Therapy', 'Apollo Proton Cancer Centre, Chennai', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=face', 5, 'The dedicated coordinator guided us step-by-step through our oncology consultations. Advanced precision proton therapy cured the tumor with minimal side effects.', '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);
INSERT INTO public."Testimonial" ("id", "patientName", "country", "flag", "treatment", "hospital", "image", "rating", "content", "createdAt", "updatedAt") VALUES ('3fe513e1-9da1-4c94-aefc-2e170f5d8505', 'Vikram Malhotra', 'Bengaluru, India', '🇮🇳', 'Bone Marrow Transplant', 'BLK-Max Super Speciality Hospital', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face', 5, 'Our medical advisor was available 24/7 on WhatsApp. The pediatric BMT team at BLK was world-class and the transparent cost estimate saved our family from unexpected hospital bills.', '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);
INSERT INTO public."Testimonial" ("id", "patientName", "country", "flag", "treatment", "hospital", "image", "rating", "content", "createdAt", "updatedAt") VALUES ('161500c3-2735-4b37-8566-59b40b82fe72', 'Ananya Bannerjee', 'Hyderabad, India', '🇮🇳', 'Complex Neuro-Vascular Surgery', 'Artemis Hospital, Gurugram', 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop&crop=face', 5, 'The care desk coordination was seamless. Dr. Vaishya and the neurosurgical ICU team provided unmatched clinical attention and round-the-clock care.', '2026-09-02T17:22:28.170Z'::timestamptz, '2026-09-02T17:22:28.170Z'::timestamptz);

-- Data for public."QuoteRequest" (5 rows)
INSERT INTO public."QuoteRequest" ("id", "name", "email", "phone", "country", "procedure", "message", "status", "createdAt", "updatedAt") VALUES ('0e764694-a623-46ae-b16f-2a2980f95f74', 'Test Lead', 'test@example.com', '+91 9876543210', 'India', 'Cardiology', 'Test inquiry from hero form', 'new', '2026-09-02T17:32:40.888Z'::timestamptz, '2026-09-02T17:32:40.888Z'::timestamptz);
INSERT INTO public."QuoteRequest" ("id", "name", "email", "phone", "country", "procedure", "message", "status", "createdAt", "updatedAt") VALUES ('qr-44vra9crj', 'Test Hero Lead', 'hero@test.com', '+91 9988776655', 'India', 'Cardiology', 'Direct quote test', 'new', '2026-09-02T17:32:54.103Z'::timestamptz, '2026-09-02T17:32:54.103Z'::timestamptz);
INSERT INTO public."QuoteRequest" ("id", "name", "email", "phone", "country", "procedure", "message", "status", "createdAt", "updatedAt") VALUES ('qr-ctqp9q4nd', 'Hero Form Patient', 'patient.hero@example.com', '+91 9876543210', 'Kenya', 'Orthopedics & Knee/Hip Replacement', 'Looking for total knee replacement cost estimate and surgeon availability.', 'new', '2026-09-02T17:35:55.459Z'::timestamptz, '2026-09-02T17:35:55.459Z'::timestamptz);
INSERT INTO public."QuoteRequest" ("id", "name", "email", "phone", "country", "procedure", "message", "status", "createdAt", "updatedAt") VALUES ('qr-91wx0zgta', 'Ananya Rao', 'ananya.rao@example.com', '+91 9811223344', 'India', 'Cardiology & Heart Bypass (CABG)', 'Bilateral knee replacement quotation', 'new', '2026-09-02T17:38:19.543Z'::timestamptz, '2026-09-02T17:38:19.543Z'::timestamptz);
INSERT INTO public."QuoteRequest" ("id", "name", "email", "phone", "country", "procedure", "message", "status", "createdAt", "updatedAt") VALUES ('qr-eh12duiaa', 'Sarah Jenkins', 'sarah.jenkins@example.com', '+1 415 555 2671', 'India', 'Cardiology & Heart Bypass (CABG)', 'Inquiring for robotic spine surgery package in New Delhi.', 'new', '2026-09-02T18:25:57.974Z'::timestamptz, '2026-09-02T18:25:57.974Z'::timestamptz);

