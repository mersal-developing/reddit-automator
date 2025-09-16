'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/dashboard/layout'
import { TemplateGrid } from '@/components/templates/template-grid'
import { TemplateFiltersComponent } from '@/components/templates/template-filters'
import { TemplatePreviewModal } from '@/components/templates/template-preview-modal'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useTemplates } from '@/hooks/use-templates'
import { RedditTemplate } from '@/types/template'
import { Plus, BookOpen, Heart, Target, TrendingUp } from 'lucide-react'

export default function TemplatesPage() {
  const {
    templates,
    filters,
    setFilters,
    toggleFavorite,
    availableTags,
    templateStats
  } = useTemplates()

  const [previewTemplate, setPreviewTemplate] = useState<RedditTemplate | null>(null)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)

  const handlePreview = (template: RedditTemplate) => {
    setPreviewTemplate(template)
    setIsPreviewOpen(true)
  }

  const handleUseTemplate = (template: RedditTemplate, customizations?: any) => {
    console.log('Using template:', template.title, customizations)
    // TODO: Navigate to template editor or post creator
  }

  return (
    <DashboardLayout title="Viral Templates">
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Templates</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{templateStats.total}</div>
              <p className="text-xs text-muted-foreground">
                Across {Object.keys(templateStats.categories).length} categories
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Favorites</CardTitle>
              <Heart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{templateStats.favorites}</div>
              <p className="text-xs text-muted-foreground">
                Templates you've saved
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Most Popular</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">AMA</div>
              <p className="text-xs text-muted-foreground">
                {templateStats.categories.ama} templates
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">High Engagement</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">85%</div>
              <p className="text-xs text-muted-foreground">
                Average engagement rate
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Template Library</h2>
            <p className="text-muted-foreground">
              Discover proven Reddit templates to grow your community engagement
            </p>
          </div>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Create Template
          </Button>
        </div>

        {/* Category Overview */}
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
              AMA ({templateStats.categories.ama})
            </Badge>
            <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
              Product Launch ({templateStats.categories['product-launch']})
            </Badge>
            <Badge variant="secondary" className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
              Story ({templateStats.categories.story})
            </Badge>
            <Badge variant="secondary" className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">
              Question ({templateStats.categories.question})
            </Badge>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-4">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <TemplateFiltersComponent
              filters={filters}
              onFiltersChange={setFilters}
              availableTags={availableTags}
            />
          </div>

          {/* Templates Grid */}
          <div className="lg:col-span-3">
            {templates.length === 0 ? (
              <Card className="text-center py-12">
                <CardHeader>
                  <CardTitle>No templates found</CardTitle>
                  <CardDescription>
                    Try adjusting your filters to find templates that match your needs.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" onClick={() => setFilters({
                    categories: [],
                    difficulty: [],
                    tags: [],
                    search: '',
                    showFavoritesOnly: false,
                    sortBy: 'popularity'
                  })}>
                    Clear Filters
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    Showing {templates.length} template{templates.length !== 1 ? 's' : ''}
                  </p>
                </div>
                <TemplateGrid
                  templates={templates}
                  onFavorite={toggleFavorite}
                  onPreview={handlePreview}
                  onUseTemplate={handleUseTemplate}
                />
              </div>
            )}
          </div>
        </div>

        {/* Preview Modal */}
        <TemplatePreviewModal
          template={previewTemplate}
          isOpen={isPreviewOpen}
          onClose={() => {
            setIsPreviewOpen(false)
            setPreviewTemplate(null)
          }}
          onFavorite={toggleFavorite}
          onUseTemplate={handleUseTemplate}
        />
      </div>
    </DashboardLayout>
  )
}