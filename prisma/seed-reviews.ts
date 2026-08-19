import { db } from '@/lib/db'

const reviews = [
  {
    patientName: 'Aarav Sharma',
    country: 'India',
    treatment: 'Knee Replacement',
    hospital: 'Medanta The Medicity',
    rating: 5,
    title: 'Exceptional care and quick recovery',
    content: 'I was nervous about my knee replacement surgery, but the team at Medanta made me feel at ease. Dr. Trehan and his team were highly professional. The hospital facilities are world-class, and the rehabilitation support was excellent. I am now walking pain-free after 6 weeks. Highly recommend MediserveIndia for connecting me with the right hospital!',
    helpful: 42,
    verified: true,
  },
  {
    patientName: 'Fatima Al-Rashid',
    country: 'UAE',
    treatment: 'Breast Cancer Treatment',
    hospital: 'Apollo Proton Cancer Centre',
    rating: 5,
    title: 'Life-changing cancer treatment',
    content: 'After being diagnosed with breast cancer, I was overwhelmed. MediserveIndia helped me find Apollo Proton Cancer Centre. The proton therapy was cutting-edge with minimal side effects. The doctors explained everything patiently. The international patient team arranged my accommodation and translator. I am now cancer-free and forever grateful.',
    helpful: 38,
    verified: true,
  },
  {
    patientName: 'John Mwangi',
    country: 'Kenya',
    treatment: 'Heart Bypass Surgery',
    hospital: 'Indraprastha Apollo Hospital',
    rating: 5,
    title: 'Affordable world-class cardiac care',
    content: 'The cost of heart bypass in Kenya was 3x higher than in India. MediserveIndia connected me with Apollo Hospital in Delhi. The surgery was successful, and the care I received was comparable to any Western hospital. The entire process from airport pickup to discharge was smooth. Thank you MediserveIndia!',
    helpful: 35,
    verified: true,
  },
  {
    patientName: 'Maria Santos',
    country: 'Philippines',
    treatment: 'Hair Transplant',
    hospital: 'Medical Park Hospital',
    rating: 4,
    title: 'Great results, minor wait times',
    content: 'My hair transplant in Istanbul exceeded my expectations. The surgeon was experienced and the clinic modern. The only issue was some wait time on the day of procedure, but the results after 6 months are amazing. MediserveIndia coordinated everything including my hotel and airport transfers.',
    helpful: 28,
    verified: true,
  },
  {
    patientName: 'David Okonkwo',
    country: 'Nigeria',
    treatment: 'Liver Transplant',
    hospital: 'Fortis Memorial Research Institute',
    rating: 5,
    title: 'A second chance at life',
    content: 'My father needed an urgent liver transplant. MediserveIndia responded within hours and connected us with Fortis. Dr. Vivek Vij performed the surgery successfully. The post-operative care was exceptional. The cost was 70% less than in the US. We are forever indebted to the MediserveIndia team for their swift action.',
    helpful: 51,
    verified: true,
  },
  {
    patientName: 'Sarah Mitchell',
    country: 'United Kingdom',
    treatment: 'Hip Replacement',
    hospital: 'Bumrungrad International Hospital',
    rating: 5,
    title: 'Saved £15,000 and got better care',
    content: 'I was on a waiting list in the UK for 18 months. Through MediserveIndia, I got my hip replacement in Bangkok within 3 weeks. The hospital standards were equal to or better than any UK private hospital. The staff spoke excellent English and the food was great. I am now walking without pain for the first time in 5 years.',
    helpful: 44,
    verified: true,
  },
  {
    patientName: 'Rajesh Patel',
    country: 'United States',
    treatment: 'Gastric Bypass Surgery',
    hospital: 'BLK Super Speciality Hospital',
    rating: 5,
    title: 'Life-changing bariatric surgery',
    content: 'After struggling with obesity for years, I decided to get gastric bypass in India. The cost was 80% less than in the US. The surgical team at BLK was incredibly skilled. I have lost 45 kg in 8 months and my diabetes is in remission. MediserveIndia made the entire journey stress-free.',
    helpful: 39,
    verified: true,
  },
  {
    patientName: 'Aisha Mohammed',
    country: 'Bangladesh',
    treatment: 'Brain Tumor Surgery',
    hospital: 'Fortis Memorial Research Institute',
    rating: 5,
    title: 'Expert neurosurgery saved my husband',
    content: 'When my husband was diagnosed with a brain tumor, we were devastated. MediserveIndia connected us with Dr. Vaishya at Fortis. The cyberknife treatment was non-invasive and highly effective. The international patient coordinator helped with everything from visa to accommodation. My husband is now tumor-free and recovering well.',
    helpful: 47,
    verified: true,
  },
  {
    patientName: 'Chen Wei',
    country: 'Singapore',
    treatment: 'Spinal Fusion Surgery',
    hospital: 'Medicana Camlica Hospital',
    rating: 4,
    title: 'Good experience overall',
    content: 'My spinal fusion surgery in Istanbul went well. The hospital was modern and clean. The surgeon was very experienced. The only downside was the language barrier at times, but MediserveIndia arranged a translator which helped a lot. Recovery is progressing well 3 months post-surgery.',
    helpful: 22,
    verified: true,
  },
  {
    patientName: 'Emily Johnson',
    country: 'Australia',
    treatment: 'IVF Treatment',
    hospital: 'Zulekha Hospital',
    rating: 5,
    title: 'Our dream came true',
    content: 'After 7 years of trying for a baby, we decided to try IVF in Dubai through MediserveIndia. The fertility specialist at Zulekha Hospital was amazing. The cost was half of what we would pay in Australia. We are now 12 weeks pregnant! The care and emotional support throughout was outstanding.',
    helpful: 33,
    verified: true,
  },
  {
    patientName: 'Mohammed Ali',
    country: 'Egypt',
    treatment: 'Bone Marrow Transplant',
    hospital: 'BLK Super Speciality Hospital',
    rating: 5,
    title: 'Excellent transplant program',
    content: 'My son needed a bone marrow transplant. MediserveIndia helped us find BLK which has one of the best BMT programs in Asia. The doctors were compassionate and highly skilled. The entire process took 6 weeks and my son is now in remission. The international team made us feel like family.',
    helpful: 41,
    verified: true,
  },
  {
    patientName: 'Grace Adeyemi',
    country: 'Nigeria',
    treatment: 'Cochlear Implant',
    hospital: 'Indraprastha Apollo Hospital',
    rating: 5,
    title: 'My daughter can hear now',
    content: 'My 3-year-old daughter was born deaf. The cost of cochlear implant in Nigeria was prohibitive. Through MediserveIndia, we got it done at Apollo Delhi for 60% less. The surgery was successful and my daughter is now responding to sounds. This has changed our family\'s life. Thank you MediserveIndia!',
    helpful: 36,
    verified: true,
  },
]

const indianReviews = [
  {
    patientName: 'Priya Singh',
    country: 'India',
    treatment: 'Knee Replacement',
    hospital: 'Medanta The Medicity',
    rating: 5,
    title: 'Ghutna replacement se nayi zindagi',
    content: 'मेरे घुटने के दर्द ने मेरी ज़िंदगी मुश्किल कर दी थी। MediserveIndia ने मुझे Medanta से जोड़ा और आज मैं बिना दर्द के चल सकती हूँ। सर्जरी का खर्च भी बहुत किफ़ायती था और EMI का ऑप्शन भी मिला। बहुत-बहुत शुक्रिया!',
    helpful: 34,
    verified: true,
  },
  {
    patientName: 'Rahul Verma',
    country: 'India',
    treatment: 'Hair Transplant',
    hospital: 'Artemis Hospital',
    rating: 5,
    title: 'Affordable hair transplant in Delhi',
    content: 'I was losing confidence due to hairfall. Got FUE hair transplant at Artemis through MediserveIndia. The cost was very reasonable compared to other clinics. 2500 grafts in one session, natural results after 8 months. Best decision I ever made.',
    helpful: 27,
    verified: true,
  },
  {
    patientName: 'Sunita Devi',
    country: 'India',
    treatment: 'Cataract Surgery',
    hospital: 'Indraprastha Apollo Hospital',
    rating: 5,
    title: 'Aankhon ki roshni wapas mili',
    content: 'मोतियाबिंद के कारण मुझे ठीक से दिखाई नहीं देता था। MediserveIndia ने मेरा इलाज Apollo Hospital में करवाया। सर्जरी के बाद अब मैं बिना चश्मे के भी देख सकती हूँ। खर्चा भी बहुत कम आया, धन्यवाद MediserveIndia टीम!',
    helpful: 19,
    verified: true,
  },
  {
    patientName: 'Amit Khanna',
    country: 'India',
    treatment: 'Cardiology',
    hospital: 'Fortis Memorial Research Institute',
    rating: 5,
    title: 'Heart surgery se bach gaya',
    content: 'मुझे heart attack आया था और emergency में MediserveIndia ने तुरंत Fortis में admission करवाया। Angioplasty successful रही और अब मैं पूरी तरह ठीक हूँ। समय पर मिली मदद ने मेरी जान बचाई। MediserveIndia की 24/7 सपोर्ट टीम ने हर कदम पर मेरी मदद की।',
    helpful: 45,
    verified: true,
  },
]

const allReviews = [...reviews, ...indianReviews]

async function main() {
  console.log('Seeding patient reviews...')
  await db.patientReview.deleteMany()

  for (const r of allReviews) {
    await db.patientReview.create({ data: r })
  }
  console.log(`Seeded ${allReviews.length} patient reviews`)
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(async () => { await db.$disconnect() })
