import { describe, it, expect } from 'vitest'
import {
  validateAdminCredentials,
  createAdminSessionToken,
  verifyAdminSessionToken,
  DEFAULT_ADMIN_CREDENTIALS,
} from './auth'

describe('Admin Authentication System', () => {
  it('validates credentials using username', () => {
    const user = validateAdminCredentials('admin', 'MediserveAdmin@2026')
    expect(user).not.toBeNull()
    expect(user?.username).toBe('admin')
    expect(user?.email).toBe('admin@mediserveindia.com')
  })

  it('validates credentials using email (case insensitive)', () => {
    const user = validateAdminCredentials('ADMIN@MEDISERVEINDIA.COM', 'MediserveAdmin@2026')
    expect(user).not.toBeNull()
    expect(user?.username).toBe('admin')
  })

  it('rejects invalid passwords', () => {
    const user = validateAdminCredentials('admin', 'WrongPassword123')
    expect(user).toBeNull()
  })

  it('rejects non-existent users', () => {
    const user = validateAdminCredentials('unknown_user', 'MediserveAdmin@2026')
    expect(user).toBeNull()
  })

  it('creates and verifies a valid signed JWT session token', async () => {
    const mockUser = {
      id: 'admin-001',
      username: 'admin',
      email: 'admin@mediserveindia.com',
      name: 'Hospital Case Director',
      role: 'Super Administrator',
    }

    const token = await createAdminSessionToken(mockUser, 3600)
    expect(token).toBeDefined()
    expect(token.split('.').length).toBe(3)

    const payload = await verifyAdminSessionToken(token)
    expect(payload).not.toBeNull()
    expect(payload?.username).toBe('admin')
    expect(payload?.email).toBe('admin@mediserveindia.com')
    expect(payload?.role).toBe('Super Administrator')
  })

  it('rejects tampered tokens', async () => {
    const mockUser = {
      id: 'admin-001',
      username: 'admin',
      email: 'admin@mediserveindia.com',
      name: 'Hospital Case Director',
      role: 'Super Administrator',
    }

    const token = await createAdminSessionToken(mockUser, 3600)
    const parts = token.split('.')
    // Tamper with payload
    const tampered = `${parts[0]}.eyJyYW5kb20iOiJ0YW1wZXJlZCJ9.${parts[2]}`

    const payload = await verifyAdminSessionToken(tampered)
    expect(payload).toBeNull()
  })

  it('rejects expired tokens', async () => {
    const mockUser = {
      id: 'admin-001',
      username: 'admin',
      email: 'admin@mediserveindia.com',
      name: 'Hospital Case Director',
      role: 'Super Administrator',
    }

    // Token expiring 10 seconds ago
    const token = await createAdminSessionToken(mockUser, -10)
    const payload = await verifyAdminSessionToken(token)
    expect(payload).toBeNull()
  })
})
