-- Migration: Performance optimization indexes & RLS policy hardening
-- Target: Supabase Postgres (ifaxnxvvtvennwingsxx)

-- 1. Enable pg_trgm for fast text search
CREATE EXTENSION IF NOT EXISTS pg_trgm WITH SCHEMA extensions;

-- 2. Composite index on Hospital for featured + rating queries
CREATE INDEX IF NOT EXISTS idx_hospital_featured_rating 
ON public."Hospital" (featured, rating DESC);

-- 3. Trigram GIN indexes for fast ILIKE search (location & name)
CREATE INDEX IF NOT EXISTS idx_hospital_location_trgm 
ON public."Hospital" USING gin (location extensions.gin_trgm_ops);

CREATE INDEX IF NOT EXISTS idx_hospital_name_trgm 
ON public."Hospital" USING gin (name extensions.gin_trgm_ops);

-- 4. Doctor composite index for speciality + rating
CREATE INDEX IF NOT EXISTS idx_doctor_speciality_rating 
ON public."Doctor" (speciality, rating DESC);

-- 5. Procedure index for category + startingPrice
CREATE INDEX IF NOT EXISTS idx_procedure_category_price 
ON public."Procedure" (category, "startingPrice" ASC);

-- 6. RLS Policy Hardening: explicitly scope to anon and authenticated
ALTER POLICY "Public Read Hospitals" ON public."Hospital" TO anon, authenticated;
ALTER POLICY "Public Read Doctors" ON public."Doctor" TO anon, authenticated;
ALTER POLICY "Public Read Procedures" ON public."Procedure" TO anon, authenticated;
ALTER POLICY "Public Read Destinations" ON public."Destination" TO anon, authenticated;
ALTER POLICY "Public Read Articles" ON public."Article" TO anon, authenticated;
ALTER POLICY "Public Read Reviews" ON public."PatientReview" TO anon, authenticated;
ALTER POLICY "Public Read Testimonials" ON public."Testimonial" TO anon, authenticated;
