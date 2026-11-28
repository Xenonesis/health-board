import { cookies } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'
import { timingSafeEqual } from 'crypto'

export const ADMIN_COOKIE_NAME = 'mediserve_admin_session'
const isProd = process.env.NODE_ENV === 'production'
const DEFAULT_SECRET = isProd
  ? ''
  : 'mediserve-india-admin-jwt-secret-key-2026-secure-session'

export interface AdminUser {
  id: string
  username: string
  email: string
  name: string
  role: string
}

export interface AdminSessionPayload extends AdminUser {
  iat: number
  exp: number
}

// Configured credentials (must be set via environment variables in production)
export const DEFAULT_ADMIN_CREDENTIALS = {
  username: process.env.ADMIN_USERNAME || 'admin',
  email: process.env.ADMIN_EMAIL || 'admin@mediserveindia.com',
  password: process.env.ADMIN_PASSWORD || (isProd ? '' : 'MediserveAdmin@2026'),
  name: 'Hospital Case Director',
  role: 'Super Administrator',
}

/**
 * Generates an HMAC-SHA256 signature using Web Crypto API (supported in Edge and Node runtimes)
 */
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

/**
 * Base64URL encode/decode helpers
 */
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

/**
 * Creates a signed session token
 */
export async function createAdminSessionToken(user: AdminUser, expiresInSeconds = 7 * 24 * 60 * 60): Promise<string> {
  const secret = process.env.ADMIN_SESSION_SECRET || DEFAULT_SECRET
  const now = Math.floor(Date.now() / 1000)

  const payload: AdminSessionPayload = {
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

/**
 * Verifies a signed session token
 */
export async function verifyAdminSessionToken(token: string | undefined | null): Promise<AdminSessionPayload | null> {
  if (!token || typeof token !== 'string') return null

  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null

    const [encodedHeader, encodedPayload, signature] = parts
    const secret = process.env.ADMIN_SESSION_SECRET || DEFAULT_SECRET
    const dataToSign = `${encodedHeader}.${encodedPayload}`

    const expectedSignature = await signData(dataToSign, secret)
    const bufSig = Buffer.from(signature, 'utf-8')
    const bufExp = Buffer.from(expectedSignature, 'utf-8')
    if (bufSig.length !== bufExp.length || !timingSafeEqual(bufSig, bufExp)) {
      return null
    }

    const payloadJson = base64UrlDecode(encodedPayload)
    const payload: AdminSessionPayload = JSON.parse(payloadJson)

    const now = Math.floor(Date.now() / 1000)
    if (payload.exp && payload.exp < now) {
      return null
    }

    return payload
  } catch (err) {
    console.error('Session token verification failed:', err)
    return null
  }
}

/**
 * Validates login credentials against configured admin settings
 */
export function validateAdminCredentials(identifier: string, pass: string): AdminUser | null {
  if (!identifier || !pass) return null

  const cleanIdentifier = identifier.trim().toLowerCase()
  const cleanPass = pass.trim()

  const validUsername = DEFAULT_ADMIN_CREDENTIALS.username.toLowerCase()
  const validEmail = DEFAULT_ADMIN_CREDENTIALS.email.toLowerCase()
  const validPass = DEFAULT_ADMIN_CREDENTIALS.password

  const isIdentifierMatch = cleanIdentifier === validUsername || cleanIdentifier === validEmail

  let isPasswordMatch = false
  try {
    const bufProvided = Buffer.from(cleanPass, 'utf-8')
    const bufExpected = Buffer.from(validPass, 'utf-8')
    if (bufProvided.length === bufExpected.length) {
      isPasswordMatch = timingSafeEqual(bufProvided, bufExpected)
    }
  } catch {
    isPasswordMatch = false
  }
  if (isIdentifierMatch && isPasswordMatch) {
    return {
      id: 'admin-001',
      username: DEFAULT_ADMIN_CREDENTIALS.username,
      email: DEFAULT_ADMIN_CREDENTIALS.email,
      name: DEFAULT_ADMIN_CREDENTIALS.name,
      role: DEFAULT_ADMIN_CREDENTIALS.role,
    }
  }

  return null
}

/**
 * Server-side helper to read and verify the active admin session from cookies
 */
export async function getAdminSession(): Promise<AdminSessionPayload | null> {
  try {
    const cookieStore = await cookies()
    const sessionCookie = cookieStore.get(ADMIN_COOKIE_NAME)?.value
    return await verifyAdminSessionToken(sessionCookie)
  } catch {
    return null
  }
}
