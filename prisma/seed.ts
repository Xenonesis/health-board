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
    image: "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=800&auto=format&fit=crop&q=80",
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
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&auto=format&fit=crop&q=80",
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
    image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800&auto=format&fit=crop&q=80",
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
    image: "https://images.unsplash.com/photo-1512678080530-7760d81faba6?w=800&auto=format&fit=crop&q=80",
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
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&auto=format&fit=crop&q=80",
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
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800&auto=format&fit=crop&q=80",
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
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&auto=format&fit=crop&q=80",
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
    image: "https://images.unsplash.com/photo-1519494080410-f9aa76cb4283?w=800&auto=format&fit=crop&q=80",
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
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&auto=format&fit=crop&q=80",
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
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=80",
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
    image: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=800&auto=format&fit=crop&q=80",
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
    image: "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=800&auto=format&fit=crop&q=80",
    description: 'Spain\'s largest hospital group. Internationally recognized for oncology, neurosurgery, and advanced robotic surgery programs.',
    rating: 4.7,
    reviews: 1320,
    featured: true,
    specialities: JSON.stringify(['Oncology', 'Neurology', 'Cardiology', 'Orthopedics'])
  }
]

const doctors = [
  { name: 'Dr. Naresh Trehan', speciality: 'Cardiology', hospital: 'Medanta The Medicity', location: 'Gurgaon, India', image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop&crop=face', experience: 40, rating: 4.9, reviews: 820, qualifications: 'MBBS, MS, FRCS, FACS', about: 'Renowned cardiovascular and cardiothoracic surgeon with over 40 years of experience. Performed 50,000+ successful cardiac surgeries.' },
  { name: 'Dr. Muthu Jothi', speciality: 'Cardiology', hospital: 'Indraprastha Apollo Hospital', location: 'New Delhi, India', image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop&crop=face', experience: 32, rating: 4.8, reviews: 540, qualifications: 'MS, MCh, FRCS', about: 'Senior Consultant Paediatric Cardiac Surgeon with 32+ years at Apollo Hospitals, specializing in congenital heart defects.' },
  { name: 'Dr. Ashok Rajput', speciality: 'Oncology', hospital: 'BLK Super Speciality Hospital', location: 'New Delhi, India', image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=400&fit=crop&crop=face', experience: 38, rating: 4.8, reviews: 690, qualifications: 'MS, MCh', about: 'Pioneer in surgical oncology in India, performing complex cancer surgeries including robotic and minimally invasive techniques.' },
  { name: 'Dr. Subhash Khanna', speciality: 'Orthopedics', hospital: 'Max Super Specialty Hospital', location: 'New Delhi, India', image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face', experience: 30, rating: 4.7, reviews: 430, qualifications: 'MS, MCh', about: 'Leading joint replacement surgeon, having performed over 10,000 knee and hip replacement surgeries.' },
  { name: 'Dr. Sandeep Vaishya', speciality: 'Neurology', hospital: 'Fortis Memorial Research Institute', location: 'Gurgaon, India', image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face', experience: 25, rating: 4.8, reviews: 510, qualifications: 'MCh, Fellowship Neurosurgery', about: 'Renowned neurosurgeon specializing in Gamma Knife surgery, brain tumors and spinal disorders.' },
  { name: 'Dr. Subodh Shukla', speciality: 'Transplants', hospital: 'Medanta The Medicity', location: 'Gurgaon, India', image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&h=400&fit=crop&crop=face', experience: 28, rating: 4.7, reviews: 380, qualifications: 'MS, MCh', about: 'Expert liver transplant surgeon having performed 1500+ liver transplants with excellent success rates.' },
  { name: 'Dr. Pradeep Saxena', speciality: 'Bariatric Surgery', hospital: 'Apollo Hospital', location: 'New Delhi, India', image: 'https://images.unsplash.com/photo-1594824813590-78965a12bc0b?w=400&h=400&fit=crop&crop=face', experience: 22, rating: 4.6, reviews: 290, qualifications: 'MS, Fellowship Bariatric', about: 'Leading bariatric and metabolic surgeon, pioneer of sleeve gastrectomy in India.' },
  { name: 'Dr. Amitabh Goel', speciality: 'Oncology', hospital: 'Artemis Hospital', location: 'Gurgaon, India', image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop&crop=face', experience: 24, rating: 4.7, reviews: 360, qualifications: 'MS, MCh Oncology', about: 'Surgical oncologist specializing in head & neck cancers and breast cancer treatment.' },
  { name: 'Dr. Khalid Al Saeed', speciality: 'Cardiology', hospital: 'Medicana Camlica Hospital', location: 'Istanbul, Turkey', image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop&crop=face', experience: 26, rating: 4.7, reviews: 410, qualifications: 'MD, Fellowship Cardiology', about: 'Interventional cardiologist performing complex angioplasties and structural heart interventions.' },
  { name: 'Dr. Hatice Demir', speciality: 'Cosmetic Surgery', hospital: 'Medical Park Hospital', location: 'Istanbul, Turkey', image: 'https://images.unsplash.com/photo-1594824813590-78965a12bc0b?w=400&h=400&fit=crop&crop=face', experience: 20, rating: 4.8, reviews: 580, qualifications: 'MD, Plastic Surgery', about: 'Renowned plastic and cosmetic surgeon specializing in rhinoplasty, facelifts and body contouring.' },
  { name: 'Dr. Rajesh Sharma', speciality: 'Cardiology', hospital: 'Apollo Hospital', location: 'Chennai, India', image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=400&fit=crop&crop=face', experience: 35, rating: 4.8, reviews: 670, qualifications: 'MS, MCh', about: 'Pediatric cardiac surgeon with expertise in complex congenital heart defect repairs including TOF and TAPVR.' },
  { name: 'Dr. Vivek Vij', speciality: 'Transplants', hospital: 'Fortis Hospital', location: 'Noida, India', image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face', experience: 24, rating: 4.9, reviews: 590, qualifications: 'MS, MCh, Fellowship Transplant', about: 'Liver transplant surgeon with 2500+ successful transplants. Among the highest volume living donor liver transplant surgeons globally.' }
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
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=80",
    category: 'Cardiology',
    author: 'Dr. Muthu Jothi',
    publishedAt: new Date('2026-07-17'),
    readTime: 7
  },
  {
    title: 'Congenital Heart Diseases in Children – An Overview by Dr. Muthu Jothi',
    excerpt: 'Dr. Muthu Jothi, a Senior Consultant Paediatric Cardiac Surgeon with over 32 years of experience at Apollo Hospitals, New Delhi explains congenital heart diseases in children.',
    content: 'Congenital heart diseases are the most common type of birth defect, affecting nearly 1% of births worldwide. These conditions range from simple defects with no symptoms to complex conditions...',
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=800&auto=format&fit=crop&q=80",
    category: 'Pediatric Cardiology',
    author: 'Dr. Muthu Jothi',
    publishedAt: new Date('2026-07-17'),
    readTime: 9
  },
  {
    title: 'Pediatric Cardiac Surgery Cost In India',
    excerpt: 'Congenital Heart Disease Treatment Cost in India. Child Heart Surgery Cost in India. Congenital heart defect treatment in India involves the use of medical and surgical intervention.',
    content: 'India has become a global hub for pediatric cardiac surgery, offering world-class treatment at a fraction of the cost compared to Western countries. The cost of pediatric cardiac surgery...',
    image: "https://images.unsplash.com/photo-1551076805-e1869033e561?w=800&auto=format&fit=crop&q=80",
    category: 'Pediatric Cardiology',
    author: 'MediserveIndia Editorial',
    publishedAt: new Date('2026-07-17'),
    readTime: 6
  },
  {
    title: 'Tetralogy of Fallot Surgery in India',
    excerpt: 'TOF surgery cost in India starts at approximately ₹4,00,000 and can go up to ₹6,00,000, depending on the hospital and doctor\'s experience. This guide covers everything you need to know.',
    content: 'Tetralogy of Fallot (TOF) is a rare congenital heart condition that requires surgical correction. India offers world-class cardiac surgery at significantly lower costs than Western countries...',
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&auto=format&fit=crop&q=80",
    category: 'Cardiology',
    author: 'MediserveIndia Editorial',
    publishedAt: new Date('2026-07-17'),
    readTime: 8
  },
  {
    title: 'Best Hospitals for Knee Replacement in India',
    excerpt: 'Discover the top accredited hospitals for knee replacement surgery in India, with costs starting at ₹3,75,000 and success rates comparable to the best in the world.',
    content: 'Knee replacement surgery in India has become increasingly popular among international patients due to the combination of affordable pricing and world-class medical care...',
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&auto=format&fit=crop&q=80",
    category: 'Orthopedics',
    author: 'MediserveIndia Editorial',
    publishedAt: new Date('2026-07-10'),
    readTime: 7
  },
  {
    title: 'Liver Transplant Cost & Success Rate in India',
    excerpt: 'Comprehensive guide to liver transplant in India - costs starting at ₹29,00,000, success rates exceeding 90%, and the best hospitals and surgeons for the procedure.',
    content: 'Liver transplant is a life-saving procedure for patients with end-stage liver disease. India has emerged as one of the top destinations globally for liver transplantation...',
    image: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=800&auto=format&fit=crop&q=80",
    category: 'Transplants',
    author: 'Dr. Subodh Shukla',
    publishedAt: new Date('2026-07-05'),
    readTime: 10
  }
]

const destinations = [
  {
    name: 'India',
    country: 'India',
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&auto=format&fit=crop&q=80",
    description: 'Top destination for affordable, world-class medical care with NABH & JCI accredited hospitals. Most popular for cardiac surgery, transplants and orthopedics.',
    hospitals: 120,
    treatments: 350
  },
  {
    name: 'Thailand',
    country: 'Thailand',
    image: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=800&auto=format&fit=crop&q=80",
    description: 'Renowned for exceptional healthcare infrastructure and hospitality. JCI accredited hospitals attract over 2 million medical tourists annually.',
    hospitals: 65,
    treatments: 280
  },
  {
    name: 'Turkey',
    country: 'Turkey',
    image: "https://images.unsplash.com/photo-1527838832700-5059252407fa?w=800&auto=format&fit=crop&q=80",
    description: 'Bridge between Europe and Asia offering advanced medical treatments including hair transplants, cosmetic surgery and oncology at competitive prices.',
    hospitals: 50,
    treatments: 220
  },
  {
    name: 'United Arab Emirates',
    country: 'UAE',
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&auto=format&fit=crop&q=80",
    description: 'Premium healthcare destination with state-of-the-art hospitals in Dubai and Abu Dhabi. Popular for advanced cardiac, fertility and orthopedic treatments.',
    hospitals: 40,
    treatments: 180
  }
]

async function main() {
  console.log('Seeding database with authentic images...')

  // Clear existing data
  await db.quoteRequest.deleteMany()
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
        inrPrice: Math.round(p.startingPrice * 83),
        image: `https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80`
      }
    })
  }
  console.log(`Seeded ${procedures.length} procedures`)

  // Seed articles
  for (const a of articles) {
    await db.article.create({ data: a })
  }
  console.log(`Seeded ${articles.length} articles`)

  // Seed destinations
  for (const d of destinations) {
    await db.destination.create({ data: d })
  }
  console.log(`Seeded ${destinations.length} destinations`)

  // Seed testimonials
  await db.testimonial.deleteMany()
  const testimonials = [
    {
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
      patientName: 'Charlotte Reid',
      country: 'Dhaka, Bangladesh',
      flag: '🇧🇩',
      treatment: 'CABG Cardiac Bypass Surgery',
      hospital: 'Medanta The Medicity, Gurugram',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face',
      content: 'MediserveIndia made my father\'s cardiac surgery journey completely stress-free. From coordinating doctor opinions to hospital admission under Dr. Trehan, everything was smooth and transparent.',
    },
    {
      patientName: 'Liam O\'Connor',
      country: 'Addis Ababa, Ethiopia',
      flag: '🇪🇹',
      treatment: 'Living Donor Kidney Transplant',
      hospital: 'Indraprastha Apollo Hospital, New Delhi',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
      content: 'I was guided at every step for my kidney transplant in India. Total cost was 60% lower than options in Europe with internationally certified clinical quality and zero stress.',
    },
    {
      patientName: 'Sofia Rossi',
      country: 'Nairobi, Kenya',
      flag: '🇰🇪',
      treatment: 'Robotic Knee Replacement',
      hospital: 'Max Super Specialty Hospital, Saket',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=face',
      content: 'After my bilateral robotic knee replacement at Max Hospital, I was walking pain-free within 48 hours. Airport reception, accommodation, and translator support were all arranged seamlessly.',
    },
    {
      patientName: 'Benjamin Hayes',
      country: 'Lagos, Nigeria',
      flag: '🇳🇬',
      treatment: 'Bone Marrow Transplant',
      hospital: 'BLK-Max Super Speciality Hospital, New Delhi',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face',
      content: 'Our medical advisor was available 24/7 on WhatsApp. The pediatric BMT team at BLK was world-class and the transparent cost estimate saved our family from unexpected hospital bills.',
    },
    {
      patientName: 'Victoria Lane',
      country: 'Dubai, UAE',
      flag: '🇦🇪',
      treatment: 'Proton Beam Cancer Therapy',
      hospital: 'Apollo Proton Cancer Centre, Chennai',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face',
      content: 'The dedicated coordinator guided us step-by-step through our oncology consultations. Advanced precision proton therapy cured the tumor with minimal side effects. Forever grateful.',
    },
    {
      patientName: 'Isabella Fontaine',
      country: 'Muscat, Oman',
      flag: '🇴🇲',
      treatment: 'Living Donor Liver Transplant',
      hospital: 'Artemis Hospital, Gurugram',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=face',
      content: 'The liver transplant journey was daunting, but having verified doctor opinions within 24 hours gave us clarity and confidence. The surgical team at Artemis saved my life.',
    },
    {
      patientName: 'Lucas Meyer',
      country: 'Dar es Salaam, Tanzania',
      flag: '🇹🇿',
      treatment: 'Gamma Knife Brain Surgery',
      hospital: 'Fortis Memorial Research Institute, Gurugram',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=400&fit=crop&crop=face',
      content: 'When diagnosed with a complex brain tumor, MediserveIndia connected us with Fortis. The precision surgery was a complete success and post-op care was exceptional.',
    },
    {
      patientName: 'Sarah Mitchell',
      country: 'Sydney, Australia',
      flag: '🇦🇺',
      treatment: 'Minimally Invasive Spine Surgery',
      hospital: 'Manipal Hospital, Bengaluru',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face',
      content: 'I was back on my feet within 48 hours after my endoscopic spine procedure. Truly world-class surgical infrastructure and attentive nursing staff.',
    },
  ]
  for (const t of testimonials) {
    await db.testimonial.create({ data: t })
  }
  console.log(`Seeded ${testimonials.length} testimonials`)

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
