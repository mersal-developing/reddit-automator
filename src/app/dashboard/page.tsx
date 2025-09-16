import { DashboardLayout } from '@/components/dashboard/layout'
import { DashboardStats } from '@/components/dashboard/dashboard-stats'
import { DashboardContent } from '@/components/dashboard/dashboard-content'

export default function DashboardPage() {
  return (
    <DashboardLayout title="Dashboard">
      <div className="space-y-6">
        <DashboardStats />
        <DashboardContent />
      </div>
    </DashboardLayout>
  )
}