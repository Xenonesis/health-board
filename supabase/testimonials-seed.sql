-- ============================================================
-- MediserveIndia — International Patient Testimonials Seed
-- Replaces all patient testimonials with international patient
-- stories (African, Bangladeshi, American and global patients).
-- Safe to re-run: idempotent.
-- ============================================================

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
