import { NextResponse } from 'next/server'
import { getAdminSession } from '@/lib/auth'
import { writeFile, readFile, mkdir } from 'fs/promises'
import { join } from 'path'
import { existsSync } from 'fs'

const SETTINGS_FILE = join(process.cwd(), 'db', 'system-settings.json')

const DEFAULT_SETTINGS = {
  generalSettings: {
    platformName: 'MediserveIndia Healthcare Facilitation Network',
    hotline: '',
    whatsapp: '+91 921 707 0594',
    supportEmail: 'connect@mediserveindia.com',
    address: 'Office: G-8/B, Sector 39, Noida 201301, UP, India | Gurgaon: B709, Sushant Lok-1, Gurugram 122002',
    timezone: 'Asia/Kolkata (IST +5:30)',
    operatingHours: '24/7/365 Emergency & Inpatient Response',
  },
  currencySettings: {
    defaultCurrency: 'INR',
    usdExchangeRate: 87.5,
    autoFetchRates: true,
    enableMultiCurrencyPill: true,
  },
  notificationSettings: {
    emailAlertsOnNewLead: true,
    whatsappDeskSync: true,
    doctorSlaThresholdHours: 24,
    escalateOverdueCases: true,
    coordinatorDigestDaily: true,
  },
  securitySettings: {
    twoFactorAuth: false,
    sessionTimeoutDays: 7,
    hipaaComplianceMode: true,
    auditLogRetentionDays: 90,
  },
}

export async function GET() {
  try {
    if (existsSync(SETTINGS_FILE)) {
      const data = await readFile(SETTINGS_FILE, 'utf-8')
      return NextResponse.json({ settings: JSON.parse(data) })
    }
    return NextResponse.json({ settings: DEFAULT_SETTINGS })
  } catch (error) {
    return NextResponse.json({ settings: DEFAULT_SETTINGS })
  }
}

export async function POST(request: Request) {
  const session = await getAdminSession()
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = await request.json()
    const dir = join(process.cwd(), 'db')
    await mkdir(dir, { recursive: true })
    await writeFile(SETTINGS_FILE, JSON.stringify(body.settings, null, 2), 'utf-8')

    return NextResponse.json({
      success: true,
      message: 'System settings updated successfully.',
      settings: body.settings,
    })
  } catch (error) {
    console.error('Failed to save settings:', error)
    return NextResponse.json({ error: 'Failed to save settings.' }, { status: 500 })
  }
}
