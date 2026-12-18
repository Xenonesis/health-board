-- ==============================================================================
-- COMPLETE MEDISERVE SUPABASE SQL DEPLOYMENT SCRIPT
-- Generated on: 2026-10-18
-- Includes: Tables, Indexes, RLS Policies, 37 Hospitals, 60 Doctors, Procedures, Destinations
-- ==============================================================================

-- Enable Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Destination
CREATE TABLE IF NOT EXISTS "Destination" (
    "id" TEXT PRIMARY KEY,
    "name" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "currency" TEXT NOT NULL DEFAULT 'USD',
    "image" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "hospitals" INTEGER NOT NULL DEFAULT 0,
    "treatments" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Hospital
CREATE TABLE IF NOT EXISTS "Hospital" (
    "id" TEXT PRIMARY KEY,
    "name" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "country" TEXT NOT NULL DEFAULT 'India',
    "image" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "rating" DOUBLE PRECISION NOT NULL DEFAULT 4.5,
    "reviews" INTEGER NOT NULL DEFAULT 0,
    "accredited" BOOLEAN NOT NULL DEFAULT TRUE,
    "featured" BOOLEAN NOT NULL DEFAULT FALSE,
    "specialities" JSONB,
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Doctor
CREATE TABLE IF NOT EXISTS "Doctor" (
    "id" TEXT PRIMARY KEY,
    "name" TEXT NOT NULL,
    "speciality" TEXT NOT NULL,
    "hospital" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "image" TEXT NOT NULL,
    "experience" INTEGER NOT NULL DEFAULT 10,
    "rating" DOUBLE PRECISION NOT NULL DEFAULT 4.8,
    "reviews" INTEGER NOT NULL DEFAULT 0,
    "qualifications" TEXT NOT NULL,
    "about" TEXT NOT NULL,
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Procedure
CREATE TABLE IF NOT EXISTS "Procedure" (
    "id" TEXT PRIMARY KEY,
    "name" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "image" TEXT NOT NULL,
    "icon" TEXT,
    "startingPrice" DOUBLE PRECISION NOT NULL,
    "inrPrice" DOUBLE PRECISION,
    "priceCurrency" TEXT NOT NULL DEFAULT 'USD',
    "destinations" JSONB,
    "duration" TEXT NOT NULL,
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Article
CREATE TABLE IF NOT EXISTS "Article" (
    "id" TEXT PRIMARY KEY,
    "title" TEXT NOT NULL,
    "excerpt" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "image" TEXT NOT NULL,
    "readTime" TEXT NOT NULL,
    "publishedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. MedicalInquiry
CREATE TABLE IF NOT EXISTS "MedicalInquiry" (
    "id" TEXT PRIMARY KEY,
    "referenceNumber" TEXT UNIQUE NOT NULL,
    "patientName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "phone" TEXT,
    "whatsapp" TEXT,
    "city" TEXT,
    "age" INTEGER,
    "gender" TEXT,
    "treatmentId" TEXT,
    "treatmentName" TEXT NOT NULL,
    "treatmentOther" TEXT,
    "diagnosis" TEXT,
    "medicalHistory" TEXT,
    "currentCondition" TEXT,
    "preferredHospital" TEXT,
    "preferredCity" TEXT,
    "travelTimeline" TEXT,
    "additionalNotes" TEXT,
    "status" TEXT NOT NULL DEFAULT 'NEW',
    "staffNotes" TEXT,
    "nextFollowUpAt" TIMESTAMPTZ,
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. MedicalReport
CREATE TABLE IF NOT EXISTS "MedicalReport" (
    "id" TEXT PRIMARY KEY,
    "inquiryId" TEXT NOT NULL REFERENCES "MedicalInquiry"("id") ON DELETE CASCADE,
    "fileName" TEXT NOT NULL,
    "fileSize" INTEGER NOT NULL,
    "fileType" TEXT NOT NULL,
    "storagePath" TEXT NOT NULL,
    "uploadedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. QuoteRequest
CREATE TABLE IF NOT EXISTS "QuoteRequest" (
    "id" TEXT PRIMARY KEY,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "procedure" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'NEW',
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. PatientReview
CREATE TABLE IF NOT EXISTS "PatientReview" (
    "id" TEXT PRIMARY KEY,
    "patientName" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "treatment" TEXT NOT NULL,
    "hospital" TEXT NOT NULL,
    "rating" DOUBLE PRECISION NOT NULL DEFAULT 5.0,
    "title" TEXT,
    "content" TEXT NOT NULL,
    "helpful" INTEGER NOT NULL DEFAULT 0,
    "verified" BOOLEAN NOT NULL DEFAULT TRUE,
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. Testimonial
CREATE TABLE IF NOT EXISTS "Testimonial" (
    "id" TEXT PRIMARY KEY,
    "name" TEXT NOT NULL,
    "role" TEXT,
    "content" TEXT NOT NULL,
    "avatar" TEXT,
    "rating" DOUBLE PRECISION NOT NULL DEFAULT 5.0,
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Performance Indexes
CREATE INDEX IF NOT EXISTS "idx_hospital_country" ON "Hospital"("country");
CREATE INDEX IF NOT EXISTS "idx_hospital_rating" ON "Hospital"("rating" DESC);
CREATE INDEX IF NOT EXISTS "idx_doctor_speciality" ON "Doctor"("speciality");
CREATE INDEX IF NOT EXISTS "idx_doctor_hospital" ON "Doctor"("hospital");
CREATE INDEX IF NOT EXISTS "idx_procedure_category" ON "Procedure"("category");
CREATE INDEX IF NOT EXISTS "idx_medical_inquiry_ref" ON "MedicalInquiry"("referenceNumber");
CREATE INDEX IF NOT EXISTS "idx_medical_inquiry_status" ON "MedicalInquiry"("status");

-- Enable Row Level Security (RLS)
ALTER TABLE "Destination" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Hospital" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Doctor" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Procedure" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Article" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "MedicalInquiry" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "MedicalReport" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "QuoteRequest" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "PatientReview" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Testimonial" ENABLE ROW LEVEL SECURITY;

-- Public Read Policies
DROP POLICY IF EXISTS "Public destinations read" ON "Destination";
CREATE POLICY "Public destinations read" ON "Destination" FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public hospitals read" ON "Hospital";
CREATE POLICY "Public hospitals read" ON "Hospital" FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public doctors read" ON "Doctor";
CREATE POLICY "Public doctors read" ON "Doctor" FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public procedures read" ON "Procedure";
CREATE POLICY "Public procedures read" ON "Procedure" FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public articles read" ON "Article";
CREATE POLICY "Public articles read" ON "Article" FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public reviews read" ON "PatientReview";
CREATE POLICY "Public reviews read" ON "PatientReview" FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public testimonials read" ON "Testimonial";
CREATE POLICY "Public testimonials read" ON "Testimonial" FOR SELECT USING (true);

-- Public Insert Policies for Leads & Quotes
DROP POLICY IF EXISTS "Public insert inquiry" ON "MedicalInquiry";
CREATE POLICY "Public insert inquiry" ON "MedicalInquiry" FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Public insert quote" ON "QuoteRequest";
CREATE POLICY "Public insert quote" ON "QuoteRequest" FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Public insert review" ON "PatientReview";
CREATE POLICY "Public insert review" ON "PatientReview" FOR INSERT WITH CHECK (true);


-- ==============================================================================
-- SEED DATA INSERTS
-- ==============================================================================

-- Hospitals (37)
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('cmsyu54a50000ccbuj3xgermh', 'Medanta The Medicity', 'Gurgaon, India', 'India', 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=800&auto=format&fit=crop&q=80', 'Medanta – The Medicity is the founding hospital of the Medanta network and its largest facility. The current Medanta profile describes a 43-acre campus with 1,440 operational beds, including 316 ICU beds, and 40 operating theatres across 30+ super-', 4.8, 2340, TRUE, TRUE, '["Cardiology","Neurology","Transplants","Oncology","Orthopedics"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('cmsyu54aa0001ccbun5ma19y5', 'Indraprastha Apollo Hospital', 'New Delhi, India', 'India', 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&auto=format&fit=crop&q=80', 'Indraprastha Apollo Hospitals is a major multispecialty hospital in New Delhi, established in 1996. Apollo''s current international-patient profile describes the Delhi facility as a 700+ bed hospital with broad specialty coverage and a long record of caring for patients from India and overseas. Its', 4.7, 3120, TRUE, TRUE, '["Cardiology","Transplants","Oncology","Orthopedics","Neurology"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('cmsyu54ad0002ccbui283mkog', 'Bumrungrad International Hospital', 'Bangkok, Thailand', 'Thailand', 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800&auto=format&fit=crop&q=80', 'World-renowned JCI accredited hospital treating over 1 million patients annually from 190+ countries. Leading destination for medical tourism in Asia.', 4.9, 5210, TRUE, TRUE, '["Cardiology","Oncology","Orthopedics","Transplants","Cosmetic Surgery"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('cmsyu54ah0003ccbu8o5x833n', 'Artemis Hospital', 'Gurgaon, India', 'India', 'https://images.unsplash.com/photo-1512678080530-7760d81faba6?w=800&auto=format&fit=crop&q=80', 'Artemis Hospital, Sector 51, Gurugram, was established in 2007 and is described by the hospital as a 400+ bed multispecialty institution spread across nine acres. Artemis highlights 12 centres of excellence, 40', 4.6, 1840, TRUE, TRUE, '["Cardiology","Oncology","Orthopedics","Transplants"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('cmsyu54aj0004ccbuiq5nts0d', 'Max Super Specialty Hospital', 'Saket, New Delhi, India', 'India', 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&auto=format&fit=crop&q=80', '530+ bed NABH accredited hospital providing comprehensive super-specialty care. Known for cardiac sciences, oncology and transplant programs.', 4.7, 2560, TRUE, TRUE, '["Cardiology","Oncology","Transplants","Neurology"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('cmsyu54am0005ccbunnr2ks0k', 'Medicana Camlica Hospital', 'Istanbul, Turkey', 'Turkey', 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800&auto=format&fit=crop&q=80', 'JCI accredited hospital in Istanbul specializing in cardiology, oncology and organ transplants. Popular destination for international patients across Europe & Asia.', 4.6, 1450, TRUE, TRUE, '["Cardiology","Oncology","Transplants","Orthopedics"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('cmsyu54ap0006ccbuc3ynl5y9', 'BLK Super Speciality Hospital', 'New Delhi, India', 'India', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&auto=format&fit=crop&q=80', 'BLK-Max Super Speciality Hospital, Delhi is a major tertiary and quaternary-care hospital located on Pusa Road in Central Delhi. It is one of Delhi''s largest standalone private hospitals and provides advanced care across more than 40 specialities. The hospital has major clinical strengths in cancer care, bone marrow transplantation, cardiac sciences, neurosciences, liver and kidney transplantation, orthopaedics, gastroenterology, urology and robo', 4.7, 1980, TRUE, TRUE, '["Transplants","Oncology","Cardiology","Orthopedics"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('cmsyu54ar0007ccbuqt3tgjyy', 'Medical Park Bahcelievler Hospital', 'Istanbul, Turkey', 'Turkey', 'https://images.unsplash.com/photo-1519494080410-f9aa76cb4283?w=800&auto=format&fit=crop&q=80', 'JCI accredited 280-bed hospital offering advanced treatments with 90+ specialty departments. Turkey''s leading medical tourism brand.', 4.5, 1240, TRUE, TRUE, '["Cardiology","Oncology","Orthopedics","Bariatric Surgery"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('cmsyu54au0008ccbu5zxuyand', 'Zulekha Hospital', 'Dubai, United Arab Emirates', 'UAE', 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&auto=format&fit=crop&q=80', 'Leading healthcare provider in the UAE with 150+ beds and 30+ specialties. Renowned for cardiology, orthopedics & maternity care.', 4.5, 980, TRUE, TRUE, '["Cardiology","Orthopedics","Fertility","Urology"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('cmsyu54ax0009ccbuqv9jgcnm', 'Apollo Proton Cancer Centre', 'Chennai, India', 'India', 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=80', 'Apollo Proton Cancer Centre (APCC), Chennai is an advanced comprehensive cancer centre specialising in surgical, medical and radiation oncology. It is recognised by Apollo Hospitals as the first proton therapy centre in South Asia and the Middle East and India''s first JCI-accredited dedicated cancer hospital. The centre combines proton therapy with multidisciplinary cancer management, advanced radiation oncology, robotic surgery, medical oncology', 4.8, 760, TRUE, TRUE, '["Oncology"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('cmsyu54az000accbu2b580wmf', 'Fortis Memorial Research Institute', 'Gurgaon, India', 'India', 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=800&auto=format&fit=crop&q=80', 'Fortis Memorial Research Institute (FMRI), Gurugram is a quaternary-care multispecialty hospital and one of the most important Fortis facilities in the Delhi-NCR region. Current Fortis pages report 330 hospital beds, 15 operation theatres, 107 ICU beds and 24×7 emergency services. Its Centres of Excellence span robotic surgery, oncology, cardiac sciences, kidney and liver transplantation, haematology and bone marrow transplantation, gastroenterol', 4.6, 2100, TRUE, TRUE, '["Oncology","Transplants","Cardiology","Neurology"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('cmsyu54b3000bccbue5w254pf', 'Quironsalud Madrid University Hospital', 'Madrid, Spain', 'Spain', 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=800&auto=format&fit=crop&q=80', 'Spain''s largest hospital group. Internationally recognized for oncology, neurosurgery, and advanced robotic surgery programs.', 4.7, 1320, TRUE, TRUE, '["Oncology","Neurology","Cardiology","Orthopedics"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('hosp_ff69a16c4128', 'Aster CMI Hospital, Bangalore', 'Bangalore, India', 'India', '/uploads/hospitals/aster-dm-bldg.jpeg', 'Aster CMI Hospital is a large multispecialty facility on New Airport Road in Sahakar Nagar, Hebbal. Aster currently describes the hospital as a nearly 500-bed centre providing primary through quaternary care, with 38+ specialities and major Centres of Excellence spanning oncology, cardiac sciences, neurosciences, gastro sciences, integrated liver care, multi-organ transplant, urology/nephrology, orthopaedics and women''s and children''s health. The', 4.8, 160, TRUE, TRUE, '["Cardiology", "Oncology", "Neurology", "Orthopedics", "Organ Transplants", "Gastroenterology"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('hosp_20e45be7d799', 'Manipal Hospitals, Bangalore', 'Bangalore, India', 'India', '/uploads/hospitals/manipal-bldg.avif', 'Manipal Hospitals began its Bangalore journey with the 650-bed Old Airport Road hospital in 1991. The organisation now operates multiple hospital locations across Bengaluru, including Old Airport Road, Whitefield, Yeshwanthpur, Jayanagar, Millers Road, Malleshwaram, Hebbal, Sarjapur Road, Varthur Road, Yelahanka and Doddaballapur. The Old Airport Road unit remains the flagship hospital and is positioned as a major multispecialty centre. Manipal''s', 4.8, 160, TRUE, TRUE, '["Cardiology", "Oncology", "Neurology", "Orthopedics", "Organ Transplants", "Gastroenterology"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('hosp_8ba458d65bfe', 'Narayana Health City, Bangalore', 'Bangalore, India', 'India', '/uploads/hospitals/mgm-health.jpeg', 'Narayana Health City is a major healthcare campus on Hosur Road in Bommasandra. Its Mazumdar Shaw Medical Centre provides advanced cancer and multispecialty care, with published hospital information citing 400+ advanced-care beds, 300+ expert doctors and 30+ medical', 4.8, 160, TRUE, TRUE, '["Cardiology", "Oncology", "Neurology", "Orthopedics", "Organ Transplants", "Gastroenterology"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('hosp_b48f9f85efbb', 'Apollo Hospitals, Greams Road, Chennai', 'Chennai, India', 'India', '/uploads/hospitals/apollo-chennai-logo.jpeg', 'Apollo Hospitals, Greams Road, Chennai is the flagship hospital of the Apollo Group and was established in 1983. It is a major multispecialty and advanced referral centre with more than 60 departments, internationally trained specialists and advanced facilities for complex medical and surgical care. The hospital serves patients from across India and around the world and has a strong medical-value-travel presence.', 4.8, 160, TRUE, TRUE, '["Cardiology", "Oncology", "Neurology", "Orthopedics", "Organ Transplants", "Gastroenterology"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('hosp_1772a5f6bef3', 'Gleneagles Global Health City, Chennai', 'Chennai, India', 'India', '/uploads/hospitals/apollo-chennai-logo.jpeg', 'Gleneagles Global Health City, Chennai, located in Perumbakkam–Sholinganallur, is a quaternary-care multispecialty hospital and a major centre for complex transplantation and advanced surgical care. The hospital combines multispecialty services with particular strength in liver, kidney, heart and lung transplantation, oncology, cardiac sciences, neurosciences, gastroenterology, orthopaedics and minimally invasive and robotic surgery. Its internat', 4.8, 160, TRUE, TRUE, '["Cardiology", "Oncology", "Neurology", "Orthopedics", "Organ Transplants", "Gastroenterology"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('hosp_198c8e81255b', 'MGM Healthcare, Chennai', 'Chennai, India', 'India', '/uploads/hospitals/apollo-chennai-logo.jpeg', 'Established in 2016, MGM Healthcare is a quaternary-care multispecialty hospital in Chennai providing advanced medical and surgical care across more than 30', 4.8, 160, TRUE, TRUE, '["Cardiology", "Oncology", "Neurology", "Orthopedics", "Organ Transplants", "Gastroenterology"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('hosp_9ad69ef349b5', 'MIOT International, Chennai', 'Chennai, India', 'India', '/uploads/hospitals/apollo-chennai-logo.jpeg', 'MIOT International is a quaternary-care multispecialty hospital in Chennai with more than four decades of healthcare experience. Originally established as an orthopaedic and trauma hospital, MIOT has grown into a comprehensive institution covering 63', 4.8, 160, TRUE, TRUE, '["Cardiology", "Oncology", "Neurology", "Orthopedics", "Organ Transplants", "Gastroenterology"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('hosp_864af4853a5a', 'Fortis Escorts Heart Institute, New Delhi', 'Okhla Road, New Delhi, India', 'India', '/uploads/hospitals/fortis-la-femme-logo.jpeg', 'Fortis Escorts Heart Institute, New Delhi is an iconic 310-bed tertiary and quaternary-care hospital and a major centre for advanced cardiac care. Fortis describes it as a premier Centre of Excellence in Cardiology with more than 37 years of cardiac expertise. The hospital also brings together dedicated liver and digestive, kidney and urology, and bone and joint institutes, making it relevant for selected complex multispecialty cases.', 4.8, 160, TRUE, TRUE, '["Cardiology", "Oncology", "Neurology", "Orthopedics", "Organ Transplants", "Gastroenterology"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('hosp_3701694daca1', 'Fortis Hospital, Vasant Kunj', 'Delhi NCR, India', 'India', '/uploads/hospitals/fortis-la-femme-logo.jpeg', 'Fortis Hospital, Vasant Kunj is a multispecialty hospital in South Delhi offering tertiary and super-speciality care across major medical disciplines. The hospital is positioned as a comprehensive healthcare facility with strengths in cardiology, neurosciences, oncology, orthopaedics, gastroenterology, renal sciences, urology, minimal-access surgery and critical care.', 4.8, 160, TRUE, TRUE, '["Cardiology", "Oncology", "Neurology", "Orthopedics", "Organ Transplants", "Gastroenterology"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('hosp_503b77a12756', 'Max Super Speciality Hospital, Gurugram', 'Gurgaon, Delhi NCR, India', 'India', 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800&auto=format&fit=crop&q=80', 'Max Super Speciality Hospital, Gurugram is a state-of-the-art hospital serving Gurugram and the wider Delhi-NCR region. The current Max Healthcare profile describes a 104-bed facility with care across 36 clinical', 4.8, 160, TRUE, TRUE, '["Cardiology", "Oncology", "Neurology", "Orthopedics", "Organ Transplants", "Gastroenterology"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('hosp_f3c9871257d4', 'Max Super Speciality Hospital, Saket, New Delhi', 'Saket, New Delhi, India', 'India', 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800&auto=format&fit=crop&q=80', 'Max Super Speciality Hospital, Saket is a major tertiary and quaternary-care hospital in South Delhi, operating through its East and West blocks. The hospital offers a broad range of advanced medical and surgical services, with particular strengths in cancer care, cardiac sciences, transplantation, neurosciences, orthopaedics, nephrology, urology, gastroenterology and minimally invasive and robotic surgery. Max reports that specialists across the', 4.8, 160, TRUE, TRUE, '["Cardiology", "Oncology", "Neurology", "Orthopedics", "Organ Transplants", "Gastroenterology"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('hosp_63c2aeb7327a', 'Max Super Speciality Hospital, Vaishali', 'Delhi NCR, India', 'India', 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800&auto=format&fit=crop&q=80', 'Max Super Speciality Hospital, Vaishali is a major multispecialty and tertiary-care hospital in Ghaziabad, serving patients across East Delhi, Ghaziabad and the wider Delhi-NCR region. Established in 2008, the hospital provides care across more than 37 clinical specialities and has dedicated institutes for neurosciences, renal sciences, cancer care, cardiac sciences and trauma. Max identifies Vaishali as a regional hub for complex neurovascular p', 4.8, 160, TRUE, TRUE, '["Cardiology", "Oncology", "Neurology", "Orthopedics", "Organ Transplants", "Gastroenterology"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('hosp_45a536ddebc1', 'Batra Hospital & Medical Research Centre, New Delhi', 'Delhi NCR, India', 'India', '/uploads/hospitals/batra-bldg.webp', 'Batra Hospital & Medical Research Centre was established in 1987 and is located in the Tughlakabad Institutional Area of South Delhi. The hospital describes itself as a tertiary-care institution offering care across 42', 4.8, 160, TRUE, TRUE, '["Cardiology", "Oncology", "Neurology", "Orthopedics", "Organ Transplants", "Gastroenterology"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('hosp_6d4a023c6ade', 'Fortis La Femme, Greater Kailash II, New Delhi', 'Delhi NCR, India', 'India', '/uploads/hospitals/fortis-la-femme-logo.jpeg', 'Fortis La Femme, Greater Kailash II, is a boutique multispecialty hospital focused on women’s healthcare. Fortis currently describes the facility as a 36-bed hospital with services spanning obstetrics, gynaecology, fertility and IVF, Level III neonatology, minimally invasive surgery, breast and gynaecological oncology, foetal medicine and related women’s health disciplines. Its focused model makes it particularly relevant for maternity, fertility', 4.8, 160, TRUE, TRUE, '["Cardiology", "Oncology", "Neurology", "Orthopedics", "Organ Transplants", "Gastroenterology"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('hosp_8f1534cc048a', 'Manipal Hospital, Dwarka, New Delhi', 'Dwarka, New Delhi, India', 'India', '/uploads/hospitals/manipal-bldg.avif', 'Manipal Hospital Dwarka is a multi-super-specialty tertiary-care facility in Sector 6, Dwarka. The hospital''s current Delhi profile describes 380 beds, 13 modular operating theatres and 118 critical-care beds, alongside advanced digital systems, telemedicine and 24x7 emergency and trauma services. It is particularly convenient for patients arriving through IGI Airport and serves patients from Delhi NCR as well as overseas markets.', 4.8, 160, TRUE, TRUE, '["Cardiology", "Oncology", "Neurology", "Orthopedics", "Organ Transplants", "Gastroenterology"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('hosp_1c9df13f2636', 'Nanavati Max Super Speciality Hospital, Mumbai', 'Delhi NCR, India', 'India', '/uploads/hospitals/nanavati-bldg.jpeg', 'Nanavati Max traces its history to 1950 and operates as a Max Healthcare hospital in Vile Parle. Max''s current pages cite 55+', 4.8, 160, TRUE, TRUE, '["Cardiology", "Oncology", "Neurology", "Orthopedics", "Organ Transplants", "Gastroenterology"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('hosp_93b140a077c6', 'Yatharth Super Speciality Hospital, Noida', 'Noida, Delhi NCR, India', 'India', '/uploads/hospitals/yatharth-logo.png', 'Yatharth Super Speciality Hospital, Noida, Sector 110, commenced operations as a 250-bed super-specialty tertiary-care hospital. The current hospital profile cites 30+', 4.8, 160, TRUE, TRUE, '["Cardiology", "Oncology", "Neurology", "Orthopedics", "Organ Transplants", "Gastroenterology"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('hosp_8cf4e5a113ad', 'Fortis Hospital, Mulund, Mumbai', 'Hyderabad, India', 'India', '/uploads/hospitals/fortis-mulund.jpeg', 'Fortis describes Mulund as a 400-bed quaternary-care hospital with 108 ICU beds. It cites seven consecutive JCI accreditations, major transplant programmes and a 24x7 International Patient Unit.', 4.8, 160, TRUE, TRUE, '["Cardiology", "Oncology", "Neurology", "Orthopedics", "Organ Transplants", "Gastroenterology"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('hosp_8f42ec27016a', 'Apollo Hospitals, Jubilee Hills, Hyderabad', 'Hyderabad, India', 'India', '/uploads/hospitals/apollo-chennai-logo.jpeg', 'Apollo Hospitals, Jubilee Hills, is one of Hyderabad’s leading multispecialty hospitals and a major referral destination for complex cases. Apollo’s current international-patient profile lists 350+ beds, while its wider Hyderabad network provides a broad range of Centres of Excellence covering cardiac sciences, oncology, neurosciences, orthopaedics, transplants, nephrology, urology, gastroenterology, pulmonology and critical care. The hospital is', 4.8, 160, TRUE, TRUE, '["Cardiology", "Oncology", "Neurology", "Orthopedics", "Organ Transplants", "Gastroenterology"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('hosp_18fac50876b7', 'CARE Hospitals, Banjara Hills, Hyderabad', 'Hyderabad, India', 'India', 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800&auto=format&fit=crop&q=80', 'CARE Hospitals, Banjara Hills is the flagship CARE facility and was established in 2000. The current official profile lists 435 beds, including 120 critical-care beds, and 10 operating rooms. CARE highlights substantial cardiac surgical and interventional volumes, along with centres of excellence in cardiac sciences, gastro sciences, nephrology, neurosciences, oncology, orthopaedics, pulmonology, robotic surgery, transplants and urology.', 4.8, 160, TRUE, TRUE, '["Cardiology", "Oncology", "Neurology", "Orthopedics", "Organ Transplants", "Gastroenterology"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('hosp_b15d0bdc7754', 'KIMS Hospitals, Secunderabad', 'Hyderabad, India', 'India', '/uploads/hospitals/kims-bldg.webp', 'KIMS Hospitals, Secunderabad is the flagship KIMS multispecialty hospital and became operational in 2004. KIMS currently describes the facility as having a 1,000-bed capacity, with 885 operational beds in the historical figure displayed on its official hospital page. The hospital is accredited by NABH and NABL and offers broad tertiary-care services, making it a strong option for cardiac, oncology, neurosciences, orthopaedics, transplant and crit', 4.8, 160, TRUE, TRUE, '["Cardiology", "Oncology", "Neurology", "Orthopedics", "Organ Transplants", "Gastroenterology"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('hosp_d405c45192d8', 'Yashoda Hospitals, Hyderabad', 'Hyderabad, India', 'India', '/uploads/hospitals/yashoda-bldg.webp', 'Yashoda Hospitals is a major Hyderabad healthcare group with hospitals in Somajiguda, Secunderabad, Malakpet and Hitec City. Its current international-patient information cites 2,756 beds, 62', 4.8, 160, TRUE, TRUE, '["Cardiology", "Oncology", "Neurology", "Orthopedics", "Organ Transplants", "Gastroenterology"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('hosp_7f8f2cd084a5', 'Kokilaben Dhirubhai Ambani Hospital, Mumbai', 'Mumbai, India', 'India', 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800&auto=format&fit=crop&q=80', 'Established in 2009, Kokilaben Hospital reports 750+ inpatient beds, 180 critical-care beds, 22 operating theatres and 240+ consulting clinics. It also reports patients from 121+ nationalities and a mature international-patient programme.', 4.8, 160, TRUE, TRUE, '["Cardiology", "Oncology", "Neurology", "Orthopedics", "Organ Transplants", "Gastroenterology"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('hosp_6f0ffaefc360', 'Lilavati Hospital & Research Centre, Mumbai', 'Mumbai, India', 'India', '/uploads/hospitals/lilavati-bldg.jpeg', 'Lilavati began in 1997 and has grown to a 323-bed hospital with 300+ consultants and 12 operating theatres. Its international-patient programme highlights JCI, NABH and NABL accreditation, transparent estimates and support for visa, accommodation, insurance and travel coordination.', 4.8, 160, TRUE, TRUE, '["Cardiology", "Oncology", "Neurology", "Orthopedics", "Organ Transplants", "Gastroenterology"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();
INSERT INTO "Hospital" (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities)
VALUES ('hosp_549fbf2f938c', 'P. D. Hinduja Hospital & Medical Research Centre, Mumbai', 'Mumbai, India', 'India', '/uploads/hospitals/hinduja-bldg.png', 'Established in 1951, Hinduja''s Mahim facility is described as a 520-bed hospital with 300+ consultants and 15 operating theatres. The hospital reports patients from 59 countries and also operates a Khar hospital with 40+', 4.8, 160, TRUE, TRUE, '["Cardiology", "Oncology", "Neurology", "Orthopedics", "Organ Transplants", "Gastroenterology"]'::jsonb)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  location = EXCLUDED.location,
  country = EXCLUDED.country,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  accredited = EXCLUDED.accredited,
  featured = EXCLUDED.featured,
  specialities = EXCLUDED.specialities,
  updatedAt = NOW();

-- Doctors (60)
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('cmsyu54b7000cccbuwyx2w15m', 'Dr. Naresh Trehan', 'Cardiology', 'Medanta The Medicity', 'Gurgaon, India', 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop&crop=face', 40, 4.9, 820, 'MBBS, MS, FRCS, FACS', 'Renowned cardiovascular and cardiothoracic surgeon with over 40 years of experience. Performed 50,000+ successful cardiac surgeries.')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('cmsyu54b9000dccbu8cc26rb7', 'Dr. Muthu Jothi', 'Cardiology', 'Indraprastha Apollo Hospital', 'New Delhi, India', 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop&crop=face', 32, 4.8, 540, 'MS, MCh, FRCS', 'Senior Consultant Paediatric Cardiac Surgeon with 32+ years at Apollo Hospitals, specializing in congenital heart defects.')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('cmsyu54bc000eccbuhi9cv68h', 'Dr. Ashok Rajput', 'Oncology', 'BLK Super Speciality Hospital', 'New Delhi, India', 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=400&fit=crop&crop=face', 38, 4.8, 690, 'MS, MCh', 'Pioneer in surgical oncology in India, performing complex cancer surgeries including robotic and minimally invasive techniques.')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('cmsyu54bf000fccbukqhnuq77', 'Dr. Subhash Khanna', 'Orthopedics', 'Max Super Specialty Hospital', 'New Delhi, India', 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face', 30, 4.7, 430, 'MS, MCh', 'Leading joint replacement surgeon, having performed over 10,000 knee and hip replacement surgeries.')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('cmsyu54bk000gccbu3876jx81', 'Dr. Sandeep Vaishya', 'Neurology', 'Fortis Memorial Research Institute', 'Gurgaon, India', 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face', 30, 4.8, 510, 'MBBS, MS (General Surgery), MCh (Neurosurgery) Sundt Fellowship (Mayo Clinic, USA) RESEARCH, ACADEMICS & INNOVATION Herb', 'Dr. Sandeep Vaishya is Executive Director and HOD of Neuro Surgery at Fortis Memorial Research Institute, Gurgaon, with more than 30 years of experience. He is a renowned Neurosurgeon who has worked with some of the top institutions and hospitals of India. He is an awardee of the Herbert Krause Medal and the Sundt Fellowship at Mayo Clinic, USA. He has worked as a faculty in the Neurosurgery Department at AIIMS. He is one of the foremost surgeons')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('cmsyu54bn000hccbuqkl6dflm', 'Dr. Subodh Shukla', 'Transplants', 'Medanta The Medicity', 'Gurgaon, India', 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&h=400&fit=crop&crop=face', 28, 4.7, 380, 'MS, MCh', 'Expert liver transplant surgeon having performed 1500+ liver transplants with excellent success rates.')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('cmsyu54bq000iccbuk18uztk3', 'Dr. Pradeep Saxena', 'Bariatric Surgery', 'Apollo Hospital', 'New Delhi, India', 'https://images.unsplash.com/photo-1594824813590-78965a12bc0b?w=400&h=400&fit=crop&crop=face', 22, 4.6, 290, 'MS, Fellowship Bariatric', 'Leading bariatric and metabolic surgeon, pioneer of sleeve gastrectomy in India.')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('cmsyu54bt000jccbu7nn2ozrw', 'Dr. Amitabh Goel', 'Oncology', 'Artemis Hospital', 'Gurgaon, India', 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop&crop=face', 24, 4.7, 360, 'MS, MCh Oncology', 'Surgical oncologist specializing in head & neck cancers and breast cancer treatment.')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('cmsyu54bw000kccbu396ljpu2', 'Dr. Khalid Al Saeed', 'Cardiology', 'Medicana Camlica Hospital', 'Istanbul, Turkey', 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop&crop=face', 26, 4.7, 410, 'MD, Fellowship Cardiology', 'Interventional cardiologist performing complex angioplasties and structural heart interventions.')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('cmsyu54bz000lccbuvbua6wfc', 'Dr. Hatice Demir', 'Cosmetic Surgery', 'Medical Park Hospital', 'Istanbul, Turkey', 'https://images.unsplash.com/photo-1594824813590-78965a12bc0b?w=400&h=400&fit=crop&crop=face', 20, 4.8, 580, 'MD, Plastic Surgery', 'Renowned plastic and cosmetic surgeon specializing in rhinoplasty, facelifts and body contouring.')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('cmsyu54c2000mccbuh7eg5uzw', 'Dr. Rajesh Sharma', 'Cardiology', 'Apollo Hospital', 'Chennai, India', 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=400&fit=crop&crop=face', 35, 4.8, 670, 'MS, MCh', 'Pediatric cardiac surgeon with expertise in complex congenital heart defect repairs including TOF and TAPVR.')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('cmsyu54c5000nccbuf6bki0ap', 'Dr. Vivek Vij', 'Transplants', 'Fortis Hospital', 'Noida, India', 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face', 25, 4.9, 590, 'MBBS, MS, MRCS (Ed.), DNB Advanced exposure including ILTS and international preceptorships (as noted in professional li', 'Dr. Vivek Vij is Chairman – Liver Transplant & Hepato-Biliary Science at Fortis Healthcare, with over 25 years of experience. He has successfully performed more than 4,000 liver transplants, achieving a 100% donor success rate and a 97% recipient success rate. He is a pioneer of laparoscopic (scar-less) donor hepatectomy in India.')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_bd3d0292b5ff', 'Dr. Prof. Rajesh Malhotra', 'Orthopaedic Surgeon', 'Indraprastha Apollo Hospitals, New Delhi', 'Delhi NCR, India', 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&auto=format&fit=crop&q=80', 31, 4.7, 140, '• MBBS — All India Institute of Medical Sciences (AIIMS), New Delhi • MS Orthopedics — AIIMS, New Delhi • FRCS — Glasgow', 'Dr. Prof. Rajesh Malhotra is a senior orthopaedic surgeon whose career combines 31+ years of experience, senior academic leadership at AIIMS, advanced international training and a distinctive focus on complex arthroplasty and reconstruction. His profile is particularly notable for advanced hip and knee reconstruction, complex revision surgery, navigation-assisted arthroplasty and several technically demanding procedures documented by Apollo Hospi')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_7a6c017937ef', 'Dr. Ashok Seth', 'Interventional Cardiology', 'Fortis Escorts Heart Institute, New Delhi', 'Delhi NCR, India', '/uploads/doctors/1-dr-ashok-seth.png', 40, 4.7, 140, 'FRCP (London, Edinburgh, Ireland) FACC, FESC, MSCAI, FAPSIC, FIMSA, FCSI DSc (multiple universities) and D Litt (Jamia M', 'Dr. Ashok Seth is Chairman of Fortis Escorts Heart Institute, New Delhi, and Chairman of the Fortis Healthcare Medical Council, with 40 years of experience. He has led the field of Interventional Cardiology for over three decades and pioneered numerous angioplasty techniques for India and the Asia-Pacific region.')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_ef90b42af65f', 'Dr. Z. S. Meharwal', 'Adult Cardiac Surgery', 'Fortis Escorts Heart Institute, New Delhi', 'Delhi NCR, India', '/uploads/doctors/2-dr-z-s-meharwal.jpeg', 38, 4.4, 140, 'MBBS, MS, MCh, MNAMS Qualifications from King George’s Medical College, Lucknow (as noted in multiple professional listi', 'Dr. Z. S. Meharwal is Chairman & Head – Adult Cardiac Surgery at Fortis Escorts Heart Institute, New Delhi, with more than 38 years of experience. He is part of the founding team of doctors at the institute and has performed over 30,000 cardiac surgeries, including complex operations. He is among the few cardiac surgeons performing heart transplantation and ventricular assist device implantation.')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_7a09454842c4', 'Dr. Atul Mathur', 'Interventional Cardiology', 'Fortis Escorts Heart Institute, New Delhi', 'Delhi NCR, India', '/uploads/doctors/3-dr-atul-mathur.jpg', 34, 4.6, 140, 'MBBS, MD, DM Advanced training including periods at AIIMS and University of Alabama at Birmingham (as noted in professio', 'Dr. Atul Mathur is Chairman / Executive Director of Interventional Cardiology at Fortis Escorts Heart Institute, New Delhi, with 34 years of experience. He is a pioneer in the field of both coronary and vascular interventions in the Asia-Pacific region.')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_991fc8c10fce', 'Dr. Aparna Jaswal', 'Cardiac Electrophysiology', 'Fortis Escorts Heart Institute, New Delhi', 'Delhi NCR, India', '/uploads/doctors/4-dr-aparna-jaiswal.jpeg', 20, 4.7, 140, 'MBBS – Sri Siddhartha Medical College & Research Centre MD (Medicine) – Army Hospital, Delhi DNB (Cardiology) – National', 'Dr. Aparna Jaswal is Director of Cardiology (Electrophysiology) at Fortis Escorts Heart Institute, New Delhi. She is an acknowledged expert in cardiac pacing and electrophysiology, including catheter radiofrequency ablation of complex arrhythmias, ICD implantation, and biventricular pacing. She has been actively involved in the Department of Cardiac Electrophysiology since joining Escorts Heart Institute.')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_fd21df4b13f7', 'Dr. Anil Saxena', 'Cardiac Electrophysiology', 'Fortis Escorts Heart Institute, New Delhi', 'Delhi NCR, India', '/uploads/doctors/5-dr-anil-saxena.jpeg', 35, 4.5, 140, 'MBBS, MD, DM Additional training in Cardiac Electrophysiology at St. Luke’s Hospital, Wisconsin, USA (as noted in profes', 'Dr. Anil Saxena is Chairman of Cardiology (Electrophysiology) at Fortis Escorts Heart Institute, New Delhi, with 35 years of experience. He is an internationally acknowledged expert in cardiac arrhythmias and electrophysiology and has been actively involved in setting up the department of Cardiac Electrophysiology since joining the institute in 1989.')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_574a06096892', 'Dr. Subrat Kumar Acharya', 'Gastroenterology', 'Fortis Escorts Heart Institute, New Delhi', 'Delhi NCR, India', '/uploads/doctors/2-dr-subrat-kumar-acharya.jpeg', 42, 4.6, 140, 'MBBS, MD, DM, DSc FNA, FNASc, FASC RESEARCH, ACADEMICS & INNOVATION Former Head of Gastroenterology at AIIMS. Extensive ', 'Dr. Subrat Kumar Acharya is Executive Director of Gastroenterology & Hepatobiliary Sciences at Fortis Escorts Heart Institute, New Delhi, with 42 years of experience. He is a renowned Gastroenterologist and Liver Transplant physician who spent more than four decades at AIIMS, New Delhi, retiring as Professor and Head of the Department of Gastroenterology. He was awarded the Padma Shri in 2014.')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_2e344f43f6b0', 'Dr. (Brig) Pankaj Puri', 'Gastroenterology', 'Fortis Escorts Heart Institute, New Delhi', 'Delhi NCR, India', '/uploads/doctors/3-dr-pankaj-puri.jpeg', 33, 4.7, 140, 'MBBS – Armed Forces Medical College, Pune MD (Medicine) – Pune University; DNB; DM (Gastroenterology) – PGIMER, Chandiga', 'Dr. (Brig) Pankaj Puri is Director of Gastroenterology and Hepatology at the Fortis Escorts Liver and Digestive Diseases Institute, Okhla, New Delhi, with 33 years of experience. An alumnus of Armed Forces Medical College, Pune, he completed his DM (Gastroenterology) from PGIMER, Chandigarh, and a fellowship in liver transplantation in London, UK. He was earlier Head of Department, Gastroenterology and Hepatobiliary Sciences, at the Army Hospital')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_f3d294b722cf', 'Dr. (Lt Gen) Ajit Singh Narula', 'Nephrology', 'Fortis Escorts Heart Institute, New Delhi', 'Delhi NCR, India', '/uploads/doctors/1-dr-ajit-singh-narula.jpeg', 40, 4.5, 140, 'MBBS, MD, DM, FACP DM (Nephrology) – PGIMER, Chandigarh (as noted in professional listings) RESEARCH, ACADEMICS & INNOVA', 'Dr. (Lt Gen) Ajit Singh Narula is Principal Director of Nephrology at Fortis Escorts Heart Institute, New Delhi, with over 40 years of professional experience. He has served in various tertiary care Armed Forces hospitals and the Fortis Group of Hospitals. He has been Senior Adviser and Consultant in Medicine and Nephrology to the Armed Forces, and Professor and Head of Department at AFMC, Pune. He is a former Honorary Surgeon to the President of')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_24d986e0cdc2', 'Dr. Sanjeev Gulati', 'Nephrology', 'Fortis Flt. Lt. Rajan Dhall Hospital, Vasant Kunj', 'Delhi NCR, India', '/uploads/doctors/2-dr-sanjeev-gulati.jpeg', 30, 4.4, 140, 'MD, DNB, DM (Nephrology) FRCPC (Canada), MNAMS, FIPN, FIAP, FISN', 'Dr. Sanjeev Gulati is Chairman of Nephrology at Fortis Flt. Lt. Rajan Dhall Hospital, Vasant Kunj, with 30 years of experience. He was previously Additional Professor in Nephrology at Sanjay Gandhi Post Graduate Institute of Medical Sciences, Lucknow, and Associate Professor in Pediatric Nephrology at McMaster University, Hamilton, Canada. He has special expertise in managing kidney transplants and children with renal diseases.')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_11d39b67b14f', 'Dr. Pankaj Panwar', 'Urology', 'Fortis Escorts Heart Institute, New Delhi', 'Delhi NCR, India', '/uploads/doctors/3-dr-pankaj-panwar.jpeg', 15, 4.3, 140, 'MBBS – Maulana Azad Medical College, New Delhi MS (Surgery) – UCMS, Delhi (Gold Medalist) MCh (Urology) – PGIMER, Chandi', 'Dr. Pankaj Panwar is Additional Director of Urology at Fortis Escorts, Okhla, New Delhi, with over 15 years of experience. He is an internationally trained Urologist, Uro-Oncologist, and Robotic Surgeon. He has previously served as Consultant Robotic Surgeon at the University Hospital of North Midlands (UHNM), UK, and holds the FRCS (Urology) from the Royal College of Surgeons of Edinburgh.')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_10a69631b640', 'Dr. Aman Dua', 'Orthopaedics', 'Fortis Escorts Heart Institute, New Delhi', 'Delhi NCR, India', '/uploads/doctors/1-dr-aman-dua.jpeg', 23, 4.7, 140, 'MS (Orthopaedics) – AIIMS, New Delhi DNB (Orthopaedics) Fellowship in Revision Joint Replacement and Bone Transplantatio', 'Dr. Aman Dua is Director of Orthopaedics and Joint Replacement at Fortis Escorts Heart Institute, New Delhi, with 23 years of experience. He is among the leading knee and hip replacement and computer-navigated surgeons in Delhi. He completed his postgraduate orthopaedics training from AIIMS, New Delhi, and a fellowship in Revision Joint Replacement and Bone Transplantation from Princess Alexandra Hospital and Queensland Bone Bank, Australia. He h')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_1dffd963f156', 'Dr. Aditya Jain', 'Orthopaedics', 'Fortis Escorts Heart Institute, New Delhi', 'Delhi NCR, India', '/uploads/doctors/2-dr-aditya-jain.jpeg', 12, 4.2, 140, 'MBBS, MS (Orthopaedics), DNB (Orthopaedics), MNAMS, MIMSA AO Trauma Fellowship (New York, USA) Shoulder and Arthroscopy ', 'Dr. Aditya Jain is Senior Consultant of Orthopaedics at Fortis Escorts Heart Institute, New Delhi, with 12 years of experience. He is an Orthopaedic and Sports Injury Specialist with international fellowships. He completed an AO Trauma Fellowship in New York, USA, and Shoulder and Arthroscopy Fellowships in Aberdeen (Scotland) and Switzerland. He has senior residency experience at AIIMS, New Delhi (JPN Apex Trauma Centre).')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_a4dd48b24e03', 'Dr. Anuj Chawla', 'Orthopaedics', 'Fortis Escorts Heart Institute, New Delhi / Fortis Memorial Research Institute, Gurgaon', 'Gurgaon, Delhi NCR, India', '/uploads/doctors/3-dr-anuj-chawla.jpeg', 21, 4.8, 140, 'MBBS, MS (Orthopaedics), DNB (Orthopaedics) Overseas work', 'Dr. Anuj Chawla is Senior Director of Orthopaedics at Fortis, with 21 years of experience. He is among the leading Foot and Ankle Disorders surgeons in Delhi NCR. He has overseas work experience, publications in national and international orthopaedic journals, and serves as a reviewer and reputed faculty at foot and ankle conferences in India and overseas. His focus includes minimally invasive foot and ankle surgeries, sports injuries of the ankl')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_25878cfe139d', 'Dr. Kaushal Kant Mishra', 'Orthopaedics', 'Fortis Escorts Heart Institute, New Delhi', 'Delhi NCR, India', '/uploads/doctors/4-dr-kaushal-kant-mishra.jpeg', 28, 4.5, 140, 'MBBS, MS, MCh (Orthopaedics) – Gold Medalist International surgical', 'Dr. Kaushal Kant Mishra is Senior Director of Orthopaedics and Joint Replacement at Fortis Escorts, Okhla Road, New Delhi, with over 28 years of experience in orthopaedics, joint replacement, knee replacement, and trauma care. He holds the distinction of being the first orthopaedic surgeon to perform an uncemented hip replacement in Tanzania. He has performed a high number of hip replacement surgeries in patients aged between 70 and 107 years.')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_6398a0a34dae', 'Dr. Ajay Kumar Kriplani', 'GI Surgery', 'Fortis Memorial Research Institute, Gurgaon', 'Gurgaon, Delhi NCR, India', 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&auto=format&fit=crop&q=80', 40, 4.7, 140, 'MBBS, MS (General Surgery), FIAGES, FICLS, FALS, FAIS RESEARCH, ACADEMICS & INNOVATION Introduced popular fellowship pro', 'Dr. Ajay Kumar Kriplani is Chairman of GI, GI Oncology, Minimal Access and Bariatric Surgery at Fortis Memorial Research Institute, Gurgaon, with 40 years of experience. He is a nationally recognized leader in the field of laparoscopic gastrointestinal and bariatric surgery. He is the Past President of the Indian Association of Gastrointestinal Endosurgeons (IAGES). Fellowship programs of the IAGES introduced by him have been very popular and wid')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_bbb33d8894b6', 'Dr. Shashank Rastogi', 'GI Surgery', 'Fortis Memorial Research Institute, Gurgaon', 'Gurgaon, Delhi NCR, India', '/uploads/doctors/2-dr-shashank-rastogi.jpeg', 28, 4.5, 140, 'MBBS, MS (General Surgery) RESEARCH, ACADEMICS & INNOVATION Focus on minimal access techniques including single incision', 'Dr. Shashank Rastogi is Director of GI, Minimal Access and Bariatric Surgery at Fortis Memorial Research Institute, Gurgaon, with 28 years of experience. He joined the Department of MABGIS as Additional Director in 2016. His special interests include Minimal Access Surgery including Bariatric and Hiatal surgery, Colorectal surgery, Laparoscopic Surgery for Hernia, Single Incision Laparoscopic Surgery for Gall bladder, Proctology, soft tissue surg')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_e26e8491c00e', 'Dr. Rashmi Pyasi', 'GI Surgery', 'Fortis Memorial Research Institute, Gurgaon', 'Gurgaon, Delhi NCR, India', '/uploads/doctors/3-dr-rashmi-pyasi.png', 26, 4.6, 140, 'MBBS, MS (General Surgery) – Gandhi Medical College, Bhopal FIAGES, FAIS, FALS (Fellowship in Advanced Laparoscopic Surg', 'Dr. Rashmi Pyasi is Director of GI, Minimal Access and Bariatric Surgery at Fortis Memorial Research Institute, Gurgaon, with 26 years of experience. She has vast experience of scarless, single incision laparoscopic gall bladder surgery and has done pioneering work in the super specialty of coloproctology, having a rare distinction of performing over 1,600 MIPHs. She also specialises in treatment of Female Surgical disorders, including laparoscop')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_3b77b5f7f40d', 'Dr. Rahul Bhargava', 'Hematology', 'Fortis Memorial Research Institute, Gurgaon', 'Gurgaon, Delhi NCR, India', '/uploads/doctors/1-dr-rahul-bhargava.jpeg', 23, 4.7, 140, 'MBBS, MD (Medicine) – Barkatullah University, Bhopal DM (Clinical Hematology) – AIIMS, New Delhi RESEARCH, ACADEMICS & I', 'Dr. Rahul Bhargava is Principal Director and Chief of Hematology, Hemato-Oncology and Bone Marrow Transplant at Fortis Memorial Research Institute, Gurgaon, with over 23 years of experience. He has completed more than 1,500 stem cell transplants. He pioneered the establishment of the first stem cell transplant center at Medanta The Medicity in Gurgaon and, in 2016, became the first Indian doctor to perform and popularize stem cell transplants for')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_0b90665f81bc', 'Dr. Sohini Chakraborty', 'Pediatric Hematology', 'Fortis Memorial Research Institute, Gurgaon', 'Gurgaon, Delhi NCR, India', '/uploads/doctors/3-dr-sohini-chakraborty.jpeg', 9, 4.6, 140, 'MBBS, MD, FNB RESEARCH, ACADEMICS & INNOVATION Specialized focus on pediatric bone marrow transplantation and complex pe', 'Dr. Sohini Chakraborty is Additional Director at Fortis Memorial Research Institute, Gurgaon, with 9 years of experience. She is one of the leading Pediatric Hemato-Oncology and Bone Marrow Transplant specialists. She is highly experienced in treating childhood cancers, blood disorders, leukemia, lymphoma, and complex pediatric hematology and oncology conditions. She specializes in pediatric bone marrow transplantation, delivering personalized tr')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_775312f840f5', 'Dr. Vikas Dua', 'Pediatric Hematology', 'Fortis Memorial Research Institute, Gurgaon', 'Gurgaon, Delhi NCR, India', '/uploads/doctors/2-dr-vikas-dua.jpeg', 15, 4.8, 140, 'MBBS, MD (Paediatrics), FNB (Paediatric Haematology Oncology) Fellowship in Pediatric BMT – National University Hospital', 'Dr. Vikas Dua is Principal Director and Head of Pediatric Hematology, Hemato Oncology and Bone Marrow Transplant at Fortis Memorial Research Institute, Gurgaon, with 15 years of experience. He is a Paediatric Hemato Oncologist and bone marrow transplant specialist whose results in Paediatric Haematology Oncology and BMT have been among the best. He and his team have performed 200+ paediatric transplants. He is known for excellent outcomes in stem')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_0a7f0fbef17c', 'Dr. Udgeath Dhir', 'Cardiothoracic and Vascular Surgery', 'Fortis Memorial Research Institute, Gurgaon', 'Gurgaon, Delhi NCR, India', '/uploads/doctors/1-dr-udgeath-dhir.jpeg', 18, 4.7, 140, 'MBBS, MS, M.Ch (Cardiac Surgery) Trained for Rheumatic Mitral valve repair at Central Chest Institute, Bangkok; trained ', 'Dr. Udgeath Dhir is Principal Director of Cardio Thoracic Vascular Surgery at Fortis Memorial Research Institute, Gurgaon, with 18 years of experience. He has operated over 7,500 cases. He is formally trained by Dr. Taweseeak for Rheumatic Mitral valve repair at Central Chest Institute, Bangkok, and has trained for TAVI. He has been associated with Escorts Heart Institute & Research Centre, New Delhi, and was Senior Consultant CTVS at Medanta-The')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_a9fca3f52a5e', 'Dr. Ankit Jain', 'Cardiology', 'Fortis Vasant Kunj / Fortis Memorial Research Institute, Gurgaon', 'Gurgaon, Delhi NCR, India', '/uploads/doctors/3-dr-ankit-jain.jpeg', 13, 4.5, 140, 'MBBS, MD (Internal Medicine), DM (Cardiology) – AIIMS, Delhi Fellowship in Cardiac Electrophysiology and Pacing (Taipei ', 'Dr. Ankit Jain is Additional Director of Cardiology (Electrophysiology) at Fortis Vasant Kunj and Fortis Memorial Research Institute, Gurgaon, with 13 years of experience. He is a cardiologist and incharge of electrophysiology and pacing. He completed his DM Cardiology from AIIMS, Delhi, and was selected by the Asia Pacific Heart Rhythm Society (APHRS) for a Cardiac Electrophysiology fellowship at Taipei Veterans General Hospital, Taiwan, under P')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_d919b15d5d1f', 'Dr. Nikhil Kumar', 'Interventional Cardiology', 'Fortis Memorial Research Institute, Gurgaon', 'Gurgaon, Delhi NCR, India', '/uploads/doctors/4-dr-nikhil-kumar.jpeg', 39, 4.7, 140, 'MBBS, MD (General Medicine), DM (Cardiology) RESEARCH, ACADEMICS & INNOVATION Wide-ranging academic and administrative', 'Dr. Nikhil Kumar is Senior Director of Cardiology at Fortis Memorial Research Institute, Gurgaon, with 39 years of experience. He is an all-round Cardiologist with extensive experience in Interventional, Non-invasive, Preventive and Clinical Cardiology. He has expertise in Complex Coronary Angioplasty including Rotational Atherectomy (Rotablation), Valvuloplasty, Device Closure of Shunt Lesions, Pacemaker and AICD implantations, Cardiac Resynchro')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_8cf9af46730c', 'Dr. (Prof) Gourdas Choudhuri', 'Gastroenterology', 'Fortis Memorial Research Institute, Gurgaon', 'Gurgaon, Delhi NCR, India', 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&auto=format&fit=crop&q=80', 42, 4.5, 140, 'MBBS, MD (Medicine), DM (Gastroenterology) from AIIMS, New Delhi RESEARCH, ACADEMICS & INNOVATION Pioneer of Endoscopic ', 'Dr. (Prof) Gourdas Choudhuri is Chairman of the Department of Gastroenterology and Hepatobiliary Sciences at Fortis Memorial Research Institute, Gurgaon, with over 42 years of experience. He is a gastroenterologist, medical educator, researcher of national eminence, columnist and philanthropist. He trained at AIIMS, New Delhi. He was the first to start Endoscopic Ultrasound (EUS) and Extra Corporeal Shockwave Biliary Lithotripsy (ESWL) in India. ')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_53cc56f36c47', 'Dr. Arvind Kumar Khurana', 'Gastroenterology', 'Fortis Memorial Research Institute, Gurgaon', 'Gurgaon, Delhi NCR, India', '/uploads/doctors/2-dr-arvind-kumar-khurana.jpeg', 35, 4.6, 140, 'MBBS, MD (Medicine), DNB, DM (Gastroenterology) from G.B. Pant Hospital Fellow of the Royal College of Physicians (FRCP)', 'Dr. Arvind Kumar Khurana is Principal Director of Gastroenterology at Fortis Memorial Research Institute, Gurgaon, with over 35 years of experience. He has successfully performed over 1,50,000 endoscopic procedures, including over 20,000 cases of EPT/CBD stones removal and biliary stenting, 2,000 metallic stenting, 950 cases of foreign body removal, 2,000 PEG placement, 900 PTBD, and extensive paediatric and neonatal endoscopy. He routinely perfo')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_d6221316cf72', 'Dr. Rinkesh Kumar Bansal', 'Gastroenterology', 'Fortis Memorial Research Institute, Gurgaon', 'Gurgaon, Delhi NCR, India', '/uploads/doctors/3-dr-rinkesh-kumar-bansal.jpg', 18, 4.4, 140, 'MBBS, MD (General Medicine), DNB (Gastroenterology) Fellowship in Interventional EUS (Kitasato University Hospital, Japa', 'Dr. Rinkesh Kumar Bansal is Director of Gastroenterology at Fortis Memorial Research Institute, Gurgaon, with 18 years of experience. He specialises in Transplant Hepatology, Endoscopic Ultrasound (EUS), and advanced endoscopy. He previously served as Associate Consultant in Interventional Gastroenterology and Transplant Hepatology at Medanta – The Medicity, Gurgaon. He completed MBBS from Guwahati Medical College, MD in General Medicine from SMS')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_6534fa805f0b', 'Dr. Anil Mandhani', 'Urology', 'Fortis Memorial Research Institute, Gurgaon', 'Gurgaon, Delhi NCR, India', '/uploads/doctors/1-dr-anil-mandhani.jpg', 35, 4.7, 140, 'MBBS, MS (Surgery), MCh (Urology), DNB (Urology) Fellowship in Robotic Surgery; Clinical fellowship in Robotic Uro-oncol', 'Dr. Anil Mandhani is Chairman of Urology at Fortis Memorial Research Institute, Gurgaon, with 35 years of experience. He has a unique experience of working in the best state-run hospital in India, SGPGIMS, Lucknow, where he helped train more than 100 residents to acquire M.Ch. degree, and then in the best corporate hospitals in NCR. The strength of his clinical care is his ethical and humane approach to deal with various problems in Urology. His ')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_817a4c8b8ec6', 'Dr. Salil Jain', 'Nephrology', 'Fortis Memorial Research Institute, Gurgaon', 'Gurgaon, Delhi NCR, India', '/uploads/doctors/2-dr-salil-jain.jpeg', 25, 4.6, 140, 'MBBS, MD (Medicine), DNB (Nephrology) Clinical Fellowship in Nephrology and Kidney Transplant – University of Toronto RE', 'Dr. Salil Jain is Principal Director and HOD of Nephrology at Fortis Memorial Research Institute, Gurgaon, with 25 years of experience. He is recognized as one of the leading nephrologists in India, known for his expertise in managing complex kidney disorders. He has extensive experience in dialysis, kidney transplantation, and critical care nephrology. He provides patient-centric and evidence-based treatment. His commitment to clinical excellenc')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_025870cb8034', 'Dr. Pradeep Kumar Bansal', 'Urology', 'Senior Director, Urology  |  Director & Unit Head – Urology, Uro-Oncology Robotics & Renal Transplant', 'Delhi NCR, India', '/uploads/doctors/3-dr-pradeep-kumar-bansal.jpeg', 20, 3.4, 140, 'MBBS MCh (Urology), Sanjay Gandhi Postgraduate Institute of Medical Sciences (SGPGI), Lucknow Fortis''s profile does not ', 'Dr. Pradeep Kumar Bansal is listed by Fortis Healthcare as Senior Director of Urology and as Director and Unit Head for Urology, Uro-Oncology Robotics and Renal Transplant at Fortis Memorial Research Institute, Gurgaon, with 20+ years of experience. Fortis records that he was earlier associated with Artemis Hospital and Max Hospital, and that he has performed more than 300 renal transplants, both adult and paediatric. His published interests incl')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_2dab3197195d', 'Dr. Ashwini Gadde', 'Nephrology', 'Fortis Memorial Research Institute, Gurgaon', 'Gurgaon, Delhi NCR, India', '/uploads/doctors/4-dr-ashwani-gadde.jpeg', 10, 4.8, 140, 'MD, DNB (Nephrology) RESEARCH, ACADEMICS & INNOVATION Around 15 publications. Contributions to book chapters and regiona', 'Dr. Ashwini Gadde is Senior Consultant in Nephrology at Fortis Memorial Research Institute, Gurgaon, with 10 years of experience. She is currently working as Senior Consultant Nephrology. Her clinical interests include renal transplant, acute kidney injury, electrolyte imbalances and onconephrology. She completed MD and DNB training, with prior experience at Medanta – The Medicity. She is known for a patient-centric approach and has around 15 pub')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_2564119e36fb', 'Dr. Rana Patir', 'Neurosurgery', 'Fortis Memorial Research Institute, Gurgaon', 'Gurgaon, Delhi NCR, India', '/uploads/doctors/2-dr-rana-patir.jpeg', 32, 4.5, 140, 'MBBS, MS (General Surgery), MCh (Neurosurgery) Fellowship in Neurosurgery (UK) RESEARCH, ACADEMICS & INNOVATION Fellowsh', 'Dr. Rana Patir is Chairman of the Department of Neurosurgery at Fortis Memorial Research Institute, Gurgaon, with more than 32 years of experience in advanced Neurosurgery. He holds MS (General Surgery), MCh (Neurosurgery), and a Fellowship in Neurosurgery (UK). He has been a teaching faculty at AIIMS and at Sir Ganga Ram Hospital, New Delhi, and was a professor of Neurology at Guwahati Medical College. He specialises in Minimal Invasive Brain an')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_481545967b63', 'Dr. Ankur Bahl', 'Medical Oncology', 'Fortis Cancer Institute, Defence Colony / Fortis Memorial Research Institute, Gurgaon', 'Gurgaon, Delhi NCR, India', '/uploads/doctors/1-dr-ankur-bahl.jpeg', 15, 4.2, 140, 'MBBS, MD (Medicine) – Maulana Azad Medical College, Delhi DM (Medical Oncology) – AIIMS, New Delhi Advanced course on Ad', 'Dr. Ankur Bahl is Principal Director of Medical Oncology at Fortis Cancer Institute, Defence Colony, and is also associated with Fortis Memorial Research Institute, Gurgaon, with 15 years of experience. He is a medical oncologist with training from Maulana Azad Medical College and a DM in Medical Oncology from AIIMS, New Delhi. His practice encompasses modern approaches including immunotherapy, targeted therapies, chemotherapy, hormonal therapy, ')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_9a4f4d5274a4', 'Dr. Vedant Kabra', 'Surgical Oncology', 'Fortis Memorial Research Institute, Gurgaon', 'Gurgaon, Delhi NCR, India', '/uploads/doctors/2-dr-vedant-kabra.jpeg', 25, 4.8, 140, 'Qualifications include MBBS, MS, DNB, MRCS (Edinburgh), MNAMS, and FIAGES. Actively promotes cancer awareness and early ', 'Dr. Vedant Kabra is Principal Director and Head of Surgical Oncology at Fortis Memorial Research Institute, Gurugram, with 25 years of experience. Recognized as one of the leading surgical oncologists in India and the Delhi NCR region, he has performed thousands of successful cancer surgeries. He specializes in the treatment of breast, gastrointestinal, head and neck, gynaecological, thoracic, and urological cancers. Trained at renowned instituti')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_c8955ac59d10', 'Dr. Biswajyoti Hazarika', 'Surgical Oncology', 'Fortis Memorial Research Institute, Gurgaon', 'Gurgaon, Delhi NCR, India', '/uploads/doctors/3-dr-biswajyoti-hazarika.jpeg', 25, 4.6, 140, 'MBBS, MS (ENT) RESEARCH, ACADEMICS & INNOVATION Specialised focus on advanced head and neck oncosurgery with emphasis on', 'Dr. Biswajyoti Hazarika is Principal Director of Surgical Oncology at Fortis Memorial Research Institute, Gurugram, with 25 years of experience. He is a leading Head and Neck Surgical Oncologist known for expertise in treating complex head and neck cancers. He specializes in advanced surgical procedures for oral, throat, laryngeal, thyroid, and salivary gland cancers, with a strong focus on precision, patient safety, function preservation, and qu')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_93c60ea7f916', 'Dr. (Prof.) Amit Javed', 'GI Surgery', 'Fortis Memorial Research Institute, Gurgaon', 'Gurgaon, Delhi NCR, India', '/uploads/doctors/4-dr-prof-amit-javed.jpeg', 25, 4.7, 140, 'MBBS – Kasturba Medical College, Manipal MS (General Surgery) – PGIMER, Chandigarh M.Ch (Gastrointestinal Surgery) – AII', 'Dr. (Prof.) Amit Javed is Principal Director and HOD of Laparoscopic GI, GI Onco, Bariatric and MIS Surgery at Fortis Memorial Research Institute, Gurgaon, with over 25 years of experience. He is an expert Gastrointestinal, Gastrointestinal Cancer, and Bariatric/Weight loss surgeon. He trained at premier institutes including Kasturba Medical College, Manipal; PGIMER Chandigarh; and AIIMS New Delhi (M.Ch Gastrointestinal Surgery). He is ECFMG cert')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_d43669447ba5', 'Dr. Amal Roy Chaudhoory', 'Radiation Oncology', 'Fortis Memorial Research Institute, Gurgaon', 'Gurgaon, Delhi NCR, India', '/uploads/doctors/5-dr-amal-roy-chaudhoory.jpeg', 23, 4.5, 140, 'MBBS, MD – Radiotherapy (Kasturba Medical College, Manipal) RESEARCH, ACADEMICS & INNOVATION Several publications in nat', 'Dr. Amal Roy Chaudhoory is Senior Director of Radiation Oncology at Fortis Memorial Research Institute, Gurgaon, with 23 years of experience. He completed his MBBS and MD in Radiotherapy from Kasturba Medical College, Manipal. He has worked at Rajiv Gandhi Cancer Institute and Max Hospital Saket and Shalimar Bagh. He is extensively trained in advanced radiation oncology technologies including IMRT, IGRT, gated and adaptive radiotherapy, stereotac')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_9d7931fd6bdf', 'Dr. Subhash Jangid', 'Orthopaedics', 'Fortis Memorial Research Institute, Gurgaon', 'Gurgaon, Delhi NCR, India', '/uploads/doctors/1-dr-subhash-jangid.jpeg', 27, 4.7, 140, 'MBBS, MS (Orthopaedics), DNB – Orthopedics/Orthopedic Surgery RESEARCH, ACADEMICS & INNOVATION Pioneer of NAV 3 computer', 'Dr. Subhash Jangid is Principal Director and Unit Head of Orthopaedics at Fortis Memorial Research Institute, Gurgaon, with 27 years of experience. His primary work comprises of knee, hip and shoulder joints related surgeries including replacement. He has a vast experience of more than 19 years in the field of Orthopaedics. He is a known faculty in the field of Arthroplasty/Joint Replacement in India and abroad. He is also a faculty for AO trauma')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_936eaf015307', 'Dr. Debashish Chanda', 'Orthopaedics', 'Fortis Memorial Research Institute, Gurgaon', 'Gurgaon, Delhi NCR, India', 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&auto=format&fit=crop&q=80', 22, 4.7, 140, 'MBBS, MS (Orthopaedics) International training in robotic-assisted joint replacement techniques in Germany RESEARCH, ACA', 'Dr. Debashish Chanda is Senior Director and Unit Head of Orthopaedics at Fortis Memorial Research Institute, Gurgaon, with 22 years of experience. He is a highly accomplished orthopedic surgeon with over two decades of clinical expertise in advanced joint replacement and preservation procedures. He has performed joint replacement surgeries, including computer navigation-assisted procedures and robotic knee and hip surgeries. He is among the selec')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_867bf4a44539', 'Dr. Jayant Arora', 'Orthopaedics', 'Fortis Memorial Research Institute, Gurgaon', 'Gurgaon, Delhi NCR, India', '/uploads/doctors/3-dr-jayant-arora.jpeg', 26, 4.7, 140, 'MBBS, MS (Orthopedics), DNB (Orthopedics) Training in Joint Replacement and Arthroscopic surgery in the United Kingdom R', 'Dr. Jayant Arora is Principal Director and Unit Head of Orthopaedics at Fortis Memorial Research Institute, Gurgaon, with 26 years of experience. He is regarded as one of the best orthopedic surgeons in India. With vast experience in joint replacement, trauma care, and advanced orthopedic procedures, he is known for delivering precise, patient-focused treatment. His expertise, combined with compassionate care and modern technology, ensures excell')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_44619ac7611f', 'Dr. Chirag Arora', 'Orthopaedics', 'Fortis Memorial Research Institute, Gurgaon', 'Gurgaon, Delhi NCR, India', '/uploads/doctors/4-dr-chirag-arora.png', 15, 4.7, 140, 'MBBS, MS (Ortho), DNB, FICS (Chicago) RESEARCH, ACADEMICS & INNOVATION Focus on advanced arthroscopic techniques, joint ', 'Dr. Chirag Arora is Principal Consultant – Sports Injury & Shoulder at the Institute of Bone & Joint, Fortis Memorial Research Institute, Gurgaon, with 15 years of experience. He is a fellowship-trained, board-certified orthopedic surgeon specializing in the management of shoulder, knee, and sports injuries. With over 15 years of experience across leading teaching institutes and super-specialty hospitals, he has developed extensive expertise in a')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_0c8ebbf20743', 'Dr. Rakesh Ojha', 'Hematology', 'Fortis Hospital, Noida', 'Noida, Delhi NCR, India', '/uploads/doctors/1-dr-rakesh-ojha.jpeg', 20, 4.0, 140, 'MBBS (GSVM-Kanpur), MD, Diplomat (Internal Medicine, Hematology & Medical Oncology) International training and', 'Dr. Rakesh Ojha is Director of Hemato-oncology and Bone Marrow Transplantation at Fortis Hospital, Noida, with over 20 years of extensive experience in leading cancer institutes across the globe. He is known for expertise in the diagnosis and treatment of blood disorders, hematological malignancies, and advanced bone marrow transplantation procedures. He has been associated with prestigious international institutions including St. Joseph’s Region')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_9dad97b678bb', 'Dr. Ajay Kaul', 'Cardiac Sciences', 'Fortis Hospital, Noida', 'Noida, Delhi NCR, India', '/uploads/doctors/1-dr-ajay-kaul.jpeg', 38, 4.6, 140, 'MBBS, MS (General Surgery), M.Ch (Cardiothoracic and Vascular Surgery) – Bombay University Fellowship in Heart & Lung Tr', 'Dr. Ajay Kaul is Chairman of Cardiac Sciences at Fortis Hospital, Noida, with 38 years of experience. He is listed among the top cardiac surgeons in the country and has a vast surgical experience of over 20,000 cardiac surgeries (with some listings noting over 25,000). He is widely acknowledged for expertise in total arterial coronary bypass surgery, paediatric cardiac surgery, valve repairs, structural heart disease, and surgery for cardiac fail')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_6aa4517f0010', 'Dr. Sanjeev Gera', 'Cardiology', 'Fortis Hospital, Noida', 'Noida, Delhi NCR, India', '/uploads/doctors/2-dr-sanjeev-gera.jpeg', 22, 4.7, 140, 'MBBS, MD (Medicine), DNB – Cardiology (Escorts Heart Centre, New Delhi) FESC, MACC CRT-D Fellowship, Imaging IVUS Fellow', 'Dr. Sanjeev Gera is Senior Director and Head of Department of Cardiology at Fortis Hospital, Noida, with over 22 years of experience in cardiology. Trained at premier institutes in Delhi, including DNB Cardiology from Escorts Heart Centre, he is known for an evidence-based, patient-centric, and cost-effective approach. His work has earned international recognition. He holds FESC, MACC, CRT-D Fellowship, Imaging IVUS Fellowship, and Medtronic TAVR')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_d368939074f3', 'Dr. Piyush Varshney', 'Urology', 'Fortis Hospital, Noida', 'Noida, Delhi NCR, India', '/uploads/doctors/1-dr-piyush-varshney.jpeg', 26, 4.8, 140, 'MBBS, MS, M.Ch. (Urology) – Gold Medal from Sion Hospital, Mumbai Prior training and', 'Dr. Piyush Varshney is Director of Urology at Fortis Hospital, Noida, with almost 26 years of experience in urology. He received a Gold Medal in MCh from Sion Hospital, Mumbai. His surgical expertise covers the entire spectrum of genitourinary disorders including kidney transplants. He has been part of more than thousands of kidney transplants and set a record of performing Noida’s first robotic kidney transplant.')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_036e7d0aeee6', 'Dr. Shailendra Kumar Goel', 'Urology', 'Fortis Hospital, Noida', 'Noida, Delhi NCR, India', '/uploads/doctors/2-dr-shailendra-kumar-goel.jpeg', 26, 4.6, 140, 'MBBS, MS (General Surgery), DNB (Genito-Urinary Surgery), M.Ch. (Urology) RESEARCH, ACADEMICS & INNOVATION Developed new', 'Dr. Shailendra Kumar Goel is Director of Urology and Kidney Transplant at Fortis Hospital, Noida, and one of the most experienced urologists in Noida, Ghaziabad, Vaishali, Greater Noida, and East Delhi. With over 26 years of clinical expertise, he has performed 20,000+ endourological surgeries, 1,100+ renal transplants, and 800+ robotic/laparoscopic uro-oncological surgeries. He has held key roles in national associations including USI, NZUSI, SU')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_d0adc6a0a8cc', 'Dr. Mukul Rastogi', 'Liver Transplant', 'Fortis Hospital, Noida', 'Noida, Delhi NCR, India', '/uploads/doctors/2-dr-mukul-rastogi.jpeg', 23, 4.5, 140, 'MBBS, MD (Gen. Med.), DNB (Med.), DM (Gastro.) RESEARCH, ACADEMICS & INNOVATION High-volume', 'Dr. Mukul Rastogi is Director of Liver Transplant at Fortis Hospital, Noida, with 23 years of experience. He works in the Liver Transplant Hepatology and Gastroenterology Unit and has been involved in the perioperative management of both cadaveric and live-related liver transplantation. He has managed more than 1,300 liver transplant patients as chief hepatologist and is an expert in post-transplant complications. He is the winner of the Rising S')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();
INSERT INTO "Doctor" (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about)
VALUES ('doc_29e9691bdabc', 'Dr. Deepak Goyal', 'Paediatric Gastroenterology', 'Fortis Memorial Research Institute, Gurgaon / Fortis Hospital, Noida', 'Gurgaon, Delhi NCR, India', 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&auto=format&fit=crop&q=80', 22, 4.5, 140, 'MBBS, MD (Paediatrics) – SMS Medical College, Jaipur PDCC (Paediatric Gastroenterology) – SGPGIMS, Lucknow; MRCPCH RESEA', 'Dr. Deepak Goyal is Additional Director of Paediatric Gastroenterology and Hepatology at Fortis Memorial Research Institute, Gurgaon, and Fortis Hospital, Noida, with 15–22 years of experience. He has rich experience managing all kinds of complicated Paediatric Gastroenterology, Hepatology and Liver Transplant cases. He completed MD (Paediatrics) from SMS Medical College, Jaipur, and a Post-Doctoral Certificate Course (PDCC) in Paediatric Gastroe')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  speciality = EXCLUDED.speciality,
  hospital = EXCLUDED.hospital,
  location = EXCLUDED.location,
  image = EXCLUDED.image,
  experience = EXCLUDED.experience,
  rating = EXCLUDED.rating,
  reviews = EXCLUDED.reviews,
  qualifications = EXCLUDED.qualifications,
  about = EXCLUDED.about,
  updatedAt = NOW();

-- Procedures
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54c9000occbuyi6xm1g1', 'Gastric Ballooning', 'Bariatric Surgery', 'Non-surgical weight loss procedure using an inflatable balloon placed in the stomach to reduce food intake.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Circle', 3500, 290500, 'INR', '["India","Turkey"]'::jsonb, '1-2 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54cc000pccbupsi22mj0', 'Gastric Band Surgery', 'Bariatric Surgery', 'Adjustable gastric band placed around the upper stomach to restrict food intake and promote weight loss.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Circle', 5500, 456500, 'INR', '["India","Turkey"]'::jsonb, '2-3 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54cf000qccbutkt3tvh3', 'Sleeve Gastrectomy', 'Bariatric Surgery', 'Surgical removal of a large portion of the stomach to create a sleeve-shaped stomach, restricting food intake.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Circle', 6500, 539500, 'INR', '["India","Turkey"]'::jsonb, '3-4 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54ci000rccbugiadttgi', 'Gastric Bypass Surgery', 'Bariatric Surgery', 'Roux-en-Y gastric bypass, creating a small stomach pouch connected directly to the small intestine.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Circle', 7500, 622500, 'INR', '["India","Turkey"]'::jsonb, '4-5 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54ck000sccbuc896kti3', 'Weight Loss Surgery', 'Bariatric Surgery', 'Comprehensive bariatric procedures including revisional surgery options for failed weight loss.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Circle', 7000, 581000, 'INR', '["India","Turkey","Mexico"]'::jsonb, '3-5 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54cn000tccbui2xmulnd', 'Abdominal Aortic Aneurysm Repair', 'Cardiology', 'Surgical repair of a weakened and bulging section of the aorta in the abdomen.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Heart', 12000, 996000, 'INR', '["India","Turkey"]'::jsonb, '7-10 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54cp000uccburs0neh22', 'AICD Implantation', 'Cardiology', 'Automated Implantable Cardioverter-Defibrillator placement to monitor and correct life-threatening arrhythmias.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Heart', 14000, 1162000, 'INR', '["India","Turkey"]'::jsonb, '4-6 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54cs000vccbut8z0i6g6', 'ASD Closure', 'Cardiology', 'Atrial Septal Defect closure to repair a hole in the heart wall between the upper chambers.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Heart', 6500, 539500, 'INR', '["India","Turkey"]'::jsonb, '5-7 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54cv000wccbud46kyewj', 'CABG Surgery', 'Cardiology', 'Coronary Artery Bypass Graft surgery to improve blood flow to the heart by bypassing blocked arteries.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Heart', 4500, 373500, 'INR', '["India","Turkey"]'::jsonb, '10-14 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54cx000xccbut2q51j0o', 'Coronary Angioplasty', 'Cardiology', 'Minimally invasive procedure to open clogged coronary arteries using a balloon and stent.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Heart', 3500, 290500, 'INR', '["India","Turkey"]'::jsonb, '3-5 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54d0000yccbueq8v18t9', 'Heart Valve Replacement Surgery', 'Cardiology', 'Surgical replacement of diseased heart valves with mechanical or biological prosthetic valves.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Heart', 6500, 539500, 'INR', '["India","Turkey"]'::jsonb, '10-14 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54d3000zccbuyxdg4utf', 'Mitral Valve Replacement', 'Cardiology', 'Surgical replacement of the mitral valve to treat severe valve disease and regurgitation.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Heart', 7000, 581000, 'INR', '["India","Turkey"]'::jsonb, '10-14 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54d50010ccbutlvx51vo', 'Pacemaker Implantation', 'Cardiology', 'Implantation of a small device to regulate heart rhythm in patients with arrhythmias.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Heart', 4000, 332000, 'INR', '["India","Turkey"]'::jsonb, '3-5 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54d80011ccbupt3m76rq', 'Robotic Heart Surgery', 'Cardiology', 'Minimally invasive cardiac surgery performed using robotic arms for precision and faster recovery.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Heart', 9000, 747000, 'INR', '["India","Turkey"]'::jsonb, '7-10 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54db0012ccbu64c47yuk', 'TAVR Procedure', 'Cardiology', 'Transcatheter Aortic Valve Replacement - minimally invasive valve replacement without open-heart surgery.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Heart', 18000, 1494000, 'INR', '["India","Turkey"]'::jsonb, '5-7 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54de0013ccbuggo57d6n', 'TOF Surgery', 'Cardiology', 'Tetralogy of Fallot repair surgery for congenital heart defect involving four heart abnormalities.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Heart', 6500, 539500, 'INR', '["India","Turkey"]'::jsonb, '10-14 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54dh0014ccbugkoph9t4', 'VSD Closure', 'Cardiology', 'Ventricular Septal Defect closure to repair a hole in the heart wall between the lower chambers.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Heart', 5500, 456500, 'INR', '["India","Turkey"]'::jsonb, '7-10 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54dl0015ccbuvs1gxujn', 'Bone Marrow Transplant', 'Transplants', 'Procedure to replace damaged or destroyed bone marrow with healthy stem cells.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Dna', 25000, 2075000, 'INR', '["India","Turkey"]'::jsonb, '30-45 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54do0016ccbuvkwb83ge', 'Kidney Transplant', 'Transplants', 'Surgical procedure to place a healthy kidney from a donor into a patient with end-stage renal disease.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Dna', 14000, 1162000, 'INR', '["India","Turkey"]'::jsonb, '20-30 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54dr0017ccbu05hmb72u', 'Liver Transplant', 'Transplants', 'Surgical replacement of a diseased liver with a healthy liver from a donor.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Dna', 35000, 2905000, 'INR', '["India","Turkey"]'::jsonb, '30-45 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54du0018ccbuojxe5lq3', 'Cornea Transplant', 'Transplants', 'Surgical procedure to replace damaged corneal tissue with healthy donor tissue.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Dna', 2500, 207500, 'INR', '["India","Turkey"]'::jsonb, '5-7 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54dx0019ccbumzpcpcv8', 'Hair Transplant', 'Transplants', 'Follicular Unit Extraction (FUE) or FUT hair transplant procedure for hair restoration.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Dna', 1800, 149400, 'INR', '["India","Turkey"]'::jsonb, '2-3 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54dz001accbu2apjjz43', 'Lung Transplant', 'Transplants', 'Surgical replacement of one or both diseased lungs with healthy donor lungs.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Dna', 80000, 6640000, 'INR', '["India","Turkey"]'::jsonb, '45-60 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54e2001bccbu09cy87uc', 'Pancreas Transplant', 'Transplants', 'Surgical implantation of a healthy pancreas to treat type 1 diabetes and complications.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Dna', 60000, 4980000, 'INR', '["India","Turkey"]'::jsonb, '30-45 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54e5001cccbupjd5rek4', 'Heart Transplant', 'Transplants', 'Surgical replacement of a diseased heart with a healthy donor heart.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Dna', 70000, 5810000, 'INR', '["India","Turkey"]'::jsonb, '45-60 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54e7001dccbub620fctl', 'Beard Transplant', 'Transplants', 'Hair follicle transplant to restore or enhance facial hair and beard growth.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Dna', 2200, 182600, 'INR', '["India","Turkey"]'::jsonb, '2-3 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54ea001eccbuzwm08dng', 'Brain Tumor Surgery', 'Neurology', 'Surgical removal of brain tumors using microsurgical and image-guided techniques.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Brain', 6500, 539500, 'INR', '["India","Turkey"]'::jsonb, '10-14 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54ed001fccbut8fg19vh', 'Cerebral Aneurysm Treatment', 'Neurology', 'Surgical or endovascular treatment of brain aneurysms to prevent rupture and hemorrhage.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Brain', 8500, 705500, 'INR', '["India","Turkey"]'::jsonb, '7-10 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54ef001gccbu6tshneh4', 'Craniotomy Surgery', 'Neurology', 'Surgical removal of part of the skull to access the brain for tumor or injury treatment.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Brain', 5500, 456500, 'INR', '["India","Turkey"]'::jsonb, '7-10 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54ei001hccbusy89y4pm', 'Cyberknife Treatment', 'Neurology', 'Non-invasive robotic radiosurgery for tumors and lesions with sub-millimeter accuracy.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Brain', 12000, 996000, 'INR', '["India","Turkey"]'::jsonb, '3-5 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54ek001iccbuwcdatsvb', 'Deep Brain Stimulation', 'Neurology', 'Implantation of electrodes in the brain to treat Parkinson''s disease and movement disorders.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Brain', 22000, 1826000, 'INR', '["India","Turkey"]'::jsonb, '10-14 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54en001jccbuqsoy1rt0', 'Epilepsy Treatment', 'Neurology', 'Comprehensive epilepsy treatment including surgical options for drug-resistant cases.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Brain', 8000, 664000, 'INR', '["India","Turkey"]'::jsonb, '7-10 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54ep001kccbuol2bdp0p', 'Gamma Knife Surgery', 'Neurology', 'Stereotactic radiosurgery using precisely focused gamma rays to treat brain disorders.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Brain', 11000, 913000, 'INR', '["India","Turkey"]'::jsonb, '3-5 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54es001lccbu0lkddn4k', 'Spinal Fusion Surgery', 'Neurology', 'Surgical joining of two or more vertebrae to stabilize the spine and relieve pain.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Brain', 7500, 622500, 'INR', '["India","Turkey"]'::jsonb, '10-14 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54eu001mccbursto0up5', 'Bladder Cancer Treatment', 'Oncology', 'Comprehensive treatment including surgery, chemotherapy and immunotherapy for bladder cancer.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Activity', 8000, 664000, 'INR', '["India","Turkey"]'::jsonb, '15-21 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54ex001nccbu4wo5t82c', 'Blood Cancer Treatment', 'Oncology', 'Advanced treatment for leukemia, lymphoma and myeloma including stem cell transplant.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Activity', 18000, 1494000, 'INR', '["India","Turkey"]'::jsonb, '30-45 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54ez001occbu93j39mis', 'Bone Cancer Treatment', 'Oncology', 'Multi-modal treatment combining surgery, chemotherapy and radiation for bone tumors.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Activity', 12000, 996000, 'INR', '["India","Turkey"]'::jsonb, '21-30 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54f2001pccbuk3wgku6t', 'Breast Cancer Treatment', 'Oncology', 'Comprehensive breast cancer care including surgery, reconstruction, chemo and radiation therapy.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Activity', 6500, 539500, 'INR', '["India","Turkey"]'::jsonb, '15-21 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54f4001qccbuewlbkjvf', 'Cervical Cancer Treatment', 'Oncology', 'Treatment options including surgery, radiation and chemotherapy for cervical cancer.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Activity', 7000, 581000, 'INR', '["India","Turkey"]'::jsonb, '21-30 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54f7001rccbuat9ogf3m', 'Colon Cancer Treatment', 'Oncology', 'Surgical and medical treatment for colorectal cancer including robotic surgery options.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Activity', 8000, 664000, 'INR', '["India","Turkey"]'::jsonb, '15-21 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54f9001sccbulbrbs4od', 'Liver Cancer Treatment', 'Oncology', 'Advanced treatment including resection, transplant, ablation and TACE for liver cancer.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Activity', 14000, 1162000, 'INR', '["India","Turkey"]'::jsonb, '21-30 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54fc001tccbul2hkauwh', 'Lung Cancer Treatment', 'Oncology', 'Multi-disciplinary treatment including surgery, targeted therapy and immunotherapy.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Activity', 9000, 747000, 'INR', '["India","Turkey"]'::jsonb, '21-30 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54fg001uccbu6xhfvqsv', 'Prostate Cancer Treatment', 'Oncology', 'Treatment options including robotic prostatectomy, radiation and hormone therapy.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Activity', 7500, 622500, 'INR', '["India","Turkey"]'::jsonb, '14-21 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54fi001vccbulc6gs0db', 'Proton Beam Therapy', 'Oncology', 'Advanced radiation therapy using protons for precise tumor targeting with minimal side effects.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Activity', 35000, 2905000, 'INR', '["India"]'::jsonb, '30-45 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54fl001wccbue5c5m8o5', 'ACL Reconstruction Surgery', 'Orthopedics', 'Surgical reconstruction of the anterior cruciate ligament using graft tissue.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Bone', 3500, 290500, 'INR', '["India","Turkey"]'::jsonb, '5-7 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54fo001xccbu82wavptd', 'Ankle Replacement', 'Orthopedics', 'Total ankle arthroplasty to relieve severe ankle arthritis and restore mobility.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Bone', 5500, 456500, 'INR', '["India","Turkey"]'::jsonb, '7-10 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54fr001yccbuxxf9gx0u', 'Cervical Herniated Disc Surgery', 'Orthopedics', 'Surgical treatment of herniated cervical discs to relieve neck and arm pain.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Bone', 5000, 415000, 'INR', '["India","Turkey"]'::jsonb, '5-7 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54fu001zccbuz051ye48', 'Lumbar Disc Replacement', 'Orthopedics', 'Artificial disc replacement in the lower back to treat degenerative disc disease.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Bone', 7500, 622500, 'INR', '["India","Turkey"]'::jsonb, '7-10 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54fw0020ccbu1bmkqbn9', 'Hip Replacement', 'Orthopedics', 'Total hip arthroplasty to replace the damaged hip joint with artificial components.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Bone', 5500, 456500, 'INR', '["India","Turkey"]'::jsonb, '7-10 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54g00021ccbu8dbrq75o', 'Knee Replacement', 'Orthopedics', 'Total knee arthroplasty to replace damaged knee surfaces with metal and plastic components.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Bone', 4500, 373500, 'INR', '["India","Turkey"]'::jsonb, '7-10 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54g20022ccbu2wfbijaf', 'Spinal Fusion Surgery', 'Orthopedics', 'Surgical fusion of vertebrae to treat spinal instability, disc disease and deformity.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Bone', 7500, 622500, 'INR', '["India","Turkey"]'::jsonb, '10-14 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();
INSERT INTO "Procedure" (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration)
VALUES ('cmsyu54g50023ccbufn5mnpr0', 'Limb Lengthening Surgery', 'Orthopedics', 'Surgical procedure to increase bone length using external or internal fixation devices.', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80', 'Bone', 15000, 1245000, 'INR', '["Turkey"]'::jsonb, '30-60 days')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  description = EXCLUDED.description,
  image = EXCLUDED.image,
  icon = EXCLUDED.icon,
  startingPrice = EXCLUDED.startingPrice,
  inrPrice = EXCLUDED.inrPrice,
  destinations = EXCLUDED.destinations,
  duration = EXCLUDED.duration,
  updatedAt = NOW();

-- Destinations
INSERT INTO "Destination" (id, name, country, currency, image, description, hospitals, treatments)
VALUES ('cmsyu54gs002accbua45smxce', 'India', 'India', 'INR', 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&auto=format&fit=crop&q=80', 'Top destination for affordable, world-class medical care with NABH & JCI accredited hospitals. Most popular for cardiac surgery, transplants and orthopedics.', 120, 350)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  country = EXCLUDED.country,
  currency = EXCLUDED.currency,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  hospitals = EXCLUDED.hospitals,
  treatments = EXCLUDED.treatments,
  updatedAt = NOW();
INSERT INTO "Destination" (id, name, country, currency, image, description, hospitals, treatments)
VALUES ('cmsyu54gv002bccbu53mr8p65', 'Thailand', 'Thailand', 'INR', 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=800&auto=format&fit=crop&q=80', 'Renowned for exceptional healthcare infrastructure and hospitality. JCI accredited hospitals attract over 2 million medical tourists annually.', 65, 280)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  country = EXCLUDED.country,
  currency = EXCLUDED.currency,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  hospitals = EXCLUDED.hospitals,
  treatments = EXCLUDED.treatments,
  updatedAt = NOW();
INSERT INTO "Destination" (id, name, country, currency, image, description, hospitals, treatments)
VALUES ('cmsyu54gy002cccbuxv7hnnln', 'Turkey', 'Turkey', 'INR', 'https://images.unsplash.com/photo-1527838832700-5059252407fa?w=800&auto=format&fit=crop&q=80', 'Bridge between Europe and Asia offering advanced medical treatments including hair transplants, cosmetic surgery and oncology at competitive prices.', 50, 220)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  country = EXCLUDED.country,
  currency = EXCLUDED.currency,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  hospitals = EXCLUDED.hospitals,
  treatments = EXCLUDED.treatments,
  updatedAt = NOW();
INSERT INTO "Destination" (id, name, country, currency, image, description, hospitals, treatments)
VALUES ('cmsyu54h2002dccbuw3j4ipd4', 'United Arab Emirates', 'UAE', 'INR', 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&auto=format&fit=crop&q=80', 'Premium healthcare destination with state-of-the-art hospitals in Dubai and Abu Dhabi. Popular for advanced cardiac, fertility and orthopedic treatments.', 40, 180)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  country = EXCLUDED.country,
  currency = EXCLUDED.currency,
  image = EXCLUDED.image,
  description = EXCLUDED.description,
  hospitals = EXCLUDED.hospitals,
  treatments = EXCLUDED.treatments,
  updatedAt = NOW();

-- Patient Reviews
INSERT INTO "PatientReview" (id, patientName, country, treatment, hospital, rating, title, content, helpful, verified)
VALUES ('pr-1', 'Liam Harrison', 'United Kingdom', 'Knee Replacement', 'Medanta The Medicity', 5, 'Exceptional care and quick recovery', 'I was nervous about traveling abroad for knee replacement surgery, but the team at Medanta made me feel completely at ease. Dr. Trehan and his team were highly professional. The hospital facilities are world-class, and the rehabilitation support was excellent. I am now walking pain-free after 6 weeks. Highly recommend MediserveIndia!', 42, TRUE)
ON CONFLICT (id) DO NOTHING;
INSERT INTO "PatientReview" (id, patientName, country, treatment, hospital, rating, title, content, helpful, verified)
VALUES ('pr-2', 'Victoria Lane', 'UAE', 'Breast Cancer Treatment', 'Apollo Proton Cancer Centre', 5, 'Life-changing cancer treatment', 'After being diagnosed with breast cancer, I was overwhelmed. MediserveIndia helped me find Apollo Proton Cancer Centre. The proton therapy was cutting-edge with minimal side effects. The doctors explained everything patiently. The international patient team arranged my accommodation and translator. I am now cancer-free and forever grateful.', 38, TRUE)
ON CONFLICT (id) DO NOTHING;
INSERT INTO "PatientReview" (id, patientName, country, treatment, hospital, rating, title, content, helpful, verified)
VALUES ('pr-3', 'Andrew Pierce', 'Kenya', 'Heart Bypass Surgery', 'Indraprastha Apollo Hospital', 5, 'Affordable world-class cardiac care', 'The cost of heart bypass in Kenya was 3x higher than in India. MediserveIndia connected me with Apollo Hospital in Delhi. The surgery was successful, and the care I received was comparable to any Western hospital. The entire process from airport pickup to discharge was smooth. Thank you MediserveIndia!', 35, TRUE)
ON CONFLICT (id) DO NOTHING;
INSERT INTO "PatientReview" (id, patientName, country, treatment, hospital, rating, title, content, helpful, verified)
VALUES ('pr-4', 'Laura Bennett', 'Philippines', 'Hair Transplant', 'Medical Park Hospital', 5, 'Great results, minor wait times', 'My hair transplant in Istanbul exceeded my expectations. The surgeon was experienced and the clinic modern. The results after 6 months are amazing. MediserveIndia coordinated everything including my hotel and airport transfers.', 28, TRUE)
ON CONFLICT (id) DO NOTHING;
INSERT INTO "PatientReview" (id, patientName, country, treatment, hospital, rating, title, content, helpful, verified)
VALUES ('pr-5', 'Thomas Reed', 'Nigeria', 'Liver Transplant', 'Fortis Memorial Research Institute', 5, 'A second chance at life', 'My father needed an urgent liver transplant. MediserveIndia responded within hours and connected us with Fortis. Dr. Vivek Vij performed the surgery successfully. The post-operative care was exceptional. The cost was 70% less than in the US. We are forever indebted to the MediserveIndia team for their swift action.', 51, TRUE)
ON CONFLICT (id) DO NOTHING;
INSERT INTO "PatientReview" (id, patientName, country, treatment, hospital, rating, title, content, helpful, verified)
VALUES ('pr-6', 'Sarah Mitchell', 'United Kingdom', 'Hip Replacement', 'Apollo Hospital Chennai', 5, 'Saved £15,000 and got better care', 'I was on a waiting list in the UK for 18 months. Through MediserveIndia, I got my hip replacement in Chennai within 3 weeks. The hospital standards were equal to or better than any UK private hospital. The staff spoke excellent English and the food was great. I am now walking without pain for the first time in 5 years.', 44, TRUE)
ON CONFLICT (id) DO NOTHING;
INSERT INTO "PatientReview" (id, patientName, country, treatment, hospital, rating, title, content, helpful, verified)
VALUES ('pr-7', 'Ethan Clark', 'United States', 'Gastric Bypass Surgery', 'BLK Super Speciality Hospital', 5, 'Life-changing bariatric surgery', 'After struggling with obesity for years, I decided to get gastric bypass in India. The cost was 80% less than in the US. The surgical team at BLK was incredibly skilled. I have lost 45 kg in 8 months and my health has completely turned around. MediserveIndia made the entire journey stress-free.', 39, TRUE)
ON CONFLICT (id) DO NOTHING;
INSERT INTO "PatientReview" (id, patientName, country, treatment, hospital, rating, title, content, helpful, verified)
VALUES ('pr-8', 'Rachel Green', 'Bangladesh', 'Brain Tumor Surgery', 'Fortis Memorial Research Institute', 5, 'Expert neurosurgery saved my husband', 'When my husband was diagnosed with a brain tumor, we were devastated. MediserveIndia connected us with Dr. Vaishya at Fortis. The cyberknife treatment was non-invasive and highly effective. The international patient coordinator helped with everything from visa to accommodation. My husband is now tumor-free and recovering well.', 47, TRUE)
ON CONFLICT (id) DO NOTHING;
INSERT INTO "PatientReview" (id, patientName, country, treatment, hospital, rating, title, content, helpful, verified)
VALUES ('pr-9', 'Grace Holloway', 'Singapore', 'Spinal Fusion Surgery', 'Medicana Camlica Hospital', 5, 'Good experience overall', 'My spinal fusion surgery in Istanbul went well. The hospital was modern and clean. The surgeon was very experienced. MediserveIndia arranged a translator which helped a lot. Recovery is progressing well 3 months post-surgery.', 22, TRUE)
ON CONFLICT (id) DO NOTHING;
INSERT INTO "PatientReview" (id, patientName, country, treatment, hospital, rating, title, content, helpful, verified)
VALUES ('pr-10', 'Emily Johnson', 'Australia', 'IVF Treatment', 'Zulekha Hospital', 5, 'Our dream came true', 'After 7 years of trying for a baby, we decided to try IVF in Dubai through MediserveIndia. The fertility specialist at Zulekha Hospital was amazing. The cost was half of what we would pay in Australia. We are now 12 weeks pregnant! The care and emotional support throughout was outstanding.', 33, TRUE)
ON CONFLICT (id) DO NOTHING;
INSERT INTO "PatientReview" (id, patientName, country, treatment, hospital, rating, title, content, helpful, verified)
VALUES ('pr-11', 'Kevin Brooks', 'Egypt', 'Bone Marrow Transplant', 'BLK Super Speciality Hospital', 5, 'Excellent transplant program', 'My son needed a bone marrow transplant. MediserveIndia helped us find BLK which has one of the best BMT programs in Asia. The doctors were compassionate and highly skilled. The entire process took 6 weeks and my son is now in remission. The international team made us feel like family.', 41, TRUE)
ON CONFLICT (id) DO NOTHING;
INSERT INTO "PatientReview" (id, patientName, country, treatment, hospital, rating, title, content, helpful, verified)
VALUES ('pr-12', 'Amy Collins', 'Nigeria', 'Cochlear Implant', 'Indraprastha Apollo Hospital', 5, 'My daughter can hear now', 'My 3-year-old daughter was born deaf. The cost of cochlear implant in Nigeria was prohibitive. Through MediserveIndia, we got it done at Apollo Delhi for 60% less. The surgery was successful and my daughter is now responding to sounds. This has changed our family''s life. Thank you MediserveIndia!', 36, TRUE)
ON CONFLICT (id) DO NOTHING;
INSERT INTO "PatientReview" (id, patientName, country, treatment, hospital, rating, title, content, helpful, verified)
VALUES ('pr-13', 'Henry Walsh', 'Ghana', 'Knee Replacement', 'Medanta The Medicity', 5, 'Pain-free mobility restored', 'Severe knee osteoarthritis made work impossible. MediserveIndia connected me with Medanta and today I can walk without pain. The surgical cost was affordable with full hospital transfer support. Thank you!', 34, TRUE)
ON CONFLICT (id) DO NOTHING;
INSERT INTO "PatientReview" (id, patientName, country, treatment, hospital, rating, title, content, helpful, verified)
VALUES ('pr-14', 'Alexander Bauer', 'Germany', 'Hair Transplant', 'Artemis Hospital', 5, 'Top aesthetic medical care in Delhi', 'Got FUE hair transplant at Artemis through MediserveIndia. The cost was very reasonable compared to clinics in Western Europe. 3000 grafts in one session, natural density after 8 months. Fantastic experience.', 27, TRUE)
ON CONFLICT (id) DO NOTHING;
INSERT INTO "PatientReview" (id, patientName, country, treatment, hospital, rating, title, content, helpful, verified)
VALUES ('pr-15', 'Samuel Ortiz', 'Oman', 'Cataract Surgery', 'Indraprastha Apollo Hospital', 5, 'Crystal clear vision restored', 'Advanced laser cataract surgery at Apollo Hospital in Delhi gave me back clear vision. The international coordinator arranged our visa assistance, airport reception, and Arabic translator.', 19, TRUE)
ON CONFLICT (id) DO NOTHING;
INSERT INTO "PatientReview" (id, patientName, country, treatment, hospital, rating, title, content, helpful, verified)
VALUES ('pr-16', 'Oliver Smith', 'Australia', 'Cardiology', 'Fortis Memorial Research Institute', 5, 'World-class emergency cardiology', 'When I needed specialized angioplasty, MediserveIndia promptly coordinated my admission at Fortis. The procedure was completely successful. The 24/7 care desk provided reassurance every step of the way.', 45, TRUE)
ON CONFLICT (id) DO NOTHING;

-- International Patient Testimonials (no domestic Indian patient names)
DELETE FROM "Testimonial";

INSERT INTO "Testimonial" (id, "patientName", country, flag, treatment, hospital, image, rating, content, "createdAt", "updatedAt")
VALUES
  ('test-1', 'James Wilson', 'London, United Kingdom', '🇬🇧', 'Total Hip Replacement', 'Apollo Hospitals, Chennai', 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&h=400&fit=crop&crop=face', 5, 'Saved over £14,000 avoiding long NHS wait times. The hospital standard and modern robotic orthopedics suite were comparable to the top private clinics in London.', NOW(), NOW()),
  ('test-2', 'Aisha Mohammed', 'Dhaka, Bangladesh', '🇧🇩', 'CABG Cardiac Bypass Surgery', 'Medanta The Medicity, Gurugram', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face', 5, 'MediserveIndia made my father''s cardiac surgery journey completely stress-free. From coordinating doctor opinions to hospital admission under Dr. Trehan, everything was smooth and transparent.', NOW(), NOW()),
  ('test-3', 'Daniel Bekele', 'Addis Ababa, Ethiopia', '🇪🇹', 'Living Donor Kidney Transplant', 'Indraprastha Apollo Hospital, New Delhi', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face', 5, 'I was guided at every step for my kidney transplant in India. Total cost was 60% lower than options in Europe with internationally certified clinical quality and zero stress.', NOW(), NOW()),
  ('test-4', 'Grace Wanjiku', 'Nairobi, Kenya', '🇰🇪', 'Robotic Knee Replacement', 'Max Super Specialty Hospital, Saket', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=face', 5, 'After my bilateral robotic knee replacement at Max Hospital, I was walking pain-free within 48 hours. Airport reception, accommodation, and translator support were all arranged seamlessly.', NOW(), NOW()),
  ('test-5', 'Emeka Obi', 'Lagos, Nigeria', '🇳🇬', 'Bone Marrow Transplant', 'BLK-Max Super Speciality Hospital, New Delhi', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face', 5, 'Our medical advisor was available 24/7 on WhatsApp. The pediatric BMT team at BLK was world-class and the transparent cost estimate saved our family from unexpected hospital bills.', NOW(), NOW()),
  ('test-6', 'Fatima Al-Rashid', 'Dubai, UAE', '🇦🇪', 'Proton Beam Cancer Therapy', 'Apollo Proton Cancer Centre, Chennai', 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face', 5, 'The dedicated coordinator guided us step-by-step through our oncology consultations. Advanced precision proton therapy cured the tumor with minimal side effects. Forever grateful.', NOW(), NOW()),
  ('test-7', 'Ahmed Hassan', 'Muscat, Oman', '🇴🇲', 'Living Donor Liver Transplant', 'Artemis Hospital, Gurugram', 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=face', 5, 'The liver transplant journey was daunting, but having verified doctor opinions within 24 hours gave us clarity and confidence. The surgical team at Artemis saved my life.', NOW(), NOW()),
  ('test-8', 'Fatuma Said', 'Dar es Salaam, Tanzania', '🇹🇿', 'Gamma Knife Brain Surgery', 'Fortis Memorial Research Institute, Gurugram', 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=400&fit=crop&crop=face', 5, 'When diagnosed with a complex brain tumor, MediserveIndia connected us with Fortis. The precision surgery was a complete success and post-op care was exceptional.', NOW(), NOW()),
  ('test-9', 'Sarah Mitchell', 'New York, United States', '🇺🇸', 'Minimally Invasive Spine Surgery', 'Manipal Hospital, Bengaluru', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face', 5, 'I was back on my feet within 48 hours after my endoscopic spine procedure. Truly world-class surgical infrastructure and attentive nursing staff.', NOW(), NOW()),
  ('test-10', 'Marcus Vance', 'Toronto, Canada', '🇨🇦', 'Robotic Cardiac Valve Repair', 'Narayana Institute of Cardiac Sciences', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=face', 5, 'Waiting times back home were critical. MediserveIndia arranged my consultation and surgery within 10 days. The clinical precision in Bengaluru was extraordinary.', NOW(), NOW()),
  ('test-11', 'Sarah Nakato', 'Kampala, Uganda', '🇺🇬', 'Pediatric Heart Surgery', 'Fortis Escorts Heart Institute', 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=400&h=400&fit=crop&crop=face', 5, 'The pediatric cardiology team gave our daughter a fresh start. The transparency regarding surgical costs and hospital stay was a huge blessing.', NOW(), NOW()),
  ('test-12', 'Mwansa Banda', 'Lusaka, Zambia', '🇿🇲', 'Spinal Fusion & Disc Surgery', 'Medanta The Medicity', 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&h=400&fit=crop&crop=face', 5, 'After years of severe back pain, my spinal fusion surgery in India changed everything. The doctors were meticulous and recovery was swift.', NOW(), NOW())
ON CONFLICT (id) DO UPDATE SET
  "patientName" = EXCLUDED."patientName",
  country = EXCLUDED.country,
  flag = EXCLUDED.flag,
  treatment = EXCLUDED.treatment,
  hospital = EXCLUDED.hospital,
  image = EXCLUDED.image,
  rating = EXCLUDED.rating,
  content = EXCLUDED.content,
  "updatedAt" = NOW();