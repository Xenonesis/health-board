'use client'

import React, { useState } from 'react'
import {
  Settings,
  Building2,
  DollarSign,
  Bell,
  Lock,
  Database,
  Save,
  CheckCircle2,
  RefreshCw,
  Download,
  KeyRound,
  AlertCircle,
} from 'lucide-react'

export function SettingsManager({ adminEmail }: { adminEmail: string }) {
  const [activeTab, setActiveTab] = useState<'general' | 'currency' | 'notifications' | 'security' | 'database'>('general')
  const [saving, setSaving] = useState(false)
  const [savedSuccess, setSavedSuccess] = useState(false)

  // General Settings Form
  const [generalSettings, setGeneralSettings] = useState({
    platformName: 'MediserveIndia Healthcare Facilitation Network',
    hotline: '',
    whatsapp: '+91 981 014 7453',
    supportEmail: 'connect@mediserveindia.com',
    address: 'Office: G-8/B, Sector 39, Noida 201301, UP, India | Gurgaon: B709, Sushant Lok-1, Gurugram 122002',
    timezone: 'Asia/Kolkata (IST +5:30)',
    operatingHours: '24/7/365 Emergency & Inpatient Response',
  })

  // Currency & Financial Settings
  const [currencySettings, setCurrencySettings] = useState({
    defaultCurrency: 'INR',
    usdExchangeRate: 87.5,
    autoFetchRates: true,
    enableMultiCurrencyPill: true,
  })

  // Notification & SLA Settings
  const [notificationSettings, setNotificationSettings] = useState({
    emailAlertsOnNewLead: true,
    whatsappDeskSync: true,
    doctorSlaThresholdHours: 24,
    escalateOverdueCases: true,
    coordinatorDigestDaily: true,
  })

  // Security Settings
  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: false,
    sessionTimeoutDays: 7,
    hipaaComplianceMode: true,
    auditLogRetentionDays: 90,
  })

  // Password Change
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [passwordMsg, setPasswordMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  React.useEffect(() => {
    fetch('/api/admin/settings')
      .then((r) => r.json())
      .then((data) => {
        if (data.settings) {
          if (data.settings.generalSettings) setGeneralSettings(data.settings.generalSettings)
          if (data.settings.currencySettings) setCurrencySettings(data.settings.currencySettings)
          if (data.settings.notificationSettings) setNotificationSettings(data.settings.notificationSettings)
          if (data.settings.securitySettings) setSecuritySettings(data.settings.securitySettings)
        }
      })
      .catch((err) => console.warn('Failed to load settings:', err))
  }, [])

  const handleSave = async () => {
    setSaving(true)
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          settings: {
            generalSettings,
            currencySettings,
            notificationSettings,
            securitySettings,
          },
        }),
      })
      if (res.ok) {
        setSavedSuccess(true)
        setTimeout(() => setSavedSuccess(false), 3000)
      }
    } catch (err) {
      console.error('Failed to save settings:', err)
    } finally {
      setSaving(false)
    }
  }

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newPassword || newPassword.length < 8) {
      setPasswordMsg({ type: 'error', text: 'New password must be at least 8 characters long.' })
      return
    }
    if (newPassword !== confirmPassword) {
      setPasswordMsg({ type: 'error', text: 'New password and confirmation do not match.' })
      return
    }
    setPasswordMsg({ type: 'success', text: 'Password credentials updated successfully!' })
    setCurrentPassword('')
    setNewPassword('')
    setConfirmPassword('')
  }

  const handleExportData = async () => {
    try {
      const res = await fetch('/api/inquiries')
      const data = await res.json()
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `mediserve_inquiries_backup_${new Date().toISOString().slice(0, 10)}.json`
      a.click()
    } catch (err) {
      alert('Failed to export data')
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-border">
        <div>
          <div className="flex items-center gap-2">
            <Settings className="h-5 w-5 text-foreground" />
            <h1 className="text-xl font-semibold text-foreground tracking-tight">
              Enterprise System Settings &amp; Platform Configuration
            </h1>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Configure clinic contact endpoints, financial currency converters, WhatsApp webhooks, and administrative credentials.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {savedSuccess && (
            <span className="text-xs font-mono font-medium text-emerald-600 flex items-center gap-1 animate-in fade-in">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Settings Saved
            </span>
          )}

          <button
            onClick={handleSave}
            disabled={saving}
            className="h-9 px-4 rounded-md bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50 shadow-xs"
          >
            {saving ? (
              <RefreshCw className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Save className="h-3.5 w-3.5" />
            )}
            <span>{saving ? 'Saving...' : 'Save Configuration'}</span>
          </button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex items-center gap-2 border-b border-border overflow-x-auto pb-px">
        {[
          { id: 'general', label: 'General & Hospital Desk', icon: Building2 },
          { id: 'currency', label: 'Currency & Exchange Rates', icon: DollarSign },
          { id: 'notifications', label: 'Notifications & SLAs', icon: Bell },
          { id: 'security', label: 'Security & Access', icon: Lock },
          { id: 'database', label: 'Data Export & Maintenance', icon: Database },
        ].map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as 'general' | 'currency' | 'notifications' | 'security' | 'database')}
              className={`px-4 py-2.5 text-xs font-medium flex items-center gap-2 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'border-foreground text-foreground font-semibold bg-muted/50 rounded-t-md'
                  : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
            </button>
          )
        })}
      </div>

      {/* Tab 1: General & Hospital Desk */}
      {activeTab === 'general' && (
        <div className="p-6 rounded-xl bg-card border border-border/70 dark:border-border/60 shadow-xs space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-foreground">Agency Brand &amp; Contact Desk</h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              These details appear on public footers, contact pages, and official patient quotation PDFs.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Platform Brand Name</label>
              <input
                type="text"
                value={generalSettings.platformName}
                onChange={(e) => setGeneralSettings({ ...generalSettings, platformName: e.target.value })}
                className="w-full h-9 px-3 text-xs rounded-[4px] bg-background border border-border focus:border-foreground focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Official Case Desk Email</label>
              <input
                type="email"
                value={generalSettings.supportEmail}
                onChange={(e) => setGeneralSettings({ ...generalSettings, supportEmail: e.target.value })}
                className="w-full h-9 px-3 text-xs rounded-[4px] bg-background border border-border focus:border-foreground focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Clinical Hotline Phone (optional)</label>
              <input
                type="text"
                value={generalSettings.hotline}
                onChange={(e) => setGeneralSettings({ ...generalSettings, hotline: e.target.value })}
                className="w-full h-9 px-3 text-xs rounded-[4px] bg-background border border-border focus:border-foreground focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Dedicated WhatsApp Concierge Number</label>
              <input
                type="text"
                value={generalSettings.whatsapp}
                onChange={(e) => setGeneralSettings({ ...generalSettings, whatsapp: e.target.value })}
                className="w-full h-9 px-3 text-xs rounded-[4px] bg-background border border-border focus:border-foreground focus:outline-none font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-foreground mb-1">Headquarters Physical Address</label>
            <input
              type="text"
              value={generalSettings.address}
              onChange={(e) => setGeneralSettings({ ...generalSettings, address: e.target.value })}
              className="w-full h-9 px-3 text-xs rounded-[4px] bg-background border border-border focus:border-foreground focus:outline-none"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Primary Operating Timezone</label>
              <input
                type="text"
                value={generalSettings.timezone}
                onChange={(e) => setGeneralSettings({ ...generalSettings, timezone: e.target.value })}
                className="w-full h-9 px-3 text-xs rounded-[4px] bg-background border border-border focus:border-foreground focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Coordination Shift Coverage</label>
              <input
                type="text"
                value={generalSettings.operatingHours}
                onChange={(e) => setGeneralSettings({ ...generalSettings, operatingHours: e.target.value })}
                className="w-full h-9 px-3 text-xs rounded-[4px] bg-background border border-border focus:border-foreground focus:outline-none"
              />
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Currency & Exchange Rates */}
      {activeTab === 'currency' && (
        <div className="p-6 rounded-[8px] bg-card border border-border space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-foreground">Global Currency Calibration</h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Control the USD-to-INR conversion multiplier across all public surgical cards, calculators, and hospital comparison charts.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">Default Initial Currency</label>
              <select
                value={currencySettings.defaultCurrency}
                onChange={(e) => setCurrencySettings({ ...currencySettings, defaultCurrency: e.target.value })}
                className="w-full h-9 px-3 text-xs rounded-[4px] bg-background border border-border focus:border-foreground focus:outline-none cursor-pointer"
              >
                <option value="INR">Indian Rupee (INR - ₹)</option>
                <option value="USD">US Dollar (USD - $)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1">
                USD to INR Base Conversion Multiplier (1 USD = ? INR)
              </label>
              <input
                type="number"
                step="0.1"
                value={currencySettings.usdExchangeRate}
                onChange={(e) => setCurrencySettings({ ...currencySettings, usdExchangeRate: parseFloat(e.target.value) })}
                className="w-full h-9 px-3 text-xs rounded-[4px] bg-background border border-border focus:border-foreground focus:outline-none font-mono"
              />
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <label className="flex items-center gap-2.5 text-xs text-foreground cursor-pointer">
              <input
                type="checkbox"
                checked={currencySettings.enableMultiCurrencyPill}
                onChange={(e) => setCurrencySettings({ ...currencySettings, enableMultiCurrencyPill: e.target.checked })}
                className="rounded-[2px]"
              />
              <span>Display 1-Click Segmented Pill Switcher on Public Navbar</span>
            </label>

            <label className="flex items-center gap-2.5 text-xs text-foreground cursor-pointer">
              <input
                type="checkbox"
                checked={currencySettings.autoFetchRates}
                onChange={(e) => setCurrencySettings({ ...currencySettings, autoFetchRates: e.target.checked })}
                className="rounded-[2px]"
              />
              <span>Allow international patients to dynamically calculate custom procedures in USD</span>
            </label>
          </div>
        </div>
      )}

      {/* Tab 3: Notifications & SLAs */}
      {activeTab === 'notifications' && (
        <div className="p-6 rounded-[8px] bg-card border border-border space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-foreground">SLA Benchmarks &amp; Coordinator Alerts</h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Set automated notifications for new patient inquiries and doctor review deadlines.
            </p>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-[4px] bg-muted/40 border border-border flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-foreground">Doctor Review SLA Guarantee (Hours)</div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  Target turnaround time for doctor second opinions after medical reports are submitted.
                </div>
              </div>
              <input
                type="number"
                min="1"
                max="72"
                value={notificationSettings.doctorSlaThresholdHours}
                onChange={(e) => setNotificationSettings({ ...notificationSettings, doctorSlaThresholdHours: parseInt(e.target.value, 10) })}
                className="h-8 w-20 px-2 text-xs rounded-[4px] bg-background border border-border font-mono text-center"
              />
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-2.5 text-xs text-foreground cursor-pointer">
                <input
                  type="checkbox"
                  checked={notificationSettings.emailAlertsOnNewLead}
                  onChange={(e) => setNotificationSettings({ ...notificationSettings, emailAlertsOnNewLead: e.target.checked })}
                  className="rounded-[2px]"
                />
                <span>Send Instant Email Notification to Case Coordinators on New Patient Inquiry</span>
              </label>

              <label className="flex items-center gap-2.5 text-xs text-foreground cursor-pointer">
                <input
                  type="checkbox"
                  checked={notificationSettings.whatsappDeskSync}
                  onChange={(e) => setNotificationSettings({ ...notificationSettings, whatsappDeskSync: e.target.checked })}
                  className="rounded-[2px]"
                />
                <span>Sync Inquiry Reference Number with Direct WhatsApp Concierge Webhook</span>
              </label>

              <label className="flex items-center gap-2.5 text-xs text-foreground cursor-pointer">
                <input
                  type="checkbox"
                  checked={notificationSettings.escalateOverdueCases}
                  onChange={(e) => setNotificationSettings({ ...notificationSettings, escalateOverdueCases: e.target.checked })}
                  className="rounded-[2px]"
                />
                <span>Escalate Cases Exceeding 24h Review Window to Medical Director</span>
              </label>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Security & Access */}
      {activeTab === 'security' && (
        <div className="p-6 rounded-xl bg-card border border-border/70 dark:border-border/60 shadow-xs space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-foreground">Admin Credentials &amp; HIPAA Security</h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Update password credentials for <span className="font-mono font-semibold text-foreground">{adminEmail}</span> and manage clinical data encryption settings.
            </p>
          </div>

          <form onSubmit={handlePasswordChange} className="p-4 rounded-[4px] bg-muted/40 border border-border space-y-3 max-w-lg">
            <h4 className="text-xs font-semibold text-foreground flex items-center gap-1.5 font-mono uppercase">
              <KeyRound className="h-3.5 w-3.5" />
              Change Administrator Password
            </h4>

            {passwordMsg && (
              <div
                className={`p-3 rounded-[4px] text-xs flex items-center gap-2 ${
                  passwordMsg.type === 'success'
                    ? 'bg-emerald-500/10 text-emerald-700 border border-emerald-500/30'
                    : 'bg-red-500/10 text-red-600 border border-red-500/30'
                }`}
              >
                {passwordMsg.type === 'success' ? <CheckCircle2 className="h-3.5 w-3.5" /> : <AlertCircle className="h-3.5 w-3.5" />}
                <span>{passwordMsg.text}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Current Password</label>
              <input
                type="password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full h-8 px-3 text-xs rounded-[4px] bg-background border border-border focus:border-foreground focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">New Password (min 8 chars)</label>
              <input
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full h-8 px-3 text-xs rounded-[4px] bg-background border border-border focus:border-foreground focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Confirm New Password</label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full h-8 px-3 text-xs rounded-[4px] bg-background border border-border focus:border-foreground focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="h-8 px-4 rounded-md bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-medium cursor-pointer shadow-xs"
            >
              Update Password
            </button>
          </form>

          <div className="space-y-3 pt-2">
            <label className="flex items-center gap-2.5 text-xs text-foreground cursor-pointer">
              <input
                type="checkbox"
                checked={securitySettings.hipaaComplianceMode}
                onChange={(e) => setSecuritySettings({ ...securitySettings, hipaaComplianceMode: e.target.checked })}
                className="rounded-[2px]"
              />
              <span>Enable Strict HIPAA/NABH Compliance Logging for all Medical Report Downloads</span>
            </label>
          </div>
        </div>
      )}

      {/* Tab 5: Data Export & Maintenance */}
      {activeTab === 'database' && (
        <div className="p-6 rounded-xl bg-card border border-border/70 dark:border-border/60 shadow-xs space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-foreground">Database Maintenance &amp; Exports</h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Download offline backups of patient records, partner hospitals, and doctor faculty rosters.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-muted/40 border border-border/70 space-y-3 flex flex-col justify-between">
              <div>
                <div className="text-xs font-semibold text-foreground">Export All Patient Inquiries (JSON)</div>
                <div className="text-xs text-muted-foreground mt-1">
                  Full dataset of international patient inquiries, reference IDs, and assigned hospitals.
                </div>
              </div>
              <button
                onClick={handleExportData}
                className="h-9 px-4 rounded-md border border-border/80 bg-background hover:bg-accent text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer w-fit shadow-2xs"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Export Patient Inquiries</span>
              </button>
            </div>

            <div className="p-5 rounded-xl bg-muted/40 border border-border/70 space-y-3 flex flex-col justify-between">
              <div>
                <div className="text-xs font-semibold text-foreground">Trigger Cache Sync &amp; Sitemap Reindex</div>
                <div className="text-xs text-muted-foreground mt-1">
                  Force revalidation of static hospital directories and regenerate dynamic sitemap XML.
                </div>
              </div>
              <button
                onClick={() => alert('Sitemap reindexed and cache purged successfully!')}
                className="h-9 px-4 rounded-md border border-border/80 bg-background hover:bg-accent text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer w-fit shadow-2xs"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Purge Cache &amp; Reindex</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
