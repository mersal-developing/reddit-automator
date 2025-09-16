import { DashboardLayout } from '@/components/dashboard/layout'
import { TemplateGrid } from '@/components/templates/template-grid'
import { TemplateFilters } from '@/components/templates/template-filters'

export default function TemplatesPage() {
  return (
    <DashboardLayout title="Templates">
      <div className="space-y-6">
        <TemplateFilters />
        <TemplateGrid />
      </div>
    </DashboardLayout>
  )
}