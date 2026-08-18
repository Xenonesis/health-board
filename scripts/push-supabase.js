/**
 * Helper script to test and push directly to Supabase
 */
const { execSync } = require('child_process');
require('dotenv').config();

const dbUrl = process.env.DATABASE_URL;

console.log('=== MediserveIndia Supabase Database Push ===');

if (!dbUrl || dbUrl.startsWith('file:')) {
  console.log('\n[!] Supabase DATABASE_URL is not configured yet in .env');
  console.log('Please add your Supabase connection string to .env, for example:');
  console.log('DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres"\n');
  console.log('Alternatively, you can copy the contents of "supabase-schema.sql" and run it directly in your Supabase SQL Editor.');
  process.exit(0);
}

try {
  console.log('\n1. Generating Prisma Client for PostgreSQL...');
  execSync('npx prisma generate', { stdio: 'inherit' });

  console.log('\n2. Pushing schema to Supabase...');
  execSync('npx prisma db push --accept-data-loss', { stdio: 'inherit' });

  console.log('\n3. Seeding Supabase database with hospitals, procedures, doctors, articles & testimonials...');
  execSync('npx tsx prisma/seed.ts', { stdio: 'inherit' });

  console.log('\n[✓] Successfully connected and pushed schema & seed data to Supabase!');
} catch (error) {
  console.error('\n[x] Error pushing to Supabase:', error.message);
}
