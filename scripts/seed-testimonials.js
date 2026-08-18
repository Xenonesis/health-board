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
    patientName: 'Rajesh Sharma',
    country: 'New Delhi, India',
    flag: '🇮🇳',
    treatment: 'CABG Cardiac Bypass Surgery',
    hospital: 'Medanta The Medicity, Gurugram',
    rating: 5,
    image: '/images/testimonials/rajesh.jpg',
    content: 'MediserveIndia made my cardiac surgery journey completely stress-free. From coordinating the second opinion to hospital admission under Dr. Trehan, everything was smooth and transparent.',
  },
  {
    id: 'test-2',
    patientName: 'Priya Venkataraman',
    country: 'Chennai, India',
    flag: '🇮🇳',
    treatment: 'Living Donor Liver Transplant',
    hospital: 'Indraprastha Apollo Hospital',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face',
    content: 'When my father needed a living donor liver transplant, our medical coordinator obtained itemized quotes from 3 top hospitals within 24 hours. The clinical team provided exceptional care.',
  },
  {
    id: 'test-3',
    patientName: 'Amitabh Sen',
    country: 'Kolkata, India',
    flag: '🇮🇳',
    treatment: 'Robotic Knee Replacement',
    hospital: 'Max Super Specialty Hospital, Saket',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    content: 'After my bilateral robotic knee replacement at Max Hospital, I was walking pain-free within 48 hours. Zero extra agent markups and complete price transparency.',
  },
  {
    id: 'test-4',
    patientName: 'Sunita Deshmukh',
    country: 'Mumbai, India',
    flag: '🇮🇳',
    treatment: 'Proton Beam Cancer Therapy',
    hospital: 'Apollo Proton Cancer Centre, Chennai',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=face',
    content: 'The dedicated coordinator guided us step-by-step through our oncology consultations. Advanced precision proton therapy cured the tumor with minimal side effects.',
  },
  {
    id: 'test-5',
    patientName: 'Vikram Malhotra',
    country: 'Bengaluru, India',
    flag: '🇮🇳',
    treatment: 'Bone Marrow Transplant',
    hospital: 'BLK-Max Super Speciality Hospital',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face',
    content: 'Our medical advisor was available 24/7 on WhatsApp. The pediatric BMT team at BLK was world-class and the transparent cost estimate saved our family from unexpected hospital bills.',
  },
  {
    id: 'test-6',
    patientName: 'Ananya Bannerjee',
    country: 'Hyderabad, India',
    flag: '🇮🇳',
    treatment: 'Complex Neuro-Vascular Surgery',
    hospital: 'Artemis Hospital, Gurugram',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop&crop=face',
    content: 'The care desk coordination was seamless. Dr. Vaishya and the neurosurgical ICU team provided unmatched clinical attention and round-the-clock care.',
  },
  {
    id: 'test-7',
    patientName: 'Aisha Mohammed',
    country: 'Dhaka, Bangladesh',
    flag: '🇧🇩',
    treatment: 'CABG Bypass Surgery',
    hospital: 'Medanta The Medicity',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face',
    content: 'MediserveIndia helped my father receive world-class cardiac bypass surgery in New Delhi with complete visa assistance and hospital lounge reception.',
  },
  {
    id: 'test-8',
    patientName: 'Daniel Bekele',
    country: 'Addis Ababa, Ethiopia',
    flag: '🇪🇹',
    treatment: 'Kidney Transplant',
    hospital: 'Indraprastha Apollo Hospital',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=face',
    content: 'I was guided at every step for my kidney transplant in India. Total cost was 60% lower than options in Europe with internationally certified clinical quality.',
  },
  {
    id: 'test-9',
    patientName: 'James Wilson',
    country: 'London, United Kingdom',
    flag: '🇬🇧',
    treatment: 'Total Hip Replacement',
    hospital: 'Apollo Hospital Delhi',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&h=400&fit=crop&crop=face',
    content: 'Saved over £14,000 avoiding long NHS waiting lists. The hospital robotic orthopedics suite was comparable to the top private clinics in Harley Street.',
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
