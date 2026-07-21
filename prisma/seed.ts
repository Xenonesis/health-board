import { db } from '@/lib/db'

const specialities = [
  'Cardiology', 'Oncology', 'Orthopedics', 'Neurology', 'Transplants',
  'Bariatric Surgery', 'Cosmetic Surgery', 'Fertility', 'Urology', 'Dental'
]

const hospitals = [
  {
    name: 'Medanta The Medicity',
    location: 'Gurgaon, India',
    country: 'India',
    image: "https://placehold.co/800x600/1a9fde/ffffff?text=Medanta+The+Medicity",
    description: 'One of India\'s largest multi-super specialty institutes, Medanta offers world-class medical care with 1250+ beds, 22 super-specialties and over 800 doctors led by Dr. Naresh Trehan.',
    rating: 4.8,
    reviews: 2340,
    featured: true,
    specialities: JSON.stringify(['Cardiology', 'Neurology', 'Transplants', 'Oncology', 'Orthopedics'])
  },
  {
    name: 'Indraprastha Apollo Hospital',
    location: 'New Delhi, India',
    country: 'India',
    image: "https://placehold.co/800x600/1a9fde/ffffff?text=Indraprastha+Apollo+Hospital",
    description: 'A flagship hospital of the Apollo Group, JCI accredited with 710 beds and 52 specialties. Pioneer in transplant surgeries and cardiac care in India.',
    rating: 4.7,
    reviews: 3120,
    featured: true,
    specialities: JSON.stringify(['Cardiology', 'Transplants', 'Oncology', 'Orthopedics', 'Neurology'])
  },
  {
    name: 'Bumrungrad International Hospital',
    location: 'Bangkok, Thailand',
    country: 'Thailand',
    image: "https://placehold.co/800x600/1a9fde/ffffff?text=Artemis+Hospital",
    description: 'World-renowned JCI accredited hospital treating over 1 million patients annually from 190+ countries. Leading destination for medical tourism in Asia.',
    rating: 4.9,
    reviews: 5210,
    featured: true,
    specialities: JSON.stringify(['Cardiology', 'Oncology', 'Orthopedics', 'Transplants', 'Cosmetic Surgery'])
  },
  {
    name: 'Artemis Hospital',
    location: 'Gurgaon, India',
    country: 'India',
    image: "https://placehold.co/800x600/1a9fde/ffffff?text=BLK+Super+Speciality+Hospital",
    description: 'JCI & NABH accredited 400-bed super-specialty hospital offering advanced medical care with state-of-the-art technology and internationally trained doctors.',
    rating: 4.6,
    reviews: 1840,
    featured: true,
    specialities: JSON.stringify(['Cardiology', 'Oncology', 'Orthopedics', 'Transplants'])
  },
  {
    name: 'Max Super Specialty Hospital',
    location: 'Saket, New Delhi, India',
    country: 'India',
    image: "https://placehold.co/800x600/1a9fde/ffffff?text=Max+Super+Specialty+Hospital",
    description: '530+ bed NABH accredited hospital providing comprehensive super-specialty care. Known for cardiac sciences, oncology and transplant programs.',
    rating: 4.7,
    reviews: 2560,
    featured: true,
    specialities: JSON.stringify(['Cardiology', 'Oncology', 'Transplants', 'Neurology'])
  },
  {
    name: 'Medicana Camlica Hospital',
    location: 'Istanbul, Turkey',
    country: 'Turkey',
    image: "https://placehold.co/800x600/1a9fde/ffffff?text=Zulekha+Hospital",
    description: 'JCI accredited hospital in Istanbul specializing in cardiology, oncology and organ transplants. Popular destination for international patients across Europe & Asia.',
    rating: 4.6,
    reviews: 1450,
    featured: true,
    specialities: JSON.stringify(['Cardiology', 'Oncology', 'Transplants', 'Orthopedics'])
  },
  {
    name: 'BLK Super Speciality Hospital',
    location: 'New Delhi, India',
    country: 'India',
    image: "https://placehold.co/800x600/1a9fde/ffffff?text=Apollo+Proton+Cancer+Centre",
    description: '650-bed NABH accredited super-specialty hospital renowned for its Bone Marrow Transplant centre, oncology and comprehensive cardiac care.',
    rating: 4.7,
    reviews: 1980,
    featured: true,
    specialities: JSON.stringify(['Transplants', 'Oncology', 'Cardiology', 'Orthopedics'])
  },
  {
    name: 'Medical Park Bahcelievler Hospital',
    location: 'Istanbul, Turkey',
    country: 'Turkey',
    image: "https://placehold.co/800x600/1a9fde/ffffff?text=Fortis+Memorial+Research+Institute",
    description: 'JCI accredited 280-bed hospital offering advanced treatments with 90+ specialty departments. Turkey\'s leading medical tourism brand.',
    rating: 4.5,
    reviews: 1240,
    featured: true,
    specialities: JSON.stringify(['Cardiology', 'Oncology', 'Orthopedics', 'Bariatric Surgery'])
  },
  {
    name: 'Zulekha Hospital',
    location: 'Dubai, United Arab Emirates',
    country: 'UAE',
    image: "https://placehold.co/800x600/1a9fde/ffffff?text=Quironsalud+Madrid+University+Hospital",
    description: 'Leading healthcare provider in the UAE with 150+ beds and 30+ specialties. Renowned for cardiology, orthopedics & maternity care.',
    rating: 4.5,
    reviews: 980,
    featured: true,
    specialities: JSON.stringify(['Cardiology', 'Orthopedics', 'Fertility', 'Urology'])
  },
  {
    name: 'Apollo Proton Cancer Centre',
    location: 'Chennai, India',
    country: 'India',
    image: "https://placehold.co/800x600/1a9fde/ffffff?text=Bumrungrad+International+Hospital",
    description: 'South Asia & Middle East\'s first and only Proton Therapy centre. A dedicated comprehensive cancer care hospital with cutting-edge technology.',
    rating: 4.8,
    reviews: 760,
    featured: true,
    specialities: JSON.stringify(['Oncology'])
  },
  {
    name: 'Fortis Memorial Research Institute',
    location: 'Gurgaon, India',
    country: 'India',
    image: "https://placehold.co/800x600/1a9fde/ffffff?text=Medicana+Camlica+Hospital",
    description: '1000-bed multi-super specialty quaternary care hospital, considered one of the best oncology and transplant centres in the region.',
    rating: 4.6,
    reviews: 2100,
    featured: true,
    specialities: JSON.stringify(['Oncology', 'Transplants', 'Cardiology', 'Neurology'])
  },
  {
    name: 'Quironsalud Madrid University Hospital',
    location: 'Madrid, Spain',
    country: 'Spain',
    image: "https://placehold.co/800x600/1a9fde/ffffff?text=Medical+Park+Hospital",
    description: 'Spain\'s largest hospital group. Internationally recognized for oncology, neurosurgery, and advanced robotic surgery programs.',
    rating: 4.7,
    reviews: 1320,
    featured: true,
    specialities: JSON.stringify(['Oncology', 'Neurology', 'Cardiology', 'Orthopedics'])
  }
]

const doctors = [
  { name: 'Dr. Naresh Trehan', speciality: 'Cardiology', hospital: 'Medanta The Medicity', location: 'Gurgaon, India', image: 'https://ui-avatars.com/api/?name=Dr.+Naresh+Trehan&background=1a9fde&color=fff&size=400&font-size=0.33&bold=true', experience: 40, rating: 4.9, reviews: 820, qualifications: 'MBBS, MS, FRCS, FACS', about: 'Renowned cardiovascular and cardiothoracic surgeon with over 40 years of experience. Performed 50,000+ successful cardiac surgeries.' },
  { name: 'Dr. Muthu Jothi', speciality: 'Cardiology', hospital: 'Indraprastha Apollo Hospital', location: 'New Delhi, India', image: 'https://ui-avatars.com/api/?name=Dr.+Muthu+Jothi&background=1a9fde&color=fff&size=400&font-size=0.33&bold=true', experience: 32, rating: 4.8, reviews: 540, qualifications: 'MS, MCh, FRCS', about: 'Senior Consultant Paediatric Cardiac Surgeon with 32+ years at Apollo Hospitals, specializing in congenital heart defects.' },
  { name: 'Dr. Ashok Rajput', speciality: 'Oncology', hospital: 'BLK Super Speciality Hospital', location: 'New Delhi, India', image: 'https://ui-avatars.com/api/?name=Dr.+Ashok+Rajput&background=1a9fde&color=fff&size=400&font-size=0.33&bold=true', experience: 38, rating: 4.8, reviews: 690, qualifications: 'MS, MCh', about: 'Pioneer in surgical oncology in India, performing complex cancer surgeries including robotic and minimally invasive techniques.' },
  { name: 'Dr. Subhash Khanna', speciality: 'Orthopedics', hospital: 'Max Super Specialty Hospital', location: 'New Delhi, India', image: 'https://ui-avatars.com/api/?name=Dr.+Subhash+Khanna&background=1a9fde&color=fff&size=400&font-size=0.33&bold=true', experience: 30, rating: 4.7, reviews: 430, qualifications: 'MS, MCh', about: 'Leading joint replacement surgeon, having performed over 10,000 knee and hip replacement surgeries.' },
  { name: 'Dr. Sandeep Vaishya', speciality: 'Neurology', hospital: 'Fortis Memorial Research Institute', location: 'Gurgaon, India', image: 'https://ui-avatars.com/api/?name=Dr.+Sandeep+Vaishya&background=1a9fde&color=fff&size=400&font-size=0.33&bold=true', experience: 25, rating: 4.8, reviews: 510, qualifications: 'MCh, Fellowship Neurosurgery', about: 'Renowned neurosurgeon specializing in Gamma Knife surgery, brain tumors and spinal disorders.' },
  { name: 'Dr. Subodh Shukla', speciality: 'Transplants', hospital: 'Medanta The Medicity', location: 'Gurgaon, India', image: 'https://ui-avatars.com/api/?name=Dr.+Subodh+Shukla&background=1a9fde&color=fff&size=400&font-size=0.33&bold=true', experience: 28, rating: 4.7, reviews: 380, qualifications: 'MS, MCh', about: 'Expert liver transplant surgeon having performed 1500+ liver transplants with excellent success rates.' },
  { name: 'Dr. Pradeep Saxena', speciality: 'Bariatric Surgery', hospital: 'Apollo Hospital', location: 'New Delhi, India', image: 'https://ui-avatars.com/api/?name=Dr.+Pradeep+Saxena&background=1a9fde&color=fff&size=400&font-size=0.33&bold=true', experience: 22, rating: 4.6, reviews: 290, qualifications: 'MS, Fellowship Bariatric', about: 'Leading bariatric and metabolic surgeon, pioneer of sleeve gastrectomy in India.' },
  { name: 'Dr. Amitabh Goel', speciality: 'Oncology', hospital: 'Artemis Hospital', location: 'Gurgaon, India', image: 'https://ui-avatars.com/api/?name=Dr.+Amitabh+Goel&background=1a9fde&color=fff&size=400&font-size=0.33&bold=true', experience: 24, rating: 4.7, reviews: 360, qualifications: 'MS, MCh Oncology', about: 'Surgical oncologist specializing in head & neck cancers and breast cancer treatment.' },
  { name: 'Dr. Khalid Al Saeed', speciality: 'Cardiology', hospital: 'Medicana Camlica Hospital', location: 'Istanbul, Turkey', image: 'https://ui-avatars.com/api/?name=Dr.+Khalid+Al+Saeed&background=1a9fde&color=fff&size=400&font-size=0.33&bold=true', experience: 26, rating: 4.7, reviews: 410, qualifications: 'MD, Fellowship Cardiology', about: 'Interventional cardiologist performing complex angioplasties and structural heart interventions.' },
  { name: 'Dr. Hatice Demir', speciality: 'Cosmetic Surgery', hospital: 'Medical Park Hospital', location: 'Istanbul, Turkey', image: 'https://ui-avatars.com/api/?name=Dr.+Hatice+Demir&background=1a9fde&color=fff&size=400&font-size=0.33&bold=true', experience: 20, rating: 4.8, reviews: 580, qualifications: 'MD, Plastic Surgery', about: 'Renowned plastic and cosmetic surgeon specializing in rhinoplasty, facelifts and body contouring.' },
  { name: 'Dr. Rajesh Sharma', speciality: 'Cardiology', hospital: 'Apollo Hospital', location: 'Chennai, India', image: 'https://ui-avatars.com/api/?name=Dr.+Rajesh+Sharma&background=1a9fde&color=fff&size=400&font-size=0.33&bold=true', experience: 35, rating: 4.8, reviews: 670, qualifications: 'MS, MCh', about: 'Pediatric cardiac surgeon with expertise in complex congenital heart defect repairs including TOF and TAPVR.' },
  { name: 'Dr. Vivek Vij', speciality: 'Transplants', hospital: 'Fortis Hospital', location: 'Noida, India', image: 'https://ui-avatars.com/api/?name=Dr.+Vivek+Vij&background=1a9fde&color=fff&size=400&font-size=0.33&bold=true', experience: 24, rating: 4.9, reviews: 590, qualifications: 'MS, MCh, Fellowship Transplant', about: 'Liver transplant surgeon with 2500+ successful transplants. Among the highest volume living donor liver transplant surgeons globally.' }
]

const procedures = [
  // Bariatric
  { name: 'Gastric Ballooning', category: 'Bariatric Surgery', description: 'Non-surgical weight loss procedure using an inflatable balloon placed in the stomach to reduce food intake.', icon: 'Circle', startingPrice: 3500, destinations: JSON.stringify(['India', 'Turkey']), duration: '1-2 days' },
  { name: 'Gastric Band Surgery', category: 'Bariatric Surgery', description: 'Adjustable gastric band placed around the upper stomach to restrict food intake and promote weight loss.', icon: 'Circle', startingPrice: 5500, destinations: JSON.stringify(['India', 'Turkey']), duration: '2-3 days' },
  { name: 'Sleeve Gastrectomy', category: 'Bariatric Surgery', description: 'Surgical removal of a large portion of the stomach to create a sleeve-shaped stomach, restricting food intake.', icon: 'Circle', startingPrice: 6500, destinations: JSON.stringify(['India', 'Turkey']), duration: '3-4 days' },
  { name: 'Gastric Bypass Surgery', category: 'Bariatric Surgery', description: 'Roux-en-Y gastric bypass, creating a small stomach pouch connected directly to the small intestine.', icon: 'Circle', startingPrice: 7500, destinations: JSON.stringify(['India', 'Turkey']), duration: '4-5 days' },
  { name: 'Weight Loss Surgery', category: 'Bariatric Surgery', description: 'Comprehensive bariatric procedures including revisional surgery options for failed weight loss.', icon: 'Circle', startingPrice: 7000, destinations: JSON.stringify(['India', 'Turkey', 'Mexico']), duration: '3-5 days' },
  // Cardiology
  { name: 'Abdominal Aortic Aneurysm Repair', category: 'Cardiology', description: 'Surgical repair of a weakened and bulging section of the aorta in the abdomen.', icon: 'Heart', startingPrice: 12000, destinations: JSON.stringify(['India', 'Turkey']), duration: '7-10 days' },
  { name: 'AICD Implantation', category: 'Cardiology', description: 'Automated Implantable Cardioverter-Defibrillator placement to monitor and correct life-threatening arrhythmias.', icon: 'Heart', startingPrice: 14000, destinations: JSON.stringify(['India', 'Turkey']), duration: '4-6 days' },
  { name: 'ASD Closure', category: 'Cardiology', description: 'Atrial Septal Defect closure to repair a hole in the heart wall between the upper chambers.', icon: 'Heart', startingPrice: 6500, destinations: JSON.stringify(['India', 'Turkey']), duration: '5-7 days' },
  { name: 'CABG Surgery', category: 'Cardiology', description: 'Coronary Artery Bypass Graft surgery to improve blood flow to the heart by bypassing blocked arteries.', icon: 'Heart', startingPrice: 4500, destinations: JSON.stringify(['India', 'Turkey']), duration: '10-14 days' },
  { name: 'Coronary Angioplasty', category: 'Cardiology', description: 'Minimally invasive procedure to open clogged coronary arteries using a balloon and stent.', icon: 'Heart', startingPrice: 3500, destinations: JSON.stringify(['India', 'Turkey']), duration: '3-5 days' },
  { name: 'Heart Valve Replacement Surgery', category: 'Cardiology', description: 'Surgical replacement of diseased heart valves with mechanical or biological prosthetic valves.', icon: 'Heart', startingPrice: 6500, destinations: JSON.stringify(['India', 'Turkey']), duration: '10-14 days' },
  { name: 'Mitral Valve Replacement', category: 'Cardiology', description: 'Surgical replacement of the mitral valve to treat severe valve disease and regurgitation.', icon: 'Heart', startingPrice: 7000, destinations: JSON.stringify(['India', 'Turkey']), duration: '10-14 days' },
  { name: 'Pacemaker Implantation', category: 'Cardiology', description: 'Implantation of a small device to regulate heart rhythm in patients with arrhythmias.', icon: 'Heart', startingPrice: 4000, destinations: JSON.stringify(['India', 'Turkey']), duration: '3-5 days' },
  { name: 'Robotic Heart Surgery', category: 'Cardiology', description: 'Minimally invasive cardiac surgery performed using robotic arms for precision and faster recovery.', icon: 'Heart', startingPrice: 9000, destinations: JSON.stringify(['India', 'Turkey']), duration: '7-10 days' },
  { name: 'TAVR Procedure', category: 'Cardiology', description: 'Transcatheter Aortic Valve Replacement - minimally invasive valve replacement without open-heart surgery.', icon: 'Heart', startingPrice: 18000, destinations: JSON.stringify(['India', 'Turkey']), duration: '5-7 days' },
  { name: 'TOF Surgery', category: 'Cardiology', description: 'Tetralogy of Fallot repair surgery for congenital heart defect involving four heart abnormalities.', icon: 'Heart', startingPrice: 6500, destinations: JSON.stringify(['India', 'Turkey']), duration: '10-14 days' },
  { name: 'VSD Closure', category: 'Cardiology', description: 'Ventricular Septal Defect closure to repair a hole in the heart wall between the lower chambers.', icon: 'Heart', startingPrice: 5500, destinations: JSON.stringify(['India', 'Turkey']), duration: '7-10 days' },
  // Transplants
  { name: 'Bone Marrow Transplant', category: 'Transplants', description: 'Procedure to replace damaged or destroyed bone marrow with healthy stem cells.', icon: 'Dna', startingPrice: 25000, destinations: JSON.stringify(['India', 'Turkey']), duration: '30-45 days' },
  { name: 'Kidney Transplant', category: 'Transplants', description: 'Surgical procedure to place a healthy kidney from a donor into a patient with end-stage renal disease.', icon: 'Dna', startingPrice: 14000, destinations: JSON.stringify(['India', 'Turkey']), duration: '20-30 days' },
  { name: 'Liver Transplant', category: 'Transplants', description: 'Surgical replacement of a diseased liver with a healthy liver from a donor.', icon: 'Dna', startingPrice: 35000, destinations: JSON.stringify(['India', 'Turkey']), duration: '30-45 days' },
  { name: 'Cornea Transplant', category: 'Transplants', description: 'Surgical procedure to replace damaged corneal tissue with healthy donor tissue.', icon: 'Dna', startingPrice: 2500, destinations: JSON.stringify(['India', 'Turkey']), duration: '5-7 days' },
  { name: 'Hair Transplant', category: 'Transplants', description: 'Follicular Unit Extraction (FUE) or FUT hair transplant procedure for hair restoration.', icon: 'Dna', startingPrice: 1800, destinations: JSON.stringify(['India', 'Turkey']), duration: '2-3 days' },
  { name: 'Lung Transplant', category: 'Transplants', description: 'Surgical replacement of one or both diseased lungs with healthy donor lungs.', icon: 'Dna', startingPrice: 80000, destinations: JSON.stringify(['India', 'Turkey']), duration: '45-60 days' },
  { name: 'Pancreas Transplant', category: 'Transplants', description: 'Surgical implantation of a healthy pancreas to treat type 1 diabetes and complications.', icon: 'Dna', startingPrice: 60000, destinations: JSON.stringify(['India', 'Turkey']), duration: '30-45 days' },
  { name: 'Heart Transplant', category: 'Transplants', description: 'Surgical replacement of a diseased heart with a healthy donor heart.', icon: 'Dna', startingPrice: 70000, destinations: JSON.stringify(['India', 'Turkey']), duration: '45-60 days' },
  { name: 'Beard Transplant', category: 'Transplants', description: 'Hair follicle transplant to restore or enhance facial hair and beard growth.', icon: 'Dna', startingPrice: 2200, destinations: JSON.stringify(['India', 'Turkey']), duration: '2-3 days' },
  // Neurology
  { name: 'Brain Tumor Surgery', category: 'Neurology', description: 'Surgical removal of brain tumors using microsurgical and image-guided techniques.', icon: 'Brain', startingPrice: 6500, destinations: JSON.stringify(['India', 'Turkey']), duration: '10-14 days' },
  { name: 'Cerebral Aneurysm Treatment', category: 'Neurology', description: 'Surgical or endovascular treatment of brain aneurysms to prevent rupture and hemorrhage.', icon: 'Brain', startingPrice: 8500, destinations: JSON.stringify(['India', 'Turkey']), duration: '7-10 days' },
  { name: 'Craniotomy Surgery', category: 'Neurology', description: 'Surgical removal of part of the skull to access the brain for tumor or injury treatment.', icon: 'Brain', startingPrice: 5500, destinations: JSON.stringify(['India', 'Turkey']), duration: '7-10 days' },
  { name: 'Cyberknife Treatment', category: 'Neurology', description: 'Non-invasive robotic radiosurgery for tumors and lesions with sub-millimeter accuracy.', icon: 'Brain', startingPrice: 12000, destinations: JSON.stringify(['India', 'Turkey']), duration: '3-5 days' },
  { name: 'Deep Brain Stimulation', category: 'Neurology', description: 'Implantation of electrodes in the brain to treat Parkinson\'s disease and movement disorders.', icon: 'Brain', startingPrice: 22000, destinations: JSON.stringify(['India', 'Turkey']), duration: '10-14 days' },
  { name: 'Epilepsy Treatment', category: 'Neurology', description: 'Comprehensive epilepsy treatment including surgical options for drug-resistant cases.', icon: 'Brain', startingPrice: 8000, destinations: JSON.stringify(['India', 'Turkey']), duration: '7-10 days' },
  { name: 'Gamma Knife Surgery', category: 'Neurology', description: 'Stereotactic radiosurgery using precisely focused gamma rays to treat brain disorders.', icon: 'Brain', startingPrice: 11000, destinations: JSON.stringify(['India', 'Turkey']), duration: '3-5 days' },
  { name: 'Spinal Fusion Surgery', category: 'Neurology', description: 'Surgical joining of two or more vertebrae to stabilize the spine and relieve pain.', icon: 'Brain', startingPrice: 7500, destinations: JSON.stringify(['India', 'Turkey']), duration: '10-14 days' },
  // Oncology
  { name: 'Bladder Cancer Treatment', category: 'Oncology', description: 'Comprehensive treatment including surgery, chemotherapy and immunotherapy for bladder cancer.', icon: 'Activity', startingPrice: 8000, destinations: JSON.stringify(['India', 'Turkey']), duration: '15-21 days' },
  { name: 'Blood Cancer Treatment', category: 'Oncology', description: 'Advanced treatment for leukemia, lymphoma and myeloma including stem cell transplant.', icon: 'Activity', startingPrice: 18000, destinations: JSON.stringify(['India', 'Turkey']), duration: '30-45 days' },
  { name: 'Bone Cancer Treatment', category: 'Oncology', description: 'Multi-modal treatment combining surgery, chemotherapy and radiation for bone tumors.', icon: 'Activity', startingPrice: 12000, destinations: JSON.stringify(['India', 'Turkey']), duration: '21-30 days' },
  { name: 'Breast Cancer Treatment', category: 'Oncology', description: 'Comprehensive breast cancer care including surgery, reconstruction, chemo and radiation therapy.', icon: 'Activity', startingPrice: 6500, destinations: JSON.stringify(['India', 'Turkey']), duration: '15-21 days' },
  { name: 'Cervical Cancer Treatment', category: 'Oncology', description: 'Treatment options including surgery, radiation and chemotherapy for cervical cancer.', icon: 'Activity', startingPrice: 7000, destinations: JSON.stringify(['India', 'Turkey']), duration: '21-30 days' },
  { name: 'Colon Cancer Treatment', category: 'Oncology', description: 'Surgical and medical treatment for colorectal cancer including robotic surgery options.', icon: 'Activity', startingPrice: 8000, destinations: JSON.stringify(['India', 'Turkey']), duration: '15-21 days' },
  { name: 'Liver Cancer Treatment', category: 'Oncology', description: 'Advanced treatment including resection, transplant, ablation and TACE for liver cancer.', icon: 'Activity', startingPrice: 14000, destinations: JSON.stringify(['India', 'Turkey']), duration: '21-30 days' },
  { name: 'Lung Cancer Treatment', category: 'Oncology', description: 'Multi-disciplinary treatment including surgery, targeted therapy and immunotherapy.', icon: 'Activity', startingPrice: 9000, destinations: JSON.stringify(['India', 'Turkey']), duration: '21-30 days' },
  { name: 'Prostate Cancer Treatment', category: 'Oncology', description: 'Treatment options including robotic prostatectomy, radiation and hormone therapy.', icon: 'Activity', startingPrice: 7500, destinations: JSON.stringify(['India', 'Turkey']), duration: '14-21 days' },
  { name: 'Proton Beam Therapy', category: 'Oncology', description: 'Advanced radiation therapy using protons for precise tumor targeting with minimal side effects.', icon: 'Activity', startingPrice: 35000, destinations: JSON.stringify(['India']), duration: '30-45 days' },
  // Orthopedics
  { name: 'ACL Reconstruction Surgery', category: 'Orthopedics', description: 'Surgical reconstruction of the anterior cruciate ligament using graft tissue.', icon: 'Bone', startingPrice: 3500, destinations: JSON.stringify(['India', 'Turkey']), duration: '5-7 days' },
  { name: 'Ankle Replacement', category: 'Orthopedics', description: 'Total ankle arthroplasty to relieve severe ankle arthritis and restore mobility.', icon: 'Bone', startingPrice: 5500, destinations: JSON.stringify(['India', 'Turkey']), duration: '7-10 days' },
  { name: 'Cervical Herniated Disc Surgery', category: 'Orthopedics', description: 'Surgical treatment of herniated cervical discs to relieve neck and arm pain.', icon: 'Bone', startingPrice: 5000, destinations: JSON.stringify(['India', 'Turkey']), duration: '5-7 days' },
  { name: 'Lumbar Disc Replacement', category: 'Orthopedics', description: 'Artificial disc replacement in the lower back to treat degenerative disc disease.', icon: 'Bone', startingPrice: 7500, destinations: JSON.stringify(['India', 'Turkey']), duration: '7-10 days' },
  { name: 'Hip Replacement', category: 'Orthopedics', description: 'Total hip arthroplasty to replace the damaged hip joint with artificial components.', icon: 'Bone', startingPrice: 5500, destinations: JSON.stringify(['India', 'Turkey']), duration: '7-10 days' },
  { name: 'Knee Replacement', category: 'Orthopedics', description: 'Total knee arthroplasty to replace damaged knee surfaces with metal and plastic components.', icon: 'Bone', startingPrice: 4500, destinations: JSON.stringify(['India', 'Turkey']), duration: '7-10 days' },
  { name: 'Spinal Fusion Surgery', category: 'Orthopedics', description: 'Surgical fusion of vertebrae to treat spinal instability, disc disease and deformity.', icon: 'Bone', startingPrice: 7500, destinations: JSON.stringify(['India', 'Turkey']), duration: '10-14 days' },
  { name: 'Limb Lengthening Surgery', category: 'Orthopedics', description: 'Surgical procedure to increase bone length using external or internal fixation devices.', icon: 'Bone', startingPrice: 15000, destinations: JSON.stringify(['Turkey']), duration: '30-60 days' },
]

const articles = [
  {
    title: 'Tetralogy of Fallot Surgery Survival Rate in India',
    excerpt: 'Tetralogy of Fallot Surgery Success Rate in India. Fallot\'s tetralogy is a difficult and uncommon condition that can only be addressed by surgery. Cost of TOF surgery starts from ₹5,50,000 in India.',
    content: 'Tetralogy of Fallot (TOF) is a congenital heart defect that affects approximately 5 in every 10,000 babies. The condition comprises four heart defects that disrupt normal blood flow...',
    image: "https://placehold.co/800x600/0ea5e9/ffffff?text=TOF+Surgery",
    category: 'Cardiology',
    author: 'Dr. Muthu Jothi',
    publishedAt: new Date('2026-07-17'),
    readTime: 7
  },
  {
    title: 'Congenital Heart Diseases in Children – An Overview by Dr. Muthu Jothi',
    excerpt: 'Dr. Muthu Jothi, a Senior Consultant Paediatric Cardiac Surgeon with over 32 years of experience at Apollo Hospitals, New Delhi explains congenital heart diseases in children.',
    content: 'Congenital heart diseases are the most common type of birth defect, affecting nearly 1% of births worldwide. These conditions range from simple defects with no symptoms to complex conditions...',
    image: "https://placehold.co/800x600/0ea5e9/ffffff?text=Congenital+Heart+Disease",
    category: 'Pediatric Cardiology',
    author: 'Dr. Muthu Jothi',
    publishedAt: new Date('2026-07-17'),
    readTime: 9
  },
  {
    title: 'Pediatric Cardiac Surgery Cost In India',
    excerpt: 'Congenital Heart Disease Treatment Cost in India. Child Heart Surgery Cost in India. Congenital heart defect treatment in India involves the use of medical and surgical intervention.',
    content: 'India has become a global hub for pediatric cardiac surgery, offering world-class treatment at a fraction of the cost compared to Western countries. The cost of pediatric cardiac surgery...',
    image: "https://placehold.co/800x600/0ea5e9/ffffff?text=Pediatric+Cardiac+Surgery",
    category: 'Pediatric Cardiology',
    author: 'Lyfboat Editorial',
    publishedAt: new Date('2026-07-17'),
    readTime: 6
  },
  {
    title: 'Tetralogy of Fallot Surgery in India',
    excerpt: 'TOF surgery cost in India starts at approximately ₹4,00,000 and can go up to ₹6,00,000, depending on the hospital and doctor\'s experience. This guide covers everything you need to know.',
    content: 'Tetralogy of Fallot (TOF) is a rare congenital heart condition that requires surgical correction. India offers world-class cardiac surgery at significantly lower costs than Western countries...',
    image: "https://placehold.co/800x600/0ea5e9/ffffff?text=TOF+Surgery+Guide",
    category: 'Cardiology',
    author: 'Lyfboat Editorial',
    publishedAt: new Date('2026-07-17'),
    readTime: 8
  },
  {
    title: 'Best Hospitals for Knee Replacement in India',
    excerpt: 'Discover the top accredited hospitals for knee replacement surgery in India, with costs starting at ₹3,75,000 and success rates comparable to the best in the world.',
    content: 'Knee replacement surgery in India has become increasingly popular among international patients due to the combination of affordable pricing and world-class medical care...',
    image: "https://placehold.co/800x600/0ea5e9/ffffff?text=Knee+Replacement",
    category: 'Orthopedics',
    author: 'Lyfboat Editorial',
    publishedAt: new Date('2026-07-10'),
    readTime: 7
  },
  {
    title: 'Liver Transplant Cost & Success Rate in India',
    excerpt: 'Comprehensive guide to liver transplant in India - costs starting at ₹29,00,000, success rates exceeding 90%, and the best hospitals and surgeons for the procedure.',
    content: 'Liver transplant is a life-saving procedure for patients with end-stage liver disease. India has emerged as one of the top destinations globally for liver transplantation...',
    image: "https://placehold.co/800x600/0ea5e9/ffffff?text=Liver+Transplant",
    category: 'Transplants',
    author: 'Dr. Subodh Shukla',
    publishedAt: new Date('2026-07-05'),
    readTime: 10
  }
]

const testimonials = [
  {
    patientName: 'Aisha Mohammed',
    country: 'Bangladesh',
    flag: '🇧🇩',
    treatment: 'CABG Surgery',
    hospital: 'Medanta The Medicity',
    image: "https://placehold.co/400x400/10b981/ffffff?text=Patient",
    rating: 5,
    content: 'Lyfboat made my father\'s heart surgery journey so smooth. From finding the right hospital to post-op care, everything was handled professionally. Dr. Trehan and his team at Medanta were exceptional. Highly recommend!'
  },
  {
    patientName: 'Daniel Bekele',
    country: 'Ethiopia',
    flag: '🇪🇹',
    treatment: 'Kidney Transplant',
    hospital: 'Indraprastha Apollo Hospital',
    image: "https://placehold.co/400x400/10b981/ffffff?text=Patient",
    rating: 5,
    content: 'I was worried about my kidney transplant abroad, but Lyfboat\'s team guided me at every step. The cost was 60% less than in my home country, and the medical care was world-class. Forever grateful.'
  },
  {
    patientName: 'Grace Wanjiku',
    country: 'Kenya',
    flag: '🇰🇪',
    treatment: 'Knee Replacement',
    hospital: 'Max Super Specialty Hospital',
    image: "https://placehold.co/400x400/10b981/ffffff?text=Patient",
    rating: 5,
    content: 'After my knee replacement at Max Hospital, I can walk pain-free for the first time in 10 years. The Lyfboat team arranged everything - airport pickup, accommodation, translator. Excellent service!'
  },
  {
    patientName: 'Emeka Obi',
    country: 'Nigeria',
    flag: '🇳🇬',
    treatment: 'Bone Marrow Transplant',
    hospital: 'BLK Super Speciality Hospital',
    image: "https://placehold.co/400x400/10b981/ffffff?text=Patient",
    rating: 5,
    content: 'My son\'s bone marrow transplant at BLK was successful beyond our expectations. The doctors were world-class and the entire team was so caring. Lyfboat\'s assistance was invaluable throughout.'
  },
  {
    patientName: 'Ahmed Hassan',
    country: 'Sudan',
    flag: '🇸🇩',
    treatment: 'Liver Transplant',
    hospital: 'Artemis Hospital',
    image: "https://placehold.co/400x400/10b981/ffffff?text=Patient",
    rating: 5,
    content: 'The liver transplant journey was long but Lyfboat made it bearable. They helped me compare hospitals, get expert opinions and plan the entire trip. The surgical team at Artemis was exceptional.'
  },
  {
    patientName: 'Fatuma Said',
    country: 'Tanzania',
    flag: '🇹🇿',
    treatment: 'Brain Tumor Surgery',
    hospital: 'Fortis Memorial Research Institute',
    image: "https://placehold.co/400x400/10b981/ffffff?text=Patient",
    rating: 5,
    content: 'When my husband was diagnosed with a brain tumor, we were lost. Lyfboat connected us with Dr. Vaishya at Fortis and the surgery was a success. The care and attention we received was outstanding.'
  },
  {
    patientName: 'James Wilson',
    country: 'United Kingdom',
    flag: '🇬🇧',
    treatment: 'Hip Replacement',
    hospital: 'Bumrungrad International Hospital',
    image: "https://placehold.co/400x400/10b981/ffffff?text=Patient",
    rating: 5,
    content: 'I saved over £15,000 by choosing Bumrungrad for my hip replacement. The hospital standards were equal to or better than any UK hospital. Lyfboat\'s coordination was flawless.'
  },
  {
    patientName: 'Sarah Nakato',
    country: 'Uganda',
    flag: '🇺🇬',
    treatment: 'Breast Cancer Treatment',
    hospital: 'Apollo Proton Cancer Centre',
    image: "https://placehold.co/400x400/10b981/ffffff?text=Patient",
    rating: 5,
    content: 'The Apollo Proton centre gave me hope when I had none. The technology and expertise are unmatched in the region. Lyfboat helped me every step of the way - I am now cancer-free!'
  },
  {
    patientName: 'Davron Yusupov',
    country: 'Uzbekistan',
    flag: '🇺🇿',
    treatment: 'Hair Transplant',
    hospital: 'Medical Park Hospital',
    image: "https://placehold.co/400x400/10b981/ffffff?text=Patient",
    rating: 5,
    content: 'My hair transplant in Istanbul exceeded my expectations. The clinic was modern, the surgeon experienced, and the results are amazing. Lyfboat\'s team made everything effortless.'
  },
  {
    patientName: 'Mwansa Banda',
    country: 'Zambia',
    flag: '🇿🇲',
    treatment: 'Spinal Fusion Surgery',
    hospital: 'Medicana Camlica Hospital',
    image: "https://placehold.co/400x400/10b981/ffffff?text=Patient",
    rating: 5,
    content: 'After years of back pain, the spinal fusion surgery in Turkey changed my life. The doctors were thorough, the facilities modern, and Lyfboat coordinated everything perfectly. Thank you!'
  }
]

const destinations = [
  {
    name: 'India',
    country: 'India',
    image: "https://placehold.co/800x600/8b5cf6/ffffff?text=Medical+Tourism+India",
    description: 'Top destination for affordable, world-class medical care with NABH & JCI accredited hospitals. Most popular for cardiac surgery, transplants and orthopedics.',
    hospitals: 120,
    treatments: 350
  },
  {
    name: 'Thailand',
    country: 'Thailand',
    image: "https://placehold.co/800x600/8b5cf6/ffffff?text=Medical+Tourism+Thailand",
    description: 'Renowned for exceptional healthcare infrastructure and hospitality. JCI accredited hospitals attract over 2 million medical tourists annually.',
    hospitals: 65,
    treatments: 280
  },
  {
    name: 'Turkey',
    country: 'Turkey',
    image: "https://placehold.co/800x600/8b5cf6/ffffff?text=Medical+Tourism+Turkey",
    description: 'Bridge between Europe and Asia offering advanced medical treatments including hair transplants, cosmetic surgery and oncology at competitive prices.',
    hospitals: 50,
    treatments: 220
  },
  {
    name: 'United Arab Emirates',
    country: 'UAE',
    image: "https://placehold.co/800x600/8b5cf6/ffffff?text=Medical+Tourism+UAE",
    description: 'Premium healthcare destination with state-of-the-art hospitals in Dubai and Abu Dhabi. Popular for advanced cardiac, fertility and orthopedic treatments.',
    hospitals: 40,
    treatments: 180
  }
]

async function main() {
  console.log('Seeding database...')

  // Clear existing data
  await db.quoteRequest.deleteMany()
  await db.testimonial.deleteMany()
  await db.article.deleteMany()
  await db.procedure.deleteMany()
  await db.doctor.deleteMany()
  await db.hospital.deleteMany()
  await db.destination.deleteMany()

  // Seed hospitals
  for (const h of hospitals) {
    await db.hospital.create({
      data: {
        ...h,
        image: h.image,
      }
    })
  }
  console.log(`Seeded ${hospitals.length} hospitals`)

  // Seed doctors
  for (const d of doctors) {
    await db.doctor.create({ data: d })
  }
  console.log(`Seeded ${doctors.length} doctors`)

  // Seed procedures
  for (const p of procedures) {
    await db.procedure.create({
      data: {
        ...p,
        priceCurrency: 'INR',
        inrPrice: Math.round(p.startingPrice * 83), // Approximate INR conversion
        image: `https://placehold.co/600x400/1a9fde/ffffff?text=${encodeURIComponent(p.name)}`
      }
    })
  }
  console.log(`Seeded ${procedures.length} procedures`)

  // Seed articles
  for (const a of articles) {
    await db.article.create({ data: a })
  }
  console.log(`Seeded ${articles.length} articles`)

  // Seed testimonials
  for (const t of testimonials) {
    await db.testimonial.create({ data: t })
  }
  console.log(`Seeded ${testimonials.length} testimonials`)

  // Seed destinations
  for (const d of destinations) {
    await db.destination.create({ data: d })
  }
  console.log(`Seeded ${destinations.length} destinations`)

  console.log('Database seeding complete!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })
