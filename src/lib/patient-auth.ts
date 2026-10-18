import { cookies } from 'next/headers'
import { timingSafeEqual } from 'crypto'
export const PATIENT_COOKIE_NAME = 'mediserve_patient_session'
const DEFAULT_SECRET = 'mediserve-india-patient-jwt-secret-key-2026-secure-patient-session'

export interface PatientUser {
  email: string
  referenceNumber?: string
  patientName?: string
}

export interface PatientSessionPayload extends PatientUser {
  iat: number
  exp: number
}

function base64UrlEncode(str: string): string {
  return btoa(unescape(encodeURIComponent(str)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '')
}

function base64UrlDecode(str: string): string {
  let output = str.replace(/-/g, '+').replace(/_/g, '/')
  switch (output.length % 4) {
    case 0:
      break
    case 2:
      output += '=='
      break
    case 3:
      output += '='
      break
    default:
      throw new Error('Illegal base64url string!')
  }
  return decodeURIComponent(escape(atob(output)))
}

async function signData(data: string, secret: string): Promise<string> {
  const encoder = new TextEncoder()
  const keyData = encoder.encode(secret)
  const messageData = encoder.encode(data)

  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    keyData,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  )

  const signatureBuffer = await crypto.subtle.sign('HMAC', cryptoKey, messageData)
  const signatureArray = Array.from(new Uint8Array(signatureBuffer))
  return btoa(String.fromCharCode(...signatureArray))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '')
}

export async function createPatientSessionToken(
  user: PatientUser,
  expiresInSeconds = 30 * 24 * 60 * 60
): Promise<string> {
  const secret = process.env.PATIENT_SESSION_SECRET || DEFAULT_SECRET
  const now = Math.floor(Date.now() / 1000)

  const payload: PatientSessionPayload = {
    ...user,
    iat: now,
    exp: now + expiresInSeconds,
  }

  const encodedHeader = base64UrlEncode(JSON.stringify({ alg: 'HS256', typ: 'JWT' }))
  const encodedPayload = base64UrlEncode(JSON.stringify(payload))
  const dataToSign = `${encodedHeader}.${encodedPayload}`
  const signature = await signData(dataToSign, secret)

  return `${dataToSign}.${signature}`
}

export async function verifyPatientSessionToken(
  token: string | undefined | null
): Promise<PatientSessionPayload | null> {
  if (!token || typeof token !== 'string') return null

  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null

    const [encodedHeader, encodedPayload, signature] = parts
    const secret = process.env.PATIENT_SESSION_SECRET || DEFAULT_SECRET
    const dataToSign = `${encodedHeader}.${encodedPayload}`

    const expectedSignature = await signData(dataToSign, secret)
    const bufSig = Buffer.from(signature, 'utf-8')
    const bufExp = Buffer.from(expectedSignature, 'utf-8')
    if (bufSig.length !== bufExp.length || !timingSafeEqual(bufSig, bufExp)) {
      return null
    }

    const payloadJson = base64UrlDecode(encodedPayload)
    const payload: PatientSessionPayload = JSON.parse(payloadJson)

    const now = Math.floor(Date.now() / 1000)
    if (payload.exp && payload.exp < now) {
      return null
    }

    return payload
  } catch {
    return null
  }
}

export async function getPatientSession(): Promise<PatientSessionPayload | null> {
  try {
    const cookieStore = await cookies()
    const sessionCookie = cookieStore.get(PATIENT_COOKIE_NAME)?.value
    return await verifyPatientSessionToken(sessionCookie)
  } catch {
    return null
  }
}
