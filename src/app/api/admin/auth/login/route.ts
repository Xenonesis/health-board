import { NextRequest, NextResponse } from 'next/server'
import {
  validateAdminCredentials,
  createAdminSessionToken,
  ADMIN_COOKIE_NAME,
} from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { identifier, password, rememberMe } = body

    if (!identifier || !password) {
      return NextResponse.json(
        { error: 'Please enter both Admin ID/Email and Password' },
        { status: 400 }
      )
    }

    const user = validateAdminCredentials(identifier, password)

    if (!user) {
      return NextResponse.json(
        { error: 'Invalid Admin ID or Password. Please check your credentials.' },
        { status: 401 }
      )
    }

    // Session duration: 30 days if rememberMe, otherwise 24 hours
    const duration = rememberMe ? 30 * 24 * 60 * 60 : 24 * 60 * 60
    const token = await createAdminSessionToken(user, duration)

    const response = NextResponse.json({
      success: true,
      message: 'Authentication successful',
      user,
    })

    // Set secure HTTP-only cookie
    response.cookies.set({
      name: ADMIN_COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: duration,
    })

    return response
  } catch (error: any) {
    console.error('Admin login error:', error)
    return NextResponse.json(
      { error: 'An unexpected error occurred during login. Please try again.' },
      { status: 500 }
    )
  }
}
