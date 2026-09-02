-- ====================================================================
-- MediserveIndia Supabase PostgreSQL Schema & Seed Migration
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

-- Indexes for Query Performance
CREATE INDEX IF NOT EXISTS "idx_inquiry_reference" ON "MedicalInquiry" ("referenceNumber");
CREATE INDEX IF NOT EXISTS "idx_inquiry_status" ON "MedicalInquiry" ("status");
CREATE INDEX IF NOT EXISTS "idx_inquiry_created" ON "MedicalInquiry" ("createdAt" DESC);
CREATE INDEX IF NOT EXISTS "idx_report_inquiry" ON "MedicalReport" ("inquiryId");
CREATE INDEX IF NOT EXISTS "idx_procedure_category" ON "Procedure" ("category");
CREATE INDEX IF NOT EXISTS "idx_doctor_speciality" ON "Doctor" ("speciality");
CREATE INDEX IF NOT EXISTS "idx_hospital_featured" ON "Hospital" ("featured");

-- Enable Row Level Security (RLS) & Public Access Policies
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
