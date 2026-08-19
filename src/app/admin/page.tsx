import { redirect } from 'next/navigation'
import { getAdminSession } from '@/lib/auth'
import { AdminNavbar } from '@/components/admin/admin-navbar'
import { AdminDashboard } from '@/components/admin/admin-dashboard'

export const dynamic = 'force-dynamic'

export default async function AdminRootPage() {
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
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AdminDashboard adminEmail={session.email} />
      </main>
    </div>
  )
}
