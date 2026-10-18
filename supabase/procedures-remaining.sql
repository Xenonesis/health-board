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
