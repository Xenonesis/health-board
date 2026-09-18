-- ====================================================================
-- MediserveIndia Full Supabase Database SQL
-- ====================================================================
-- Contains:
--  1. Schema
--  2. Indexes
--  3. Seed data
--  4. RLS + public-read/insert policies
-- ====================================================================

-- 1. Schema
-- ====================================================================

CREATE TABLE IF NOT EXISTS "Hospital" (
  "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "name" TEXT NOT NULL,
  "location" TEXT NOT NULL,
  "country" TEXT NOT NULL,
  "image" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "rating" DOUBLE PRECISION NOT NULL DEFAULT 4.5,
  "reviews" INTEGER NOT NULL DEFAULT 0,
  "accredited" BOOLEAN NOT NULL DEFAULT true,
  "featured" BOOLEAN NOT NULL DEFAULT false,
  "specialities" TEXT NOT NULL,
  "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "Doctor" (
  "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "name" TEXT NOT NULL,
  "speciality" TEXT NOT NULL,
  "hospital" TEXT NOT NULL,
  "location" TEXT NOT NULL,
  "image" TEXT NOT NULL,
  "experience" INTEGER NOT NULL DEFAULT 10,
  "rating" DOUBLE PRECISION NOT NULL DEFAULT 4.5,
  "reviews" INTEGER NOT NULL DEFAULT 0,
  "qualifications" TEXT NOT NULL,
  "about" TEXT NOT NULL,
  "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "Procedure" (
  "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "name" TEXT NOT NULL,
  "category" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "image" TEXT NOT NULL,
  "icon" TEXT NOT NULL,
  "startingPrice" INTEGER NOT NULL,
  "inrPrice" INTEGER,
  "priceCurrency" TEXT NOT NULL DEFAULT 'INR',
  "destinations" TEXT NOT NULL,
  "duration" TEXT NOT NULL,
  "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "Article" (
  "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "title" TEXT NOT NULL,
  "excerpt" TEXT NOT NULL,
  "content" TEXT NOT NULL,
  "image" TEXT NOT NULL,
  "category" TEXT NOT NULL,
  "author" TEXT NOT NULL,
  "publishedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  "readTime" INTEGER NOT NULL DEFAULT 5,
  "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "Testimonial" (
  "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "patientName" TEXT NOT NULL,
  "country" TEXT NOT NULL,
  "flag" TEXT NOT NULL,
  "treatment" TEXT NOT NULL,
  "hospital" TEXT NOT NULL,
  "image" TEXT NOT NULL,
  "rating" INTEGER NOT NULL DEFAULT 5,
  "content" TEXT NOT NULL,
  "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "PatientReview" (
  "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "patientName" TEXT NOT NULL,
  "country" TEXT NOT NULL,
  "treatment" TEXT NOT NULL,
  "hospital" TEXT NOT NULL,
  "rating" INTEGER NOT NULL DEFAULT 5,
  "title" TEXT NOT NULL,
  "content" TEXT NOT NULL,
  "helpful" INTEGER NOT NULL DEFAULT 0,
  "verified" BOOLEAN NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "QuoteRequest" (
  "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "name" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "phone" TEXT NOT NULL,
  "country" TEXT NOT NULL,
  "procedure" TEXT NOT NULL,
  "message" TEXT NOT NULL,
  "status" TEXT NOT NULL DEFAULT 'new',
  "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "Destination" (
  "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "name" TEXT NOT NULL,
  "country" TEXT NOT NULL,
  "currency" TEXT NOT NULL DEFAULT 'INR',
  "image" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "hospitals" INTEGER NOT NULL DEFAULT 0,
  "treatments" INTEGER NOT NULL DEFAULT 0,
  "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "MedicalInquiry" (
  "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "referenceNumber" TEXT UNIQUE NOT NULL,
  "patientName" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "phone" TEXT NOT NULL,
  "whatsapp" TEXT NOT NULL,
  "country" TEXT NOT NULL,
  "city" TEXT,
  "age" INTEGER NOT NULL,
  "gender" TEXT NOT NULL,
  "treatmentId" TEXT,
  "treatmentName" TEXT NOT NULL,
  "treatmentOther" TEXT,
  "diagnosis" TEXT NOT NULL,
  "medicalHistory" TEXT,
  "currentCondition" TEXT,
  "preferredHospitalId" TEXT,
  "preferredHospitalName" TEXT,
  "preferredCity" TEXT,
  "travelTimeline" TEXT,
  "additionalNotes" TEXT,
  "status" TEXT NOT NULL DEFAULT 'New',
  "assignedTo" TEXT,
  "staffNotes" TEXT,
  "nextFollowUpAt" TIMESTAMP WITH TIME ZONE,
  "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "MedicalReport" (
  "id" TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "inquiryId" TEXT NOT NULL REFERENCES "MedicalInquiry"("id") ON DELETE CASCADE,
  "fileName" TEXT NOT NULL,
  "storagePath" TEXT NOT NULL,
  "fileType" TEXT NOT NULL,
  "fileSize" INTEGER NOT NULL,
  "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- ====================================================================
-- 2. Indexes
-- ====================================================================

CREATE INDEX IF NOT EXISTS "idx_inquiry_reference" ON "MedicalInquiry" ("referenceNumber");
CREATE INDEX IF NOT EXISTS "idx_inquiry_status" ON "MedicalInquiry" ("status");
CREATE INDEX IF NOT EXISTS "idx_inquiry_created" ON "MedicalInquiry" ("createdAt" DESC);
CREATE INDEX IF NOT EXISTS "idx_report_inquiry" ON "MedicalReport" ("inquiryId");
CREATE INDEX IF NOT EXISTS "idx_procedure_category" ON "Procedure" ("category");
CREATE INDEX IF NOT EXISTS "idx_doctor_speciality" ON "Doctor" ("speciality");
CREATE INDEX IF NOT EXISTS "idx_hospital_featured" ON "Hospital" ("featured");

-- ====================================================================
-- 3. Seed Data
-- ====================================================================

-- Hospitals
DELETE FROM "Hospital";
INSERT INTO "Hospital" ("name", "location", "country", "image", "description", "rating", "reviews", "featured", "specialities") VALUES
('Medanta The Medicity', 'Gurgaon, India', 'India', 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=800&auto=format&fit=crop&q=80', 'One of India''s largest multi-super specialty institutes, Medanta offers world-class medical care with 1250+ beds, 22 super-specialties and over 800 doctors led by Dr. Naresh Trehan.', 4.8, 2340, true, '["Cardiology", "Neurology", "Transplants", "Oncology", "Orthopedics"]'),
('Indraprastha Apollo Hospital', 'New Delhi, India', 'India', 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&auto=format&fit=crop&q=80', 'A flagship hospital of the Apollo Group, JCI accredited with 710 beds and 52 specialties. Pioneer in transplant surgeries and cardiac care in India.', 4.7, 3120, true, '["Cardiology", "Transplants", "Oncology", "Orthopedics", "Neurology"]'),
('Bumrungrad International Hospital', 'Bangkok, Thailand', 'Thailand', 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800&auto=format&fit=crop&q=80', 'World-renowned JCI accredited hospital treating over 1 million patients annually from 190+ countries. Leading destination for medical tourism in Asia.', 4.9, 5210, true, '["Cardiology", "Oncology", "Orthopedics", "Transplants", "Cosmetic Surgery"]'),
('Artemis Hospital', 'Gurgaon, India', 'India', 'https://images.unsplash.com/photo-1512678080530-7760d81faba6?w=800&auto=format&fit=crop&q=80', 'JCI & NABH accredited 400-bed super-specialty hospital offering advanced medical care with state-of-the-art technology and internationally trained doctors.', 4.6, 1840, true, '["Cardiology", "Oncology", "Orthopedics", "Transplants"]'),
('Max Super Specialty Hospital', 'Saket, New Delhi, India', 'India', 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&auto=format&fit=crop&q=80', '530+ bed NABH accredited hospital providing comprehensive super-specialty care. Known for cardiac sciences, oncology and transplant programs.', 4.7, 2560, true, '["Cardiology", "Oncology", "Transplants", "Neurology"]'),
('BLK Super Speciality Hospital', 'New Delhi, India', 'India', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&auto=format&fit=crop&q=80', '650-bed NABH accredited super-specialty hospital renowned for its Bone Marrow Transplant centre, oncology and comprehensive cardiac care.', 4.7, 1980, true, '["Transplants", "Oncology", "Cardiology", "Orthopedics"]'),
('Apollo Proton Cancer Centre', 'Chennai, India', 'India', 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=80', 'South Asia & Middle East''s first and only Proton Therapy centre. A dedicated comprehensive cancer care hospital with cutting-edge technology.', 4.8, 760, true, '["Oncology"]'),
('Fortis Memorial Research Institute', 'Gurgaon, India', 'India', 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=800&auto=format&fit=crop&q=80', '1000-bed multi-super specialty quaternary care hospital, considered one of the best oncology and transplant centres in the region.', 4.6, 2100, true, '["Oncology", "Transplants", "Cardiology", "Neurology"]'),
('Kokilaben Dhirubhai Ambani Hospital', 'Mumbai, India', 'India', 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=800&auto=format&fit=crop&q=80', 'Western India''s premier quaternary care hospital with 750+ beds, featuring advanced robotic surgical suites and pediatric cardiac sciences.', 4.9, 2260, true, '["Robotic Surgery", "Pediatric Cardiac", "Oncology", "Transplants"]');

-- Destinations
DELETE FROM "Destination";
INSERT INTO "Destination" ("name", "country", "image", "description", "hospitals", "treatments") VALUES
('India', 'India', 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&auto=format&fit=crop&q=80', 'Top destination for affordable, world-class medical care with NABH & JCI accredited hospitals. Most popular for cardiac surgery, transplants and orthopedics.', 120, 350),
('Thailand', 'Thailand', 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=800&auto=format&fit=crop&q=80', 'Renowned for exceptional healthcare infrastructure and hospitality. JCI accredited hospitals attract over 2 million medical tourists annually.', 65, 280),
('Turkey', 'Turkey', 'https://images.unsplash.com/photo-1527838832700-5059252407fa?w=800&auto=format&fit=crop&q=80', 'Bridge between Europe and Asia offering advanced medical treatments including hair transplants, cosmetic surgery and oncology at competitive prices.', 50, 220),
('United Arab Emirates', 'UAE', 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&auto=format&fit=crop&q=80', 'Premium healthcare destination with state-of-the-art hospitals in Dubai and Abu Dhabi. Popular for advanced cardiac, fertility and orthopedic treatments.', 40, 180);

-- Testimonials
DELETE FROM "Testimonial";
INSERT INTO "Testimonial" ("patientName", "country", "flag", "treatment", "hospital", "image", "rating", "content") VALUES
('Rajesh Sharma', 'New Delhi, India', '🇮🇳', 'CABG Cardiac Bypass Surgery', 'Medanta The Medicity, Gurugram', '/images/testimonials/rajesh.jpg', 5, 'MediserveIndia made my cardiac surgery journey completely stress-free. From coordinating the second opinion to hospital admission under Dr. Trehan, everything was smooth and transparent.'),
('Priya Venkataraman', 'Chennai, India', '🇮🇳', 'Living Donor Liver Transplant', 'Indraprastha Apollo Hospital', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face', 5, 'When my father needed a living donor liver transplant, our medical coordinator obtained itemized quotes from 3 top hospitals within 24 hours. The clinical team provided exceptional care.'),
('Amitabh Sen', 'Kolkata, India', '🇮🇳', 'Robotic Knee Replacement', 'Max Super Specialty Hospital, Saket', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face', 5, 'After my bilateral robotic knee replacement at Max Hospital, I was walking pain-free within 48 hours. Zero extra agent markups and complete price transparency.'),
('Sunita Deshmukh', 'Mumbai, India', '🇮🇳', 'Proton Beam Cancer Therapy', 'Apollo Proton Cancer Centre, Chennai', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=face', 5, 'The dedicated coordinator guided us step-by-step through our oncology consultations. Advanced precision proton therapy cured the tumor with minimal side effects.'),
('Vikram Malhotra', 'Bengaluru, India', '🇮🇳', 'Bone Marrow Transplant', 'BLK-Max Super Speciality Hospital', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face', 5, 'Our medical advisor was available 24/7 on WhatsApp. The pediatric BMT team at BLK was world-class and the transparent cost estimate saved our family from unexpected hospital bills.'),
('Ananya Bannerjee', 'Hyderabad, India', '🇮🇳', 'Complex Neuro-Vascular Surgery', 'Artemis Hospital, Gurugram', 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop&crop=face', 5, 'The care desk coordination was seamless. Dr. Vaishya and the neurosurgical ICU team provided unmatched clinical attention and round-the-clock care.');

-- Doctors
DELETE FROM "Doctor";
INSERT INTO "Doctor" ("name", "speciality", "hospital", "location", "image", "experience", "rating", "reviews", "qualifications", "about") VALUES
('Dr. Naresh Trehan', 'Cardiology', 'Medanta The Medicity', 'Gurgaon, India', 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop&crop=face', 40, 4.9, 820, 'MBBS, MS, FRCS, FACS', 'Renowned cardiovascular and cardiothoracic surgeon with over 40 years of experience. Performed 50,000+ successful cardiac surgeries.'),
('Dr. Ashok Rajput', 'Oncology', 'BLK Super Speciality Hospital', 'New Delhi, India', 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=400&fit=crop&crop=face', 38, 4.8, 690, 'MS, MCh', 'Pioneer in surgical oncology in India, performing complex cancer surgeries including robotic and minimally invasive techniques.'),
('Dr. Subhash Khanna', 'Orthopedics', 'Max Super Specialty Hospital', 'New Delhi, India', 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face', 30, 4.7, 430, 'MS, MCh', 'Leading joint replacement surgeon, having performed over 10,000 knee and hip replacement surgeries.'),
('Dr. Sandeep Vaishya', 'Neurology', 'Fortis Memorial Research Institute', 'Gurgaon, India', 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face', 25, 4.8, 510, 'MCh, Fellowship Neurosurgery', 'Renowned neurosurgeon specializing in Gamma Knife surgery, brain tumors and spinal disorders.'),
('Dr. Subodh Shukla', 'Transplants', 'Medanta The Medicity', 'Gurgaon, India', 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&h=400&fit=crop&crop=face', 28, 4.7, 380, 'MS, MCh', 'Expert liver transplant surgeon having performed 1500+ liver transplants with excellent success rates.');

-- Procedures
DELETE FROM "Procedure";
INSERT INTO "Procedure" ("name", "category", "description", "icon", "startingPrice", "inrPrice", "priceCurrency", "destinations", "duration", "image") VALUES
('CABG Surgery', 'Cardiology', 'Coronary Artery Bypass Graft surgery to improve blood flow to the heart by bypassing blocked arteries.', 'Heart', 4500, 373500, 'INR', '["India", "Turkey"]', '10-14 days', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80'),
('Knee Replacement', 'Orthopedics', 'Total knee arthroplasty to replace damaged knee surfaces with metal and plastic components.', 'Bone', 4500, 373500, 'INR', '["India", "Turkey"]', '7-10 days', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80'),
('Liver Transplant', 'Transplants', 'Surgical replacement of a diseased liver with a healthy liver from a donor.', 'Dna', 35000, 2905000, 'INR', '["India", "Turkey"]', '30-45 days', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80'),
('Kidney Transplant', 'Transplants', 'Surgical procedure to place a healthy kidney from a donor into a patient with end-stage renal disease.', 'Dna', 14000, 1162000, 'INR', '["India", "Turkey"]', '20-30 days', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80'),
('Brain Tumor Surgery', 'Neurology', 'Surgical removal of brain tumors using microsurgical and image-guided techniques.', 'Brain', 6500, 539500, 'INR', '["India", "Turkey"]', '10-14 days', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80'),
('Proton Beam Therapy', 'Oncology', 'Advanced radiation therapy using protons for precise tumor targeting with minimal side effects.', 'Activity', 35000, 2905000, 'INR', '["India"]', '30-45 days', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80'),
('Spinal Fusion Surgery', 'Orthopedics', 'Surgical fusion of vertebrae to treat spinal instability, disc disease and deformity.', 'Bone', 7500, 622500, 'INR', '["India", "Turkey"]', '10-14 days', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80'),
('Bone Marrow Transplant', 'Transplants', 'Procedure to replace damaged or destroyed bone marrow with healthy stem cells.', 'Dna', 25000, 2075000, 'INR', '["India", "Turkey"]', '30-45 days', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80');

-- Articles
DELETE FROM "Article";
INSERT INTO "Article" ("title", "excerpt", "content", "image", "category", "author", "publishedAt", "readTime") VALUES
('Tetralogy of Fallot Surgery Survival Rate in India', 'Tetralogy of Fallot Surgery Success Rate in India. Fallot''s tetralogy is a difficult and uncommon condition that can only be addressed by surgery.', 'Tetralogy of Fallot (TOF) is a congenital heart defect that affects approximately 5 in every 10,000 babies. India offers world-class cardiac surgery at significantly lower costs than Western countries.', 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=80', 'Cardiology', 'Dr. Muthu Jothi', NOW(), 7),
('Best Hospitals for Knee Replacement in India', 'Discover the top accredited hospitals for knee replacement surgery in India, with costs starting at ₹3,75,000.', 'Knee replacement surgery in India has become increasingly popular among international patients due to the combination of affordable pricing and world-class medical care.', 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&auto=format&fit=crop&q=80', 'Orthopedics', 'MediserveIndia Editorial', NOW(), 7);

-- Patient Reviews
DELETE FROM "PatientReview";
INSERT INTO "PatientReview" ("patientName", "country", "treatment", "hospital", "rating", "title", "content", "helpful", "verified") VALUES
('Rajesh Sharma', 'New Delhi, India', 'CABG Cardiac Bypass Surgery', 'Medanta The Medicity, Gurugram', 5, 'Seamless cardiac surgery journey', 'MediserveIndia made my cardiac surgery journey completely stress-free. From coordinating the second opinion to hospital admission under Dr. Trehan, everything was smooth and transparent.', 12, true),
('Priya Venkataraman', 'Chennai, India', 'Living Donor Liver Transplant', 'Indraprastha Apollo Hospital', 5, 'World-class transplant coordination', 'When my father needed a living donor liver transplant, our medical coordinator obtained itemized quotes from 3 top hospitals within 24 hours. The clinical team provided exceptional care.', 9, true),
('Amitabh Sen', 'Kolkata, India', 'Robotic Knee Replacement', 'Max Super Specialty Hospital, Saket', 5, 'Walking pain-free after knee surgery', 'After my bilateral robotic knee replacement at Max Hospital, I was walking pain-free within 48 hours. Zero extra agent markups and complete price transparency.', 7, true),
('Sunita Deshmukh', 'Mumbai, India', 'Proton Beam Cancer Therapy', 'Apollo Proton Cancer Centre, Chennai', 5, 'Guided oncology support', 'The dedicated coordinator guided us step-by-step through our oncology consultations. Advanced precision proton therapy cured the tumor with minimal side effects.', 11, true),
('Vikram Malhotra', 'Bengaluru, India', 'Bone Marrow Transplant', 'BLK-Max Super Speciality Hospital', 5, 'Transparent BMT costs and support', 'Our medical advisor was available 24/7 on WhatsApp. The pediatric BMT team at BLK was world-class and the transparent cost estimate saved our family from unexpected hospital bills.', 8, true),
('Ananya Bannerjee', 'Hyderabad, India', 'Complex Neuro-Vascular Surgery', 'Artemis Hospital, Gurugram', 5, 'Seamless neurosurgery care', 'The care desk coordination was seamless. Dr. Vaishya and the neurosurgical ICU team provided unmatched clinical attention and round-the-clock care.', 6, true);

-- ====================================================================
-- 4. RLS + Public Access Policies
-- ====================================================================

ALTER TABLE "Hospital" ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public Read Hospitals" ON "Hospital";
CREATE POLICY "Public Read Hospitals" ON "Hospital" FOR SELECT USING (true);

ALTER TABLE "Doctor" ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public Read Doctors" ON "Doctor";
CREATE POLICY "Public Read Doctors" ON "Doctor" FOR SELECT USING (true);

ALTER TABLE "Procedure" ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public Read Procedures" ON "Procedure";
CREATE POLICY "Public Read Procedures" ON "Procedure" FOR SELECT USING (true);

ALTER TABLE "Article" ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public Read Articles" ON "Article";
CREATE POLICY "Public Read Articles" ON "Article" FOR SELECT USING (true);

ALTER TABLE "Destination" ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public Read Destinations" ON "Destination";
CREATE POLICY "Public Read Destinations" ON "Destination" FOR SELECT USING (true);

ALTER TABLE "Testimonial" ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public Read Testimonials" ON "Testimonial";
CREATE POLICY "Public Read Testimonials" ON "Testimonial" FOR SELECT USING (true);

ALTER TABLE "PatientReview" ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public Read Reviews" ON "PatientReview";
CREATE POLICY "Public Read Reviews" ON "PatientReview" FOR SELECT USING (true);

ALTER TABLE "MedicalInquiry" ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public Insert Inquiry" ON "MedicalInquiry";
CREATE POLICY "Public Insert Inquiry" ON "MedicalInquiry" FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "Public Read Inquiry" ON "MedicalInquiry";
CREATE POLICY "Public Read Inquiry" ON "MedicalInquiry" FOR SELECT USING (true);

ALTER TABLE "MedicalReport" ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public Insert Report" ON "MedicalReport";
CREATE POLICY "Public Insert Report" ON "MedicalReport" FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "Public Read Report" ON "MedicalReport";
CREATE POLICY "Public Read Report" ON "MedicalReport" FOR SELECT USING (true);

ALTER TABLE "QuoteRequest" ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public Insert Quote" ON "QuoteRequest";
CREATE POLICY "Public Insert Quote" ON "QuoteRequest" FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "Public Read Quote" ON "QuoteRequest";
CREATE POLICY "Public Read Quote" ON "QuoteRequest" FOR SELECT USING (true);
