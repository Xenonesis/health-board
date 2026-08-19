import { NextResponse } from 'next/server'
import { PATIENT_COOKIE_NAME } from '@/lib/patient-auth'

export async function POST() {
  const response = NextResponse.json({ success: true, message: 'Logged out successfully.' })
  response.cookies.delete(PATIENT_COOKIE_NAME)
  return response
}
