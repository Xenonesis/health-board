const http = require('http');

const BASE_URL = 'http://localhost:3000';

function get(path, headers = {}) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
    const req = http.request(url, { method: 'GET', headers }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        let json = null;
        try { json = JSON.parse(data); } catch {}
        resolve({ status: res.statusCode, headers: res.headers, text: data, json });
      });
    });
    req.on('error', reject);
    req.end();
  });
}

function post(path, body = {}, headers = {}) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
    const payload = JSON.stringify(body);
    const req = http.request(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload),
        ...headers
      }
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        let json = null;
        try { json = JSON.parse(data); } catch {}
        resolve({ status: res.statusCode, headers: res.headers, text: data, json });
      });
    });
    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}

async function runE2E() {
  console.log('====================================================');
  console.log('MEDISERVE INDIA — FULL E2E SUITE');
  console.log('====================================================\n');

  let passed = 0;
  let failed = 0;

  async function check(name, testFn) {
    try {
      await testFn();
      console.log(`  [PASS] ${name}`);
      passed++;
    } catch (err) {
      console.error(`  [FAIL] ${name} ->`, err.message);
      failed++;
    }
  }

  // --- 1. PUBLIC PAGES SMOKE ---
  console.log('SECTION 1: Public Web Routes Smoke');
  const pages = [
    '/',
    '/hospitals',
    '/doctors',
    '/treatments',
    '/cost-calculator',
    '/about',
    '/contact',
    '/blog',
    '/pulse-fit',
    '/portal/login',
    '/medical-inquiry',
    '/admin/login'
  ];

  for (const page of pages) {
    await check(`Page: ${page}`, async () => {
      const res = await get(page);
      if (res.status !== 200) throw new Error(`Status ${res.status}`);
      if (!res.text.includes('Mediserve') && !res.text.includes('html')) throw new Error('Empty or unexpected response');
    });
  }

  // --- 2. PUBLIC APIS ---
  console.log('\nSECTION 2: Public Data APIs');
  await check('GET /api/hospitals (37 hospitals)', async () => {
    const res = await get('/api/hospitals');
    if (res.status !== 200) throw new Error(`Status ${res.status}`);
    const count = res.json?.hospitals?.length || 0;
    if (count < 30) throw new Error(`Expected at least 30 hospitals, got ${count}`);
  });

  await check('GET /api/doctors (60 doctors)', async () => {
    const res = await get('/api/doctors');
    if (res.status !== 200) throw new Error(`Status ${res.status}`);
    const count = res.json?.doctors?.length || 0;
    if (count < 50) throw new Error(`Expected at least 50 doctors, got ${count}`);
  });

  await check('GET /api/procedures (52 procedures)', async () => {
    const res = await get('/api/procedures');
    if (res.status !== 200) throw new Error(`Status ${res.status}`);
    const count = res.json?.procedures?.length || 0;
    if (count < 50) throw new Error(`Expected at least 50 procedures, got ${count}`);
  });

  await check('GET /api/destinations', async () => {
    const res = await get('/api/destinations');
    if (res.status !== 200) throw new Error(`Status ${res.status}`);
    if (!res.json?.destinations?.length) throw new Error('No destinations returned');
  });

  await check('GET /api/testimonials', async () => {
    const res = await get('/api/testimonials');
    if (res.status !== 200) throw new Error(`Status ${res.status}`);
    if (!res.json?.testimonials?.length) throw new Error('No testimonials returned');
  });

  await check('GET /api/reviews', async () => {
    const res = await get('/api/reviews');
    if (res.status !== 200) throw new Error(`Status ${res.status}`);
    if (!res.json?.reviews?.length) throw new Error('No reviews returned');
  });

  // --- 3. SEARCH & CALCULATOR ---
  console.log('\nSECTION 3: Search & Calculator Features');
  await check('GET /api/search?q=cardio', async () => {
    const res = await get('/api/search?q=cardio');
    if (res.status !== 200) throw new Error(`Status ${res.status}`);
    const doctors = res.json?.doctors?.length || 0;
    if (doctors === 0) throw new Error('Expected cardio doctor matches');
  });

  await check('GET /api/cost-calculator', async () => {
    const procs = (await get('/api/procedures')).json.procedures;
    const firstId = procs[0].id;
    const res = await get(`/api/cost-calculator?procedureId=${firstId}&destination=India&roomType=Private%20Room&companions=none&days=7`);
    if (res.status !== 200) throw new Error(`Status ${res.status}`);
    if (!res.json?.total && !res.json?.calculation?.total) throw new Error('No total calculated');
  });

  // --- 4. PATIENT AUTH & PORTAL ---
  console.log('\nSECTION 4: Patient Auth & Portal');
  await check('POST /api/patient/auth/login (Demo Patient 1-Click)', async () => {
    const res = await post('/api/patient/auth/login', { identifier: 'patient@mediserveindia.com' });
    if (res.status !== 200) throw new Error(`Status ${res.status} -> ${res.json?.error}`);
    if (!res.json?.success) throw new Error('Login failed');
    if (res.json?.patient?.referenceNumber !== 'MSI-2026-100001') throw new Error('Wrong patient returned');
  });

  // --- 5. QUOTE REQUEST WORKFLOW ---
  console.log('\nSECTION 5: Quote Request Submission');
  await check('POST /api/quote', async () => {
    const res = await post('/api/quote', {
      name: 'E2E Test User',
      email: 'e2e@mediserveindia.com',
      phone: '+91 99999 88888',
      country: 'India',
      procedure: 'Cardiac Bypass',
      message: 'Automated E2E test quote request'
    });
    if (res.status !== 200) throw new Error(`Status ${res.status}`);
    if (!res.json?.success) throw new Error('Quote submission unsuccessful');
  });

  // --- 6. ADMIN AUTH & PROTECTED ROUTES ---
  console.log('\nSECTION 6: Admin Authentication & Management');
  let adminCookie = '';

  await check('POST /api/admin/auth/login', async () => {
    const res = await post('/api/admin/auth/login', {
      identifier: 'admin',
      password: 'MediserveAdmin@2026'
    });
    if (res.status !== 200) throw new Error(`Status ${res.status} -> ${res.json?.error}`);
    const setCookie = res.headers['set-cookie'];
    if (!setCookie) throw new Error('No set-cookie header');
    adminCookie = Array.isArray(setCookie) ? setCookie[0].split(';')[0] : setCookie.split(';')[0];
  });

  await check('GET /api/admin/auth/me (authenticated)', async () => {
    const res = await get('/api/admin/auth/me', { 'Cookie': adminCookie });
    if (res.status !== 200) throw new Error(`Status ${res.status}`);
    const uname = res.json?.user?.username || res.json?.admin?.username;
    if (uname !== 'admin') throw new Error(`Admin username mismatch: ${uname}`);
  });

  await check('GET /api/admin/hospitals (authenticated)', async () => {
    const res = await get('/api/admin/hospitals', { 'Cookie': adminCookie });
    if (res.status !== 200) throw new Error(`Status ${res.status}`);
    if (!res.json?.hospitals?.length) throw new Error('No hospitals returned to admin');
  });

  await check('GET /api/admin/doctors (authenticated)', async () => {
    const res = await get('/api/admin/doctors', { 'Cookie': adminCookie });
    if (res.status !== 200) throw new Error(`Status ${res.status}`);
    if (!res.json?.doctors?.length) throw new Error('No doctors returned to admin');
  });

  await check('GET /api/admin/treatments (authenticated)', async () => {
    const res = await get('/api/admin/treatments', { 'Cookie': adminCookie });
    if (res.status !== 200) throw new Error(`Status ${res.status}`);
    if (!res.json?.treatments?.length) throw new Error('No treatments returned to admin');
  });

  await check('GET /api/admin/settings (authenticated)', async () => {
    const res = await get('/api/admin/settings', { 'Cookie': adminCookie });
    if (res.status !== 200) throw new Error(`Status ${res.status}`);
    if (!res.json?.settings?.generalSettings) throw new Error('Missing general settings');
  });

  await check('GET /api/admin/stats (authenticated)', async () => {
    const res = await get('/api/admin/stats', { 'Cookie': adminCookie });
    if (res.status !== 200) throw new Error(`Status ${res.status}`);
  });

  // --- 7. ADMIN PROTECTED PAGES ---
  console.log('\nSECTION 7: Admin Panel Pages (SSR)');
  const adminPages = [
    '/admin',
    '/admin/hospitals',
    '/admin/doctors',
    '/admin/treatments',
    '/admin/leads',
    '/admin/settings'
  ];

  for (const page of adminPages) {
    await check(`Admin Page: ${page}`, async () => {
      const res = await get(page, { 'Cookie': adminCookie });
      if (res.status !== 200) throw new Error(`Status ${res.status}`);
      if (!res.text.includes('html')) throw new Error('Invalid HTML response');
    });
  }

  // --- 8. DOCTOR PROFILE SSR ---
  console.log('\nSECTION 8: Doctor Profile Dynamic Page');
  await check('GET /doctors/[id] Dynamic SSR', async () => {
    const docs = (await get('/api/doctors')).json.doctors;
    const testDoc = docs[0];
    const res = await get(`/doctors/${testDoc.id}`);
    if (res.status !== 200) throw new Error(`Status ${res.status}`);
    if (!res.text.includes(testDoc.name.split(' ')[1] || testDoc.name)) {
      throw new Error(`Doctor name ${testDoc.name} not found in SSR body`);
    }
  });

  console.log('\n====================================================');
  console.log(`E2E SUMMARY: ${passed} PASSED | ${failed} FAILED`);
  console.log('====================================================\n');

  if (failed > 0) process.exit(1);
}

runE2E().catch(err => {
  console.error('E2E Runner failed fatal:', err);
  process.exit(1);
});
