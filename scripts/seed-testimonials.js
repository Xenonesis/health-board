const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.resolve(__dirname, '../db/custom.db');
const db = new Database(dbPath);

console.log('Seeding testimonials into SQLite database...');

// Create Testimonial table if it does not exist
db.exec(`
  CREATE TABLE IF NOT EXISTS "Testimonial" (
    "id" TEXT PRIMARY KEY,
    "patientName" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "flag" TEXT NOT NULL,
    "treatment" TEXT NOT NULL,
    "hospital" TEXT NOT NULL,
    "image" TEXT NOT NULL,
    "rating" INTEGER NOT NULL DEFAULT 5,
    "content" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
`);

// Clear existing testimonials to ensure fresh data
db.prepare(`DELETE FROM "Testimonial"`).run();

const testimonials = [
  {
    id: 'test-1',
    patientName: 'James Wilson',
    country: 'London, United Kingdom',
    flag: '🇬🇧',
    treatment: 'Total Hip Replacement',
    hospital: 'Apollo Hospitals, Chennai',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&h=400&fit=crop&crop=face',
    content: 'Saved over £14,000 avoiding long NHS wait times. The hospital standard and modern robotic orthopedics suite were comparable to the top private clinics in London.',
  },
  {
    id: 'test-2',
    patientName: 'Aisha Mohammed',
    country: 'Dhaka, Bangladesh',
    flag: '🇧🇩',
    treatment: 'CABG Cardiac Bypass Surgery',
    hospital: 'Medanta The Medicity, Gurugram',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face',
    content: 'MediserveIndia made my father\'s cardiac surgery journey completely stress-free. From coordinating doctor opinions to hospital admission under Dr. Trehan, everything was smooth and transparent.',
  },
  {
    id: 'test-3',
    patientName: 'Daniel Bekele',
    country: 'Addis Ababa, Ethiopia',
    flag: '🇪🇹',
    treatment: 'Living Donor Kidney Transplant',
    hospital: 'Indraprastha Apollo Hospital, New Delhi',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    content: 'I was guided at every step for my kidney transplant in India. Total cost was 60% lower than options in Europe with internationally certified clinical quality and zero stress.',
  },
  {
    id: 'test-4',
    patientName: 'Grace Wanjiku',
    country: 'Nairobi, Kenya',
    flag: '🇰🇪',
    treatment: 'Robotic Knee Replacement',
    hospital: 'Max Super Specialty Hospital, Saket',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=face',
    content: 'After my bilateral robotic knee replacement at Max Hospital, I was walking pain-free within 48 hours. Airport reception, accommodation, and translator support were all arranged seamlessly.',
  },
  {
    id: 'test-5',
    patientName: 'Emeka Obi',
    country: 'Lagos, Nigeria',
    flag: '🇳🇬',
    treatment: 'Bone Marrow Transplant',
    hospital: 'BLK-Max Super Speciality Hospital, New Delhi',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face',
    content: 'Our medical advisor was available 24/7 on WhatsApp. The pediatric BMT team at BLK was world-class and the transparent cost estimate saved our family from unexpected hospital bills.',
  },
  {
    id: 'test-6',
    patientName: 'Fatima Al-Rashid',
    country: 'Dubai, UAE',
    flag: '🇦🇪',
    treatment: 'Proton Beam Cancer Therapy',
    hospital: 'Apollo Proton Cancer Centre, Chennai',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face',
    content: 'The dedicated coordinator guided us step-by-step through our oncology consultations. Advanced precision proton therapy cured the tumor with minimal side effects. Forever grateful.',
  },
  {
    id: 'test-7',
    patientName: 'Ahmed Hassan',
    country: 'Muscat, Oman',
    flag: '🇴🇲',
    treatment: 'Living Donor Liver Transplant',
    hospital: 'Artemis Hospital, Gurugram',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=face',
    content: 'The liver transplant journey was daunting, but having verified doctor opinions within 24 hours gave us clarity and confidence. The surgical team at Artemis saved my life.',
  },
  {
    id: 'test-8',
    patientName: 'Fatuma Said',
    country: 'Dar es Salaam, Tanzania',
    flag: '🇹🇿',
    treatment: 'Gamma Knife Brain Surgery',
    hospital: 'Fortis Memorial Research Institute, Gurugram',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=400&fit=crop&crop=face',
    content: 'When diagnosed with a complex brain tumor, MediserveIndia connected us with Fortis. The precision surgery was a complete success and post-op care was exceptional.',
  },
  {
    id: 'test-9',
    patientName: 'Sarah Mitchell',
    country: 'New York, United States',
    flag: '🇺🇸',
    treatment: 'Minimally Invasive Spine Surgery',
    hospital: 'Manipal Hospital, Bengaluru',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face',
    content: 'I was back on my feet within 48 hours after my endoscopic spine procedure. Truly world-class surgical infrastructure and attentive nursing staff.',
  },
  {
    id: 'test-10',
    patientName: 'Marcus Vance',
    country: 'Toronto, Canada',
    flag: '🇨🇦',
    treatment: 'Robotic Cardiac Valve Repair',
    hospital: 'Narayana Institute of Cardiac Sciences',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=face',
    content: 'Waiting times back home were critical. MediserveIndia arranged my consultation and surgery within 10 days. The clinical precision in Bengaluru was extraordinary.',
  },
  {
    id: 'test-11',
    patientName: 'Sarah Nakato',
    country: 'Kampala, Uganda',
    flag: '🇺🇬',
    treatment: 'Pediatric Heart Surgery',
    hospital: 'Fortis Escorts Heart Institute',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=400&h=400&fit=crop&crop=face',
    content: 'The pediatric cardiology team gave our daughter a fresh start. The transparency regarding surgical costs and hospital stay was a huge blessing.',
  },
  {
    id: 'test-12',
    patientName: 'Mwansa Banda',
    country: 'Lusaka, Zambia',
    flag: '🇿🇲',
    treatment: 'Spinal Fusion & Disc Surgery',
    hospital: 'Medanta The Medicity',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&h=400&fit=crop&crop=face',
    content: 'After years of severe back pain, my spinal fusion surgery in India changed everything. The doctors were meticulous and recovery was swift.',
  },
];

const insertStmt = db.prepare(`
  INSERT INTO "Testimonial" ("id", "patientName", "country", "flag", "treatment", "hospital", "image", "rating", "content", "createdAt", "updatedAt")
  VALUES (@id, @patientName, @country, @flag, @treatment, @hospital, @image, @rating, @content, datetime('now'), datetime('now'))
`);

for (const t of testimonials) {
  insertStmt.run(t);
}

console.log(`Successfully seeded ${testimonials.length} testimonials into the database!`);
db.close();
