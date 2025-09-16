import { DashboardLayout } from '@/components/dashboard/layout'
import { AnalyticsCharts } from '@/components/analytics/analytics-charts'
import { AnalyticsMetrics } from '@/components/analytics/analytics-metrics'
import { AnalyticsFilters } from '@/components/analytics/analytics-filters'

export default function AnalyticsPage() {
  return (
    <DashboardLayout title="Analytics">
      <div className="space-y-6">
        <AnalyticsFilters />
        <AnalyticsMetrics />
        <AnalyticsCharts />
      </div>
    </DashboardLayout>
  )
}