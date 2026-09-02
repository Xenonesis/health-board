import { redirect } from 'next/navigation'
import { getAdminSession } from '@/lib/auth'
import { AdminNavbar } from '@/components/admin/admin-navbar'
import { SettingsManager } from '@/components/admin/settings-manager'

export const dynamic = 'force-dynamic'

export default async function AdminSettingsPage() {
  const session = await getAdminSession()

  if (!session) {
    redirect('/admin/login')
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col transition-colors">
      <AdminNavbar
        adminEmail={session.email}
        adminName={session.name}
        adminRole={session.role}
      />
      <main className="flex-1 max-w-[1720px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <SettingsManager adminEmail={session.email} />
      </main>
    </div>
  )
}
